/* Moteur de simulation pédagogique. Ce n'est pas un compilateur C : il rejoue un petit sous-ensemble du langage, décrit dans
   README.md (« Simulation »), et refuse tout le reste avec un message. Le texte saisi n'est jamais exécuté comme du JavaScript :
   il est découpé, analysé, puis parcouru instruction par instruction.
   Aucun lien avec la page : l'affichage est dans simulateur.js. Fonctionne aussi dans Node, pour les tests. */
(function (global) {
  'use strict';
  var PM = global.Socle || (global.Socle = {});
  var INT_MAX = 2147483647, INT_MIN = -2147483648;
  /* mots du C que le moteur connaît assez pour dire qu'il ne les simule pas */
  var AUTRES = ('auto char const continue default do double enum extern float goto inline long register restrict short signed sizeof static ' +
    'struct switch case typedef union unsigned volatile size_t FILE scanf puts putchar calloc realloc exit').split(' ');
  var ENTETES = { printf: ['stdio.h'], bool: ['stdbool.h'], 'true': ['stdbool.h'], 'false': ['stdbool.h'], malloc: ['stdlib.h'], free: ['stdlib.h'], NULL: ['stdlib.h', 'stdio.h', 'stddef.h'] };
  var OPTIONS = { 'if': 'si', 'else': 'si', 'while': 'boucles', 'for': 'boucles', 'break': 'boucles', malloc: 'memoire', free: 'memoire' };

  /* genre : 'syntaxe', 'non-pris-en-charge' (peut être du C correct), 'invalide' (un compilateur le refuserait ou avertirait),
     'execution' (opération invalide ou comportement indéfini en C), 'limite' (garde-fou de la simulation) */
  function Arret(genre, ligne, message) { this.genre = genre; this.ligne = ligne; this.message = message; }
  function a(o, cle) { return !!o && Object.prototype.hasOwnProperty.call(o, cle); }
  function sansEspace(t) { return t.replace(/\s+/g, ''); }

  /* ================================================================== 1. découpage */
  var JETON = /[A-Za-z_]\w*|\d[\w.]*|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|->|\+\+|--|<<=?|>>=?|[-+*\/%&|^<>=!]=|&&|\|\||[-+*\/%=<>!&|^~?:;,.(){}\[\]]/y;
  function decouper(src) {
    var out = [], i = 0, ligne = 1, inclus = [], m;
    function avancer(t) { ligne += t.split('\n').length - 1; i += t.length; }
    while (i < src.length) {
      var reste = src.slice(i, i + 2);
      if ((m = /^\s+/.exec(src.slice(i, i + 200)))) { avancer(m[0]); continue; }
      if (reste === '//') {
        m = src.slice(i).split('\n')[0];
        if (/\\\s*$/.test(m)) throw new Arret('non-pris-en-charge', ligne, 'Un commentaire `//` terminé par `\\` se poursuit à la ligne suivante en C. La simulation ne le gère pas.');
        avancer(m); continue;
      }
      if (reste === '/*') {
        var fin = src.indexOf('*/', i + 2);
        if (fin < 0) throw new Arret('syntaxe', ligne, 'Commentaire `/*` jamais fermé.');
        avancer(src.slice(i, fin + 2)); continue;
      }
      if (src[i] === '#') {
        m = /^#[ \t]*include[ \t]*(?:<([\w.]+)>|"([\w.]+)")/.exec(src.slice(i).split('\n')[0]);
        if (!m) throw new Arret('non-pris-en-charge', ligne, 'Seules les lignes `#include` sont prises en charge, pas les autres directives du préprocesseur.');
        inclus.push({ nom: m[1] || m[2], ligne: ligne }); avancer(m[0]); continue;
      }
      JETON.lastIndex = i; m = JETON.exec(src);
      if (!m) throw new Arret('syntaxe', ligne, src[i] === '"' ? 'Texte entre guillemets jamais fermé.' : 'Caractère inattendu : `' + src[i] + '`.');
      out.push({ t: m[0], ligne: ligne, i: i, fin: i + m[0].length }); avancer(m[0]);
    }
    out.push({ t: '', ligne: ligne, i: i, fin: i });
    return { jetons: out, inclus: inclus };
  }

  /* ================================================================== 2. analyse
     En une passe, comme le C : un nom s'utilise après sa déclaration. Chaque expression porte son type (champ « ty »). */
  function analyser(src, N) {
    var d = decouper(src), J = d.jetons, k = 0, fonctions = Object.create(null), portees = [], fn = null, boucles = 0, profondeur = 0, depart = -1;
    var connus = ['stdio.h', 'stdlib.h', 'stdbool.h', 'stddef.h'].concat(N.entete || []), inclus = d.inclus.map(function (x) { return x.nom; });
    d.inclus.forEach(function (x) { if (connus.indexOf(x.nom) < 0) throw new Arret('non-pris-en-charge', x.ligne, 'En-tête `' + x.nom + '` inconnu de la simulation. En-têtes connus : ' + connus.join(', ') + '.'); });
    if (inclus.indexOf(N.entete) >= 0) inclus = inclus.concat(N.inclut || []);

    function vu() { return J[k].t; }
    function ligne() { return J[k].ligne; }
    function echec(genre, msg, l) { throw new Arret(genre, l || ligne(), msg); }
    function refuse(msg, l) { echec('non-pris-en-charge', msg, l); }
    function attendre(t, ou) {
      if (vu() !== t) {
        if (t === ';' && (vu() === '=' || vu() === '?' || vu() === ',' || /^(<<|>>|&|\||\^)$/.test(vu()))) refuse('`' + vu() + '` n\u2019est pas pris en charge à cet endroit.');
        echec('syntaxe', '`' + t + '` attendu ' + (ou || '') + (vu() ? ' avant `' + vu() + '`.' : ' : le programme s\u2019arrête trop tôt.'), t === ';' && k ? J[k - 1].ligne : 0);
      }
      k++;
    }
    function si(t) { if (vu() === t) { k++; return true; } return false; }
    function entete(nom) {
      var h = ENTETES[nom];
      if (h && !h.some(function (x) { return inclus.indexOf(x) >= 0; })) echec('invalide', '`' + nom + '` demande `#include <' + h[0] + '>`.');
    }
    function option(mot) {
      var o = OPTIONS[mot];
      if ((N.instructions || []).indexOf(o) < 0) refuse('`' + mot + '` n\u2019est pas pris en charge dans cette activité.');
    }
    function fournie(nom) { if (N.entete && inclus.indexOf(N.entete) < 0) echec('invalide', '`' + nom + '` demande `#include "' + N.entete + '"`.'); }
    function nomLibre(quoi) {
      var t = vu();
      if (!/^[A-Za-z_]/.test(t)) echec('syntaxe', 'Nom de ' + quoi + ' attendu' + (t ? ' avant `' + t + '`.' : '.'));
      if (AUTRES.indexOf(t) >= 0 || a(ENTETES, t) || a(OPTIONS, t) || /^(int|void|return|else|main)$/.test(t) && !(t === 'main' && quoi === 'fonction') || a(N.types, t) || a(N.operations, t) || a(N.constantes, t))
        echec('invalide', '`' + t + '` est déjà réservé : choisissez un autre nom.');
      k++; return t;
    }
    function debutType() { var t = vu(); return t === 'int' || t === 'bool' || t === 'void' || a(N.types, t); }
    function type() {
      var t = vu();
      if (AUTRES.indexOf(t) >= 0) refuse('`' + t + '` n\u2019est pas pris en charge par la simulation.');
      if (!debutType()) echec('syntaxe', 'Type attendu' + (t ? ' avant `' + t + '`.' : '.'));
      if (t === 'bool') entete('bool'); else if (a(N.types, t)) fournie(t);
      k++; return t;
    }
    function etoile(base) {
      if (!si('*')) return base;
      if (vu() === '*') refuse('Les pointeurs de pointeurs ne sont pas pris en charge dans le code saisi.');
      if (!a(N.types, base)) refuse('Les pointeurs vers `' + base + '` ne sont pas pris en charge.');
      return base + '*';
    }
    function chercher(nom) { for (var i = portees.length - 1; i >= 0; i--) if (portees[i][nom]) return portees[i][nom]; return null; }
    function declarer(nom, ty, l) {
      var p = portees[portees.length - 1];
      if (p[nom]) echec('invalide', '`' + nom + '` est déjà déclarée dans ce bloc.', l);
      return (p[nom] = { nom: nom, ty: ty, place: fn.places++ });
    }
    /* ---- compatibilité des types */
    function nombre(t) { return t === 'int' || t === 'bool'; }
    function nombreRequis(e) { if (!nombre(e.ty)) echec('invalide', '`' + texte(e) + '` doit être un nombre, pas ' + nomType(e.ty) + '.', e.ligne); return e; }
    function testable(e) { if (!nombre(e.ty) && !/\*$/.test(e.ty)) echec('invalide', '`' + texte(e) + '` ne peut pas servir de condition.', e.ligne); return e; }
    function nomType(t) { return t === 'void' ? 'une fonction sans résultat' : 'une valeur de type `' + t + '`'; }
    function convertir(e, ty, ou) {
      if (nombre(ty) ? !nombre(e.ty) : e.ty !== ty && !(e.ty === 'NULL*' && /\*$/.test(ty))) echec('invalide', ou + ' attend le type `' + ty + '`, mais `' + texte(e) + '` est ' + nomType(e.ty) + '.', e.ligne);
      return ty === 'bool' && e.ty !== 'bool' ? { k: 'bool', e: e, ty: 'bool', ligne: e.ligne, de: e.de, a: e.a } : e;
    }
    function texte(e) { return src.slice(J[e.de].i, J[e.a - 1].fin).replace(/\s+/g, ' '); }
    function noeud(de, n) { n.de = de; n.a = k; n.ligne = J[de].ligne; return n; }

    /* ---- expressions */
    var NIVEAUX = [['||'], ['&&'], ['==', '!='], ['<', '<=', '>', '>='], ['+', '-'], ['*', '/', '%']];
    function expr(n) {
      n = n || 0; if (n === NIVEAUX.length) return unaire();
      var de = k, g = expr(n + 1);
      while (NIVEAUX[n].indexOf(vu()) >= 0) {
        var op = vu(); k++; var r = expr(n + 1);
        if (n < 2) { testable(g); testable(r); }
        else if (n === 2 && (/\*$/.test(g.ty) || /\*$/.test(r.ty))) {
          if (g.ty !== r.ty && g.ty !== 'NULL*' && r.ty !== 'NULL*') echec('invalide', 'Comparaison entre deux types différents : `' + texte(g) + '` et `' + texte(r) + '`.', g.ligne);
        } else { nombreRequis(g); nombreRequis(r); }
        if (n >= 2) ordre([g, r], J[de].ligne);
        g = noeud(de, { k: n < 2 ? 'logique' : 'bin', op: op, g: g, d: r, ty: 'int' });
      }
      if (n === 0) {
        if (vu() === '?') refuse('L\u2019opérateur `? :` n\u2019est pas pris en charge : utilisez `if`.');
        if (/^(&|\||\^|~|<<|>>)$/.test(vu())) refuse('L\u2019opérateur `' + vu() + '` n\u2019est pas pris en charge.');
        if (vu() === '[') refuse('Les tableaux ne sont pas pris en charge dans le code saisi.');
      }
      return g;
    }
    function unaire() {
      var de = k, t = vu(), e;
      if (++profondeur > 60) echec('limite', 'Expression trop imbriquée pour la simulation.');
      try {
        if (t === '-' || t === '+') { k++; e = nombreRequis(unaire()); return t === '+' ? e : noeud(de, { k: 'neg', e: e, ty: 'int' }); }
        if (t === '!') { k++; e = testable(unaire()); return noeud(de, { k: 'non', e: e, ty: 'int' }); }
        if (t === '&') {
          k++; var v = /^[A-Za-z_]/.test(vu()) && chercher(vu());
          if (!v) refuse('`&` ne s\u2019applique ici qu\u2019à une variable déclarée.');
          k++; if (/^(\.|->|\[)$/.test(vu())) refuse('L\u2019adresse d\u2019un champ n\u2019est pas prise en charge.');
          return noeud(de, { k: 'adr', v: v, ty: v.ty + '*' });
        }
        if (t === '*') refuse('Le déréférencement `*` n\u2019est pas pris en charge : utilisez `->` pour lire un champ.');
        if (t === '++' || t === '--') refuse('`' + t + '` n\u2019est pris en charge que seul, sous la forme `i' + t + ';`.');
        e = atome();
        while (vu() === '.' || vu() === '->') {
          var fl = vu(), base = e.ty.replace(/\*$/, ''); k++;
          if (!a(N.types, base) || (fl === '->') !== /\*$/.test(e.ty)) echec('invalide', '`' + fl + '` ne s\u2019applique pas à `' + texte(e) + '`' + (a(N.types, base) ? ' : utilisez `' + (fl === '.' ? '->' : '.') + '`.' : '.'));
          var champs = N.types[base], c = vu();
          if (!a(champs, c)) echec('invalide', '`' + base + '` n\u2019a pas de champ `' + c + '`.');
          if (/\[/.test(champs[c])) refuse('Le tableau `' + c + '` s\u2019observe dans la vue, mais ne se lit pas dans le code simulé.');
          k++; e = noeud(de, { k: 'champ', o: e, nom: c, ty: sansEspace(champs[c]) });
        }
        if ((vu() === '++' || vu() === '--') && !(de === depart && /^[;)]$/.test(J[k + 1].t))) refuse('`' + vu() + '` n\u2019est pris en charge que seul, sous la forme `i' + vu() + ';`.');
        return e;
      } finally { profondeur--; }
    }
    function atome() {
      var de = k, t = vu(), v;
      if (t === '(') {
        k++; if (debutType() || AUTRES.indexOf(vu()) >= 0) refuse('Les conversions de type entre parenthèses ne sont pas prises en charge.');
        var e = expr(); if (vu() === '=') refuse('Une affectation à l\u2019intérieur d\u2019une expression n\u2019est pas prise en charge.');
        attendre(')'); return Object.assign({}, e, { de: de, a: k });
      }
      if (/^\d/.test(t)) {
        if (!/^(0|[1-9]\d*)$/.test(t) || +t > INT_MAX) refuse('Nombre `' + t + '` non pris en charge : seuls les entiers décimaux de type `int` le sont.');
        k++; return noeud(de, { k: 'num', v: +t, ty: 'int' });
      }
      if (/^["']/.test(t)) refuse('Les textes et les caractères ne sont pris en charge que comme format de `printf`.');
      if (!/^[A-Za-z_]/.test(t)) echec('syntaxe', 'Expression attendue' + (t ? ' avant `' + t + '`.' : '.'));
      if ((v = chercher(t))) { k++; if (vu() === '(') echec('invalide', '`' + t + '` est une variable, pas une fonction.'); return noeud(de, { k: 'var', v: v, ty: v.ty }); }
      if (t === 'true' || t === 'false') { entete(t); k++; return noeud(de, { k: 'num', v: t === 'true' ? 1 : 0, ty: 'bool' }); }
      if (t === 'NULL') { entete(t); k++; return noeud(de, { k: 'null', ty: 'NULL*' }); }
      if (a(N.constantes, t)) { fournie(t); k++; return noeud(de, { k: 'num', v: N.constantes[t], ty: 'int' }); }
      if (t === 'malloc') {
        option(t); entete(t); k++;
        if (!(si('(') && si('sizeof') && si('(') && a(N.types, vu()))) refuse('Seule la forme `malloc(sizeof(Type))` est prise en charge, avec un type fourni par l\u2019activité.', J[de].ligne);
        var ty = type(); attendre(')'); attendre(')'); return noeud(de, { k: 'malloc', de_type: ty, ty: ty + '*' });
      }
      if (AUTRES.indexOf(t) >= 0) refuse('`' + t + '` n\u2019est pas pris en charge par la simulation.');
      k++; if (vu() !== '(') echec('invalide', 'Variable `' + t + '` non déclarée.', J[de].ligne);
      return appel(de, t);
    }
    function arguments_() { var l = []; attendre('('); if (si(')')) return l; do l.push(expr()); while (si(',')); attendre(')', 'à la fin des arguments'); return l; }
    function appel(de, nom) {
      var op = a(N.operations, nom) && N.operations[nom], f = fonctions[nom], l = J[de].ligne;
      if (nom === 'main') refuse('Appeler `main` n\u2019est pas pris en charge.', l);
      if (nom === 'printf' || nom === 'free') echec('invalide', '`' + nom + '` ne s\u2019utilise que comme instruction.', l);
      if (!op && !f) echec('invalide', 'Fonction `' + nom + '` inconnue ici. Elle doit être déclarée avant son utilisation et faire partie de ce que la simulation connaît.', l);
      if (op) fournie(nom);
      var types = op ? op.params : f.params.map(function (p) { return p.ty; }), args = arguments_();
      if (args.length !== types.length) echec('invalide', '`' + nom + '` attend ' + types.length + ' argument' + (types.length > 1 ? 's' : '') + ', pas ' + args.length + '.', l);
      args = args.map(function (e, i) { return convertir(e, sansEspace(types[i]), '`' + nom + '`'); });
      var n = noeud(de, { k: op ? 'op' : 'appel', nom: nom, op: op, f: f, args: args, ty: sansEspace(op ? op.retour || 'void' : f.ty) });
      ordre(args, l); if (fn) fn.appels.push(n); return n;
    }
    /* Le C ne fixe pas l'ordre d'évaluation des opérandes. Si cet ordre peut changer le résultat, on refuse plutôt que d'en choisir un.
       Vérifié en fin d'analyse, quand on sait ce que fait chaque fonction. */
    var ordres = [];
    function ordre(liste, l) { if (liste.length > 1) ordres.push({ liste: liste, ligne: l }); }
    function bilan(n, b, vues) {
      b = b || { effet: false, lit: false, adr: [], vars: [] }; vues = vues || [];
      if (!n || typeof n !== 'object') return b;
      if (n.k === 'var') b.vars.push(n.v);
      if (n.k === 'adr') b.adr.push(n.v);
      if (n.k === 'champ') b.lit = true;
      if (n.k === 'malloc') b.effet = true;
      if (n.k === 'op') { b.lit = true; if (!n.op.pure) b.effet = true; }
      if (n.k === 'appel' && vues.indexOf(n.f) < 0) {
        vues.push(n.f); if (n.f.effet) b.effet = true; if (n.f.lit) b.lit = true;
        n.f.appels.forEach(function (x) { var s = bilan(x, null, vues); b.effet = b.effet || s.effet; b.lit = b.lit || s.lit; });
      }
      [n.e, n.g, n.d, n.o].concat(n.args || []).forEach(function (x) { if (x) bilan(x, b, vues); });
      return b;
    }
    function verifierOrdres() {
      ordres.forEach(function (o) {
        var b = o.liste.map(function (n) { return bilan(n); });
        b.forEach(function (x, i) {
          b.forEach(function (y, j) {
            if (i !== j && x.effet && (y.effet || y.lit || y.vars.some(function (v) { return x.adr.indexOf(v) >= 0; })))
              refuse('Le C ne dit pas lequel de ces calculs est fait en premier, et le résultat en dépend. Séparez-les en deux instructions.', o.ligne);
          });
        });
      });
    }

    /* ---- instructions */
    function bloc() {
      var de = k, l = []; attendre('{'); portees.push(Object.create(null));
      while (vu() !== '}') { if (!vu()) echec('syntaxe', 'Accolade `}` manquante : le bloc ouvert ligne ' + J[de].ligne + ' n\u2019est pas fermé.'); l.push(instruction(true)); }
      portees.pop(); k++; return { k: 'bloc', l: l, ligne: J[de].ligne, fin: J[k - 1].ligne };
    }
    function corps() { if (vu() === '{') return bloc(); portees.push(Object.create(null)); var s = instruction(false); portees.pop(); return { k: 'bloc', l: [s], ligne: s.ligne }; }
    function declaration() {
      var l = ligne(), base = type(), liste = [];
      do {
        var ty = etoile(base), ln = ligne(), nom = nomLibre('variable'), e = null;
        if (ty === 'void') echec('invalide', 'Une variable ne peut pas être de type `void`.', ln);
        if (vu() === '[') refuse('Les tableaux ne sont pas pris en charge dans le code saisi.');
        var v = declarer(nom, ty, ln);
        if (si('=')) { if (a(N.types, ty)) refuse('L\u2019initialisation directe d\u2019une structure n\u2019est pas prise en charge.'); e = convertir(expr(), ty, '`' + nom + '`'); }
        liste.push({ k: 'decl', v: v, e: e, ligne: ln });
      } while (si(','));
      if (vu() === '(') refuse('Une fonction ne se déclare pas à l\u2019intérieur d\u2019une autre ici.', l);
      return liste.length === 1 ? liste[0] : { k: 'suite', l: liste, ligne: l };
    }
    /* affectation, i++, appel : ce qui peut aussi apparaître dans l'en-tête d'un for */
    function simple() {
      var de = k, l = ligne(), t = vu();
      if (t === 'printf') return printf();
      if (t === 'free') { option(t); entete(t); k++; attendre('('); var p = expr(); if (!/\*$/.test(p.ty)) echec('invalide', '`free` attend un pointeur.', l); attendre(')'); fn.effet = true; return { k: 'free', e: p, ligne: l }; }
      depart = k; var c = expr(), op = vu();
      if (op === '=' || /^[-+*\/%]=$/.test(op) || op === '++' || op === '--') {
        if (c.k !== 'var' && c.k !== 'champ') echec('invalide', '`' + texte(c) + '` ne peut pas recevoir de valeur.', l);
        if (a(N.types, c.ty)) refuse('La copie d\u2019une structure entière n\u2019est pas prise en charge.', l);
        if (c.k === 'champ') fn.effet = true;
        k++; var e;
        if (op === '=') e = expr(); else { nombreRequis(c); e = { k: 'bin', op: op[0], g: c, d: op === '++' || op === '--' ? { k: 'num', v: 1, ty: 'int' } : nombreRequis(expr()), ty: 'int', de: de, a: k, ligne: l }; ordre([c, e.d], l); }
        if (vu() === '=') refuse('Les affectations en chaîne (`a = b = c`) ne sont pas prises en charge.');
        if (c.k === 'champ') ordre([c.o, e], l);
        return { k: 'aff', c: c, e: convertir(e, c.ty, '`' + texte(c) + '`'), nom: texte(c), ligne: l };
      }
      if (c.k !== 'op' && c.k !== 'appel') refuse('`' + texte(c) + '` n\u2019a pas d\u2019effet : seuls une affectation ou un appel de fonction forment une instruction ici.', l);
      return { k: 'faire', e: c, ligne: l };
    }
    function printf() {
      var l = ligne(), args = [], morceaux = [], f; entete('printf'); k++; attendre('('); f = vu();
      if (f[0] !== '"') refuse('Le premier argument de `printf` doit être un texte entre guillemets.'); k++;
      if (vu()[0] === '"') refuse('Les textes juxtaposés ne sont pas pris en charge.');
      f.slice(1, -1).replace(/\\(.)|%(.?)|[^\\%]+/g, function (m, ech, conv) {
        if (ech != null) { var i = 'nt\\"'.indexOf(ech); if (i < 0) refuse('Séquence `\\' + ech + '` non prise en charge dans `printf`.', l); morceaux.push('\n\t\\"'[i]); }
        else if (conv != null) { if (conv === '%') morceaux.push('%'); else if (conv === 'd') morceaux.push(null); else refuse('Format `%' + conv + '` non pris en charge : seul `%d` l\u2019est.', l); }
        else morceaux.push(m);
      });
      while (si(',')) args.push(nombreRequis(expr()));
      attendre(')', 'à la fin de `printf`'); ordre(args, l); fn.effet = true;
      var n = morceaux.filter(function (m) { return m === null; }).length;
      if (n !== args.length) echec('invalide', '`printf` contient ' + n + ' `%d` mais reçoit ' + args.length + ' valeur' + (args.length > 1 ? 's' : '') + '.', l);
      return { k: 'printf', m: morceaux, args: args, ligne: l };
    }
    function instruction(avecDeclaration) {
      var t = vu(), l = ligne(), n, c;
      if (++profondeur > 60) echec('limite', 'Programme trop imbriqué pour la simulation.');
      try {
        if (t === '{') return bloc();
        if (si(';')) return { k: 'suite', l: [], ligne: l };
        if (debutType()) { if (!avecDeclaration) echec('invalide', 'Une déclaration doit être placée dans un bloc `{ }`.'); n = declaration(); attendre(';', 'à la fin de l\u2019instruction'); return n; }
        if (t === 'if') {
          option(t); k++; attendre('('); c = testable(condition()); attendre(')'); n = { k: 'si', c: c, texte: texte(c), o: corps(), n: null, ligne: l };
          if (si('else')) n.n = corps(); return n;
        }
        if (t === 'while') { option(t); k++; attendre('('); c = testable(condition()); attendre(')'); boucles++; n = { k: 'boucle', c: c, texte: texte(c), o: corps(), ligne: l }; boucles--; return n; }
        if (t === 'for') {
          option(t); k++; attendre('('); portees.push(Object.create(null));
          var i = vu() === ';' ? null : debutType() ? declaration() : simple(); attendre(';');
          c = vu() === ';' ? null : testable(condition()); attendre(';');
          var p = vu() === ')' ? null : simple(); attendre(')'); boucles++;
          n = { k: 'boucle', c: c, texte: c ? texte(c) : 'toujours vraie', pas: p, o: corps(), ligne: l }; boucles--; portees.pop();
          return { k: 'bloc', l: i ? [i, n] : [n], ligne: l };
        }
        if (t === 'break') { option(t); if (!boucles) echec('invalide', '`break` hors d\u2019une boucle.'); k++; attendre(';'); return { k: 'break', ligne: l }; }
        if (t === 'return') {
          k++; n = { k: 'return', e: null, ligne: l };
          if (vu() !== ';') { if (fn.ty === 'void') echec('invalide', '`' + fn.nom + '` ne renvoie pas de valeur (`void`).'); n.e = convertir(expr(), fn.ty, 'Le retour de `' + fn.nom + '`'); }
          else if (fn.ty !== 'void') echec('invalide', '`' + fn.nom + '` doit renvoyer une valeur de type `' + fn.ty + '`.');
          attendre(';', 'à la fin de l\u2019instruction'); return n;
        }
        if (t === 'else') echec('syntaxe', '`else` sans `if`.');
        n = simple(); attendre(';', 'à la fin de l\u2019instruction'); return n;
      } finally { profondeur--; }
    }
    function condition() { var e = expr(); if (vu() === '=') refuse('Affectation dans une condition non prise en charge. Pour comparer, écrivez `==`.'); return e; }

    /* ---- fonctions */
    function fonction() {
      var l = ligne(), ty = etoile(type()), nom = nomLibre('fonction'), params = [];
      if (a(N.types, ty)) refuse('Renvoyer une structure entière n\u2019est pas pris en charge.', l);
      if (vu() !== '(') refuse('Seules les fonctions sont prises en charge hors de `main`, pas les variables globales.', l);
      if (nom !== 'main' && (N.instructions || []).indexOf('fonctions') < 0) refuse('Cette activité ne simule que `main` : `' + nom + '` ne peut pas y être définie.', l);
      fn = { nom: nom, ty: ty, params: params, places: 0, appels: [], effet: false, lit: false, ligne: l, corps: null };
      portees = [Object.create(null)]; attendre('(');
      if (vu() === 'void' && J[k + 1].t === ')') k++;
      else if (vu() !== ')') do {
        var pt = etoile(type()), pl = ligne();
        if (pt === 'void') echec('invalide', 'Un paramètre ne peut pas être de type `void`.');
        if (a(N.types, pt)) refuse('Passer une structure entière n\u2019est pas pris en charge : passez un pointeur.');
        params.push(declarer(/^[,)]$/.test(vu()) ? ' ' + params.length : nomLibre('paramètre'), pt, pl));
      } while (si(','));
      attendre(')');
      var sign = function (f) { return f.ty + '(' + f.params.map(function (p) { return p.ty; }) + ')'; }, deja = fonctions[nom];
      if (deja && sign(deja) !== sign(fn)) echec('invalide', '`' + nom + '` ne correspond pas à sa première déclaration, ligne ' + deja.ligne + '.', l);
      if (deja && deja.corps && vu() === '{') echec('invalide', '`' + nom + '` est définie deux fois.', l);
      if (nom === 'main' && (ty !== 'int' || params.length)) refuse('`main` doit s\u2019écrire `int main(void)`.', l);
      if (deja) { Object.assign(deja, { params: params, places: fn.places, ligne: vu() === '{' ? l : deja.ligne }); fn = deja; } else fonctions[nom] = fn;
      if (si(';')) return;
      if (params.some(function (p) { return p.nom[0] === ' '; })) echec('syntaxe', 'Un paramètre de `' + nom + '` n\u2019a pas de nom.', l);
      var de = k; fn.corps = bloc(); /* les paramètres et le bloc de la fonction partagent la même portée en C */
      fn.corps.l.forEach(function verif(s) { (s.k === 'suite' ? s.l : [s]).forEach(function (x) { if (x.k === 'decl' && portees[0][x.v.nom]) echec('invalide', '`' + x.v.nom + '` est déjà un paramètre.', x.ligne); }); });
      for (; de < k; de++) if (J[de].t === '->' || J[de].t === '.') fn.lit = true;
    }
    while (vu()) { if (!debutType() && AUTRES.indexOf(vu()) < 0) echec('syntaxe', 'Déclaration de fonction attendue avant `' + vu() + '`.'); fonction(); }
    if (!fonctions.main || !fonctions.main.corps) echec('syntaxe', 'Fonction `main` introuvable : la simulation commence par elle.', 1);
    Object.keys(fonctions).forEach(function (n) { if (!fonctions[n].corps) echec('invalide', '`' + n + '` est déclarée mais jamais définie.', fonctions[n].ligne); });
    verifierOrdres();
    return { fonctions: fonctions, texte: texte };
  }

  /* ================================================================== 3. exécution
     Chaque « yield » est une étape visible. Une variable est une case { nom, ty, v } ; v indéfini = jamais initialisée. */
  function executer(prog, N, max) {
    var appels = [], tas = [], sortie = { t: '' }, notes = [], signal = '', ids = 0, texte = prog.texte;
    function objet(ty) {
      var o = { id: ++ids, type: ty, champs: {}, mort: false };
      Object.keys(N.types[ty]).forEach(function (c) { var m = /\[(\d+)\]/.exec(N.types[ty][c]); o.champs[c] = m ? new Array(+m[1]).fill(undefined) : undefined; });
      return o;
    }
    function stop(l, msg) { throw new Arret('execution', l, msg); }
    function nomDe(v) { var n = ''; appels.forEach(function (c) { c.cases.forEach(function (x) { if (x && x.v === v) n = x.nom; }); }); return n; }
    function aff(v) { return v === undefined ? '?' : v === null ? 'NULL' : typeof v === 'number' ? String(v) : v.champs ? 'l\u2019adresse de ' + (tas.indexOf(v) >= 0 ? v.type + ' n° ' + v.id : nomDe(v)) : 'l\u2019adresse de ' + v.nom; }
    function borne(r, l) { if (r > INT_MAX || r < INT_MIN) stop(l, 'Le résultat dépasse la capacité d\u2019un `int` : en C, le comportement est indéfini.'); return r + 0 || 0; }
    function vivant(v, l, nom) {
      if (v === null) stop(l, '`' + nom + '` vaut `NULL` : il ne désigne aucun élément. En C, le comportement est indéfini, souvent un arrêt brutal.');
      if (v.mort) stop(l, '`' + nom + '` désigne une mémoire qui n\u2019existe plus : en C, le comportement est indéfini.');
      return v;
    }
    function cadre() { return appels[appels.length - 1]; }

    function* ev(n) {
      var g, r, v, c, i;
      switch (n.k) {
        case 'num': return n.v;
        case 'null': return null;
        case 'bool': v = yield* ev(n.e); return v ? 1 : 0;
        case 'var':
          c = cadre().cases[n.v.place]; v = c.v;
          if (v === undefined) stop(n.ligne, '`' + c.nom + '` est lue avant d\u2019avoir reçu une valeur : en C, son contenu est indéterminé.');
          return v;
        case 'adr': c = cadre().cases[n.v.place]; return c.v && c.v.champs && a(N.types, c.ty) ? c.v : c;
        case 'champ':
          v = vivant(yield* ev(n.o), n.ligne, texte(n.o)).champs[n.nom];
          if (v === undefined) stop(n.ligne, '`' + texte(n) + '` est lu avant d\u2019avoir reçu une valeur : en C, son contenu est indéterminé.');
          return v;
        case 'neg': return borne(-(yield* ev(n.e)), n.ligne);
        case 'non': return (yield* ev(n.e)) ? 0 : 1;
        case 'logique': g = yield* ev(n.g); if (n.op === '&&' ? !g : g) return n.op === '&&' ? 0 : 1; return (yield* ev(n.d)) ? 1 : 0;
        case 'malloc': v = objet(n.de_type); tas.push(v); notes.push('`malloc` réserve la zone n° ' + v.id + ', de type `' + v.type + '`, dont les champs ne sont pas encore initialisés.'); return v;
        case 'bin':
          g = yield* ev(n.g); r = yield* ev(n.d);
          switch (n.op) {
            case '+': return borne(g + r, n.ligne);
            case '-': return borne(g - r, n.ligne);
            case '*': return borne(g * r, n.ligne);
            case '/': case '%':
              if (r === 0) stop(n.ligne, 'Division par zéro : en C, le comportement est indéfini.');
              v = borne(Math.trunc(g / r), n.ligne); return n.op === '/' ? v : g % r + 0 || 0;
            case '==': return g === r ? 1 : 0;
            case '!=': return g !== r ? 1 : 0;
            case '<': return g < r ? 1 : 0;
            case '<=': return g <= r ? 1 : 0;
            case '>': return g > r ? 1 : 0;
            case '>=': return g >= r ? 1 : 0;
          }
      }
      var args = []; for (i = 0; i < n.args.length; i++) args.push(yield* ev(n.args[i]));
      if (n.k === 'op') {
        args.forEach(function (x, j) { if (x && x.mort) vivant(x, n.ligne, texte(n.args[j])); });
        v = n.op.executer.apply(null, [{
          invalide: function (msg) { stop(n.ligne, msg); },
          expliquer: function (msg) { notes.push(msg); },
          /* 'refus' : l'opération est correcte mais ne fait rien (pile pleine…) ; 'lecture' : elle consulte sans modifier */
          signaler: function (nom) { signal = nom; },
          afficher: function (t) { sortie.t += t; },
          allouer: function (ty) { var o = objet(ty); tas.push(o); return o; },
          liberer: function (o) { o.mort = true; },
          exister: function (o, nom) { return vivant(o, n.ligne, nom || texte(n.args[0])); }
        }].concat(args));
        if (n.ty === 'bool') v = v ? 1 : 0;
        if (n.ty !== 'void' && v === undefined) throw new Error('L\u2019opération « ' + n.nom + ' » ne renvoie rien alors qu\u2019elle est déclarée « ' + n.ty + ' ».');
        return v;
      }
      return yield* appeler(n.f, args, n.ligne);
    }
    function* appeler(f, args, l) {
      if (appels.length >= max.profondeur) throw new Arret('limite', l, 'Plus de ' + max.profondeur + ' appels imbriqués : simulation arrêtée. Le cas d\u2019arrêt est-il atteint ? En C, la pile d\u2019appels finirait par déborder.');
      var c = { nom: f.nom, titre: f.nom + '(' + args.map(aff).join(', ') + ')', cases: [], ligne: f.ligne };
      f.params.forEach(function (p, i) { c.cases[p.place] = { nom: p.nom, ty: p.ty, v: args[i], mort: false }; });
      var avant = notes; notes = []; appels.push(c);
      if (f.nom !== 'main') yield { genre: 'appel', ligne: f.ligne, texte: 'Appel de `' + c.titre + '` : un nouveau contexte s\u2019ajoute à la pile d\u2019appels.' };
      var r = yield* faire(f.corps), v = r && r.valeur;
      if (!r) {
        if (f.nom === 'main') { v = 0; yield { genre: 'fin', ligne: f.corps.fin, texte: 'Fin de `main` : le programme renvoie 0.' }; }
        else yield { genre: 'retour', ligne: f.corps.fin, texte: '`' + c.titre + '` se termine.' };
        if (f.ty !== 'void' && f.nom !== 'main') stop(f.corps.fin, '`' + c.titre + '` se termine sans `return` alors qu\u2019une valeur est attendue.');
      }
      c.cases.forEach(eteindre);
      if (f.nom !== 'main') appels.pop();
      notes = avant; return v;
    }
    function eteindre(c) { if (!c) return; c.mort = true; if (c.v && c.v.champs && a(N.types, c.ty)) c.v.mort = true; }
    function pris() { var t = notes.join(' '); notes = []; return t ? t + ' ' : ''; }

    function* faire(s) {
      var v, r, i, c;
      switch (s.k) {
        case 'bloc':
          var debut = cadre().cases.length;
          for (i = 0; i < s.l.length; i++) { r = yield* faire(s.l[i]); if (r) break; }
          if (!r || r === 'break') cadre().cases.splice(debut).forEach(eteindre);
          return r;
        case 'suite': for (i = 0; i < s.l.length; i++) yield* faire(s.l[i]); return;
        case 'decl':
          c = { nom: s.v.nom, ty: s.v.ty, v: undefined, mort: false };
          cadre().cases[s.v.place] = c;
          if (a(N.types, c.ty)) c.v = objet(c.ty);
          if (s.e) c.v = yield* ev(s.e);
          yield { genre: 'declaration', ligne: s.ligne, texte: pris() + (s.e ? '`' + c.nom + '` est créée et reçoit ' + aff(c.v) + '.' : '`' + c.nom + '` est créée, sans valeur : son contenu est indéterminé.') };
          return;
        case 'aff':
          if (s.c.k === 'var') { v = yield* ev(s.e); cadre().cases[s.c.v.place].v = v; }
          else { c = vivant(yield* ev(s.c.o), s.ligne, texte(s.c.o)); v = yield* ev(s.e); vivant(c, s.ligne, texte(s.c.o)).champs[s.c.nom] = v; }
          yield { genre: 'affectation', ligne: s.ligne, texte: pris() + '`' + s.nom + '` reçoit ' + aff(v) + '.' }; return;
        case 'faire':
          v = yield* ev(s.e); r = pris();
          yield { genre: 'operation', ligne: s.ligne, texte: r || 'Retour de `' + texte(s.e) + '`' + (s.e.ty === 'void' ? '.' : ' : la valeur ' + aff(v) + ' est ignorée.') }; return;
        case 'free':
          v = yield* ev(s.e);
          if (v !== null) {
            if (v.mort) stop(s.ligne, 'Cette mémoire a déjà été libérée : en C, le comportement est indéfini.');
            if (tas.indexOf(v) < 0) stop(s.ligne, '`free` ne s\u2019applique qu\u2019à une mémoire obtenue par `malloc`.');
            v.mort = true;
          }
          yield { genre: 'operation', ligne: s.ligne, texte: pris() + (v ? 'La zone n° ' + v.id + ' (`' + v.type + '`) est rendue. Le pointeur garde son ancienne adresse : ne plus l\u2019utiliser.' : '`free(NULL)` ne fait rien.') }; return;
        case 'printf':
          r = []; for (i = 0; i < s.args.length; i++) r.push(yield* ev(s.args[i]));
          i = 0; v = s.m.map(function (m) { return m === null ? r[i++] : m; }).join(''); sortie.t += v;
          yield { genre: 'sortie', ligne: s.ligne, texte: pris() + '`printf` affiche le texte dans la console.' }; return;
        case 'si':
          v = yield* ev(s.c);
          yield { genre: 'condition', ligne: s.ligne, texte: pris() + 'La condition `' + s.texte + '` est ' + (v ? 'vraie.' : 'fausse' + (s.n ? ' : on passe au `else`.' : ' : le bloc est ignoré.')) };
          return v ? yield* faire(s.o) : s.n ? yield* faire(s.n) : undefined;
        case 'boucle':
          for (;;) {
            v = s.c ? yield* ev(s.c) : 1;
            yield { genre: 'condition', ligne: s.ligne, texte: pris() + 'La condition `' + s.texte + '` est ' + (v ? 'vraie : un tour de boucle.' : 'fausse : la boucle s\u2019arrête.') };
            if (!v) return;
            r = yield* faire(s.o); if (r === 'break') return; if (r) return r;
            if (s.pas) yield* faire(s.pas);
          }
        case 'break': yield { genre: 'saut', ligne: s.ligne, texte: '`break` : sortie immédiate de la boucle.' }; return 'break';
        case 'return':
          v = s.e ? yield* ev(s.e) : undefined; c = cadre();
          yield c.nom === 'main' ? { genre: 'fin', ligne: s.ligne, texte: pris() + '`main` se termine et renvoie ' + v + '.' } :
            { genre: 'retour', ligne: s.ligne, valeur: v, texte: pris() + '`' + c.titre + '` ' + (s.e ? 'renvoie ' + aff(v) + '.' : 'se termine.') };
          return { valeur: v };
      }
    }
    return { etapes: appeler(prog.fonctions.main, [], 1), appels: appels, tas: tas, sortie: sortie, signal: function () { var s = signal; signal = ''; return s; } };
  }

  /* ================================================================== 4. pilotage : une étape à la fois, avec l'état complet après chacune */
  function creer(source, notion, reglages) {
    var N = notion || {}, max = Object.assign({ etapes: 2000, profondeur: 100, texte: 20000 }, reglages), prog = null, erreur = null, E, n, fini, avant;
    try {
      if (source.length > max.texte) throw new Arret('limite', 1, 'Programme trop long pour la simulation.');
      prog = analyser(source, N);
    } catch (e) { if (!(e instanceof Arret)) throw e; erreur = { genre: e.genre, ligne: e.ligne, message: e.message }; }

    function copie(v) { return v === undefined || v === null || typeof v === 'number' ? v : Array.isArray(v) ? v.map(copie) : v.champs ? { vers: v.id, perdu: v.mort, libere: v.mort && E.tas.indexOf(v) >= 0 } : { vers: v.nom, perdu: v.mort }; }
    function champs(o) { var c = {}; Object.keys(o.champs).forEach(function (k) { c[k] = copie(o.champs[k]); }); return c; }
    function etat() {
      return {
        appels: E.appels.map(function (c) {
          return { nom: c.nom, titre: c.titre, variables: c.cases.filter(Boolean).map(function (x) {
            return a(N.types, x.ty) ? { nom: x.nom, type: x.ty, id: x.v.id, champs: champs(x.v) } : { nom: x.nom, type: x.ty, valeur: copie(x.v) };
          }) };
        }),
        tas: E.tas.map(function (o) { return { id: o.id, type: o.type, champs: champs(o), libere: o.mort }; }),
        sortie: E.sortie.t
      };
    }
    /* chemins : « 0/p.sommet » (variable p de l'appel 0), « #3.valeur » (objet alloué n° 3) */
    function plat(s) {
      var m = Object.create(null);
      function poser(c, v) { if (Array.isArray(v)) v.forEach(function (x, i) { m[c + '[' + i + ']'] = JSON.stringify(x); }); else m[c] = v === undefined ? '?' : JSON.stringify(v); }
      function objet(c, o) { Object.keys(o).forEach(function (k) { poser(c + '.' + k, o[k]); }); }
      s.appels.forEach(function (f, i) { f.variables.forEach(function (v) { if (v.champs) objet(i + '/' + v.nom, v.champs); else poser(i + '/' + v.nom, v.valeur); }); });
      s.tas.forEach(function (o) { m['#' + o.id] = String(o.libere); objet('#' + o.id, o.champs); });
      return m;
    }
    function reinitialiser() { if (!prog) return; E = executer(prog, N, max); n = 0; fini = false; avant = plat(etat()); }
    /* exécute une étape. Après la fin ou une erreur, renvoie null. */
    function pas() {
      if (!prog || fini) return null;
      var r, err = null;
      try {
        if (n >= max.etapes) throw new Arret('limite', 0, 'Plus de ' + max.etapes + ' étapes : simulation arrêtée. Une boucle ne se termine peut-être jamais.');
        r = E.etapes.next().value; n++;
      } catch (e) {
        if (!(e instanceof Arret)) throw e; /* défaut du moteur ou de la notion : ne pas le cacher */
        fini = true; err = { genre: e.genre, ligne: e.ligne, message: e.message };
      }
      var s = etat(), p = plat(s), chg = Object.keys(p).filter(function (k) { return p[k] !== avant[k]; }); avant = p;
      if (r && r.genre === 'fin') fini = true;
      return Object.assign(s, { numero: n, genre: err ? 'erreur' : r.genre, ligne: err ? err.ligne : r.ligne, explication: err ? err.message : r.texte, changements: chg, fini: fini, erreur: err, signal: E.signal(), valeur: r && copie(r.valeur),
        fuites: r && r.genre === 'fin' ? s.tas.filter(function (o) { return !o.libere; }).length : 0 });
    }
    reinitialiser();
    return { erreur: erreur, pas: pas, reinitialiser: reinitialiser, max: max };
  }

  /* ce que l'activité accepte, en phrases, pour que l'affichage ne promette jamais autre chose que ce que le moteur fait */
  function capacites(N) {
    var i = N.instructions || [], l = ['variables `int`' + (Object.keys(N.types || {}).length ? ', ' + Object.keys(N.types).map(function (t) { return '`' + t + '`'; }).join(', ') : '') + ' ; affectations, `+= -= *= /= %=`, `i++;` et `i--;`',
      'calculs `+ - * / %`, comparaisons, `&&`, `||`, `!`', '`printf` avec `%d`', '`return`'];
    if (i.indexOf('si') >= 0) l.push('`if` et `else`');
    if (i.indexOf('boucles') >= 0) l.push('`while`, `for` et `break`');
    if (i.indexOf('fonctions') >= 0) l.push('vos propres fonctions, y compris récursives');
    if (i.indexOf('memoire') >= 0) l.push('`malloc(sizeof(Type))`, `free` et `->`');
    Object.keys(N.operations || {}).forEach(function (o) { var op = N.operations[o]; l.push('`' + (op.retour || 'void') + ' ' + o + '(' + op.params.join(', ') + ')`' + (op.role ? ' : ' + op.role : '')); });
    return l;
  }
  /* Forme du programme, lue sur son texte analysé (sans l'exécuter) : ce que fait la fonction `nom`, pas ce qu'elle calcule.
     Sert aux exigences de méthode des défis (EXP-009 : appel terminal exigé mais non vérifié). Ce n'est pas une preuve de correction.
     Un appel est terminal s'il est l'expression entière d'un `return`, ou, dans une fonction `void`, la dernière instruction exécutée.
     limite : dernière ligne écrite par l'étudiant ; les fonctions définies après (fournies par l'activité) ne sont pas examinées. */
  function forme(source, notion, nom, limite) {
    var prog;
    try { prog = analyser(source, notion || {}); } catch (e) { if (e instanceof Arret) return null; throw e; }
    var F = prog.fonctions, f = F[nom], terminaux = [], r = { fonction: nom, appels: [], boucles: [], allocations: [], liberations: [], appelees: [] };
    if (!f || !f.corps) return null;
    (function fin(s, auBout) {
      if (!s) return;
      if (s.k === 'bloc' || s.k === 'suite') s.l.forEach(function (x, i) { var y = s.l[i + 1]; fin(x, auBout && (!y || (y.k === 'return' && !y.e))); });
      else if (s.k === 'si') { fin(s.o, auBout); fin(s.n, auBout); }
      else if (s.k === 'return' && s.e && s.e.k === 'appel') terminaux.push(s.e);
      else if (s.k === 'faire' && auBout && s.e && s.e.k === 'appel') terminaux.push(s.e);
    })(f.corps, true);
    function marcher(n, g) {
      if (!n || typeof n !== 'object') return;
      if (Array.isArray(n)) { n.forEach(function (x) { marcher(x, g); }); return; }
      var ou = { ligne: n.ligne, fonction: g.nom };
      if (n.k === 'boucle') r.boucles.push(ou);
      if (n.k === 'malloc') r.allocations.push(ou);
      if (n.k === 'free') r.liberations.push(ou);
      if (n.k === 'appel' || n.k === 'op') {
        if (r.appelees.indexOf(n.nom) < 0) r.appelees.push(n.nom);
        if (n.k === 'appel' && g.nom === nom && n.nom === nom) r.appels.push({ ligne: n.ligne, terminal: terminaux.indexOf(n) >= 0 });
        if (n.k === 'appel') file.push(n.nom);
      }
      Object.keys(n).forEach(function (c) { if (c !== 'f' && c !== 'v' && c !== 'op') marcher(n[c], g); });
    }
    var vus = {}, file = [nom];
    while (file.length) {
      var g = F[file.shift()];
      if (!g || !g.corps || vus[g.nom] || g.nom === 'main' || (g.nom !== nom && limite && g.ligne > limite)) continue;
      vus[g.nom] = true; marcher(g.corps, g);
    }
    r.examinees = Object.keys(vus);
    return r;
  }
  PM.Moteur = { creer: creer, capacites: capacites, forme: forme };
})(typeof window === 'undefined' ? globalThis : window);
