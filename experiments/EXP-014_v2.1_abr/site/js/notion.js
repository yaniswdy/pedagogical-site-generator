/* Description de la notion « arbre binaire de recherche » pour le moteur de simulation.
   Chaque opération reproduit exactement la fonction de même nom dans code/abr.c. */
(function () {
  'use strict';

  /* Lit un champ pointeur d'un noeud ; arrête si le champ n'a jamais reçu de valeur. */
  function fils(s, n, champ) {
    var v = n.champs[champ];
    if (v === undefined) s.invalide('Le champ `' + champ + '` du noeud ' + n.champs.cle + ' n’a jamais reçu de valeur : son contenu est indéterminé (comportement indéfini en C).');
    return v;
  }
  function cle(s, n) {
    var c = n.champs.cle;
    if (c === undefined) s.invalide('Le champ `cle` de ce noeud n’a jamais reçu de valeur : son contenu est indéterminé.');
    return c;
  }
  function lireRacine(s, caseRacine) {
    if (caseRacine.v === undefined) s.invalide('`' + caseRacine.nom + '` n’a pas de valeur : initialisez-la à `NULL` (arbre vide) avant de l’utiliser.');
    return caseRacine.v;
  }
  function creer(s, c) {
    var n = s.allouer('Noeud');
    n.champs.cle = c; n.champs.gauche = null; n.champs.droit = null;
    return n;
  }
  /* Une « place » : la case qui contient un pointeur (la racine ou un champ d'un noeud). */
  function placeRacine(caseRacine) { return { lire: function () { return caseRacine.v; }, ecrire: function (v) { caseRacine.v = v; } }; }
  function placeChamp(n, champ) { return { lire: function () { return n.champs[champ]; }, ecrire: function (v) { n.champs[champ] = v; } }; }

  function taille(s, a) {
    if (a === null) return 0;
    s.exister(a);
    return 1 + taille(s, fils(s, a, 'gauche')) + taille(s, fils(s, a, 'droit'));
  }
  function hauteur(s, a) {
    if (a === null) return -1;
    s.exister(a);
    return 1 + Math.max(hauteur(s, fils(s, a, 'gauche')), hauteur(s, fils(s, a, 'droit')));
  }
  function infixe(s, a, l) {
    if (a === null) return l;
    s.exister(a);
    infixe(s, fils(s, a, 'gauche'), l); l.push(cle(s, a)); infixe(s, fils(s, a, 'droit'), l);
    return l;
  }

  var operations = {
    nouveau_noeud: { params: ['int'], retour: 'Noeud *', role: 'crée une feuille contenant la clé',
      executer: function (s, c) {
        var n = creer(s, c);
        s.expliquer('Un noeud est alloué sur le tas : `cle` vaut ' + c + ', `gauche` et `droit` valent `NULL`.');
        return n;
      } },

    inserer: { params: ['Noeud **', 'int'], retour: 'bool', role: 'ajoute la clé (refuse un doublon)',
      executer: function (s, caseRacine, c) {
        var courant = lireRacine(s, caseRacine), chemin = [];
        if (courant === null) {
          caseRacine.v = creer(s, c);
          s.expliquer('L’arbre était vide : le nouveau noeud ' + c + ' devient la racine. `inserer` renvoie `true`.');
          return true;
        }
        for (;;) {
          s.exister(courant);
          var k = cle(s, courant); chemin.push(k);
          if (c === k) {
            s.signaler('refus');
            s.expliquer('Chemin suivi : ' + chemin.join(' → ') + '. La clé ' + c + ' est déjà présente : pas de doublon, l’arbre ne change pas et `inserer` renvoie `false`.');
            return false;
          }
          var cote = c < k ? 'gauche' : 'droit', suivant = fils(s, courant, cote);
          if (suivant === null) {
            courant.champs[cote] = creer(s, c);
            s.expliquer('Chemin suivi : ' + chemin.join(' → ') + '. ' + c + (c < k ? ' < ' : ' > ') + k + ' et le fils ' + cote + ' de ' + k + ' est `NULL` : la nouvelle feuille ' + c + ' y est accrochée. `inserer` renvoie `true`.');
            return true;
          }
          courant = suivant;
        }
      } },

    rechercher: { params: ['Noeud *', 'int'], retour: 'bool', pure: true, role: 'dit si la clé est présente',
      executer: function (s, a, c) {
        s.signaler('lecture');
        var courant = a, chemin = [];
        while (courant !== null) {
          s.exister(courant);
          var k = cle(s, courant); chemin.push(k);
          if (c === k) { s.expliquer('Chemin suivi : ' + chemin.join(' → ') + '. Clé ' + c + ' trouvée après ' + chemin.length + ' comparaison(s) : `rechercher` renvoie `true`.'); return true; }
          courant = fils(s, courant, c < k ? 'gauche' : 'droit');
        }
        s.expliquer((chemin.length ? 'Chemin suivi : ' + chemin.join(' → ') + ', puis `NULL`. ' : 'L’arbre est vide. ') + 'La clé ' + c + ' est absente : `rechercher` renvoie `false`.');
        return false;
      } },

    minimum: { params: ['Noeud *'], retour: 'int', pure: true, role: 'plus petite clé (arbre non vide)',
      executer: function (s, a) {
        s.signaler('lecture');
        if (a === null) s.invalide('`minimum` reçoit un arbre vide : la précondition n’est pas respectée et `courant->gauche` lirait à travers `NULL` (comportement indéfini).');
        var courant = s.exister(a), chemin = [cle(s, courant)];
        while (fils(s, courant, 'gauche') !== null) { courant = s.exister(courant.champs.gauche); chemin.push(cle(s, courant)); }
        s.expliquer('On descend toujours à gauche : ' + chemin.join(' → ') + '. Le minimum est ' + chemin[chemin.length - 1] + '.');
        return chemin[chemin.length - 1];
      } },

    supprimer: { params: ['Noeud **', 'int'], retour: 'bool', role: 'retire la clé si elle est présente',
      executer: function (s, caseRacine, c) {
        lireRacine(s, caseRacine);
        var place = placeRacine(caseRacine), a, chemin = [];
        for (;;) {
          a = place.lire();
          if (a === null) {
            s.signaler('refus');
            s.expliquer((chemin.length ? 'Chemin suivi : ' + chemin.join(' → ') + ', puis `NULL`. ' : 'L’arbre est vide. ') + 'La clé ' + c + ' est absente : rien n’est retiré, `supprimer` renvoie `false`.');
            return false;
          }
          s.exister(a);
          var k = cle(s, a); chemin.push(k);
          if (c === k) break;
          var cote = c < k ? 'gauche' : 'droit';
          fils(s, a, cote);
          place = placeChamp(a, cote);
        }
        var g = fils(s, a, 'gauche'), d = fils(s, a, 'droit');
        if (g === null) {
          place.ecrire(d); s.liberer(a);
          s.expliquer(d === null ? 'Cas 1 : ' + c + ' est une feuille. Le pointeur qui la désignait passe à `NULL`, puis le noeud est libéré.'
            : 'Cas 2 : ' + c + ' n’a qu’un fils droit (' + cle(s, d) + '). Ce fils prend sa place, puis le noeud ' + c + ' est libéré.');
          return true;
        }
        if (d === null) {
          place.ecrire(g); s.liberer(a);
          s.expliquer('Cas 2 : ' + c + ' n’a qu’un fils gauche (' + cle(s, g) + '). Ce fils prend sa place, puis le noeud ' + c + ' est libéré.');
          return true;
        }
        /* Cas 3 : successeur = plus à gauche du sous-arbre droit. */
        var pl = placeChamp(a, 'droit'), m = s.exister(d);
        while (fils(s, m, 'gauche') !== null) { pl = placeChamp(m, 'gauche'); m = s.exister(m.champs.gauche); }
        var succ = cle(s, m);
        a.champs.cle = succ;
        pl.ecrire(fils(s, m, 'droit')); s.liberer(m);
        s.expliquer('Cas 3 : ' + c + ' a deux fils. Son successeur ' + succ + ' (le plus à gauche du sous-arbre droit) est recopié à sa place, puis l’ancien noeud ' + succ + ', qui n’a pas de fils gauche, est retiré et libéré.');
        return true;
      } },

    taille: { params: ['Noeud *'], retour: 'int', pure: true, role: 'nombre de noeuds',
      executer: function (s, a) { s.signaler('lecture'); var n = taille(s, a); s.expliquer('L’arbre contient ' + n + ' noeud(s).'); return n; } },

    hauteur: { params: ['Noeud *'], retour: 'int', pure: true, role: 'hauteur (-1 pour l’arbre vide)',
      executer: function (s, a) { s.signaler('lecture'); var h = hauteur(s, a); s.expliquer(a === null ? 'Arbre vide : hauteur -1 par convention.' : 'La plus longue branche de la racine à une feuille compte ' + h + ' arête(s) : hauteur ' + h + '.'); return h; } },

    afficher_infixe: { params: ['Noeud *'], role: 'affiche les clés dans l’ordre croissant',
      executer: function (s, a) { s.signaler('lecture'); var l = infixe(s, a, []); s.afficher(l.join(' ') + '\n'); s.expliquer('Parcours infixe (gauche, noeud, droite) : les clés sortent triées.'); } },

    liberer_arbre: { params: ['Noeud **'], role: 'libère tous les noeuds et remet la racine à NULL',
      executer: function (s, caseRacine) {
        var n = 0;
        (function lib(a) {
          if (a === null) return;
          s.exister(a);
          lib(fils(s, a, 'gauche')); lib(fils(s, a, 'droit'));
          s.liberer(a); n++;
        })(lireRacine(s, caseRacine));
        caseRacine.v = null;
        s.expliquer(n + ' noeud(s) libéré(s), les fils avant le parent (ordre postfixe). `' + caseRacine.nom + '` vaut maintenant `NULL`.');
      } }
  };

  /* Vue : dessine l'arbre désigné par la variable `racine` de main (ou le premier pointeur vers Noeud). */
  var SVG = 'http://www.w3.org/2000/svg';
  function svgEl(nom, attrs) { var e = document.createElementNS(SVG, nom); Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e; }
  function cible(p) { return p && typeof p === 'object' && p.vers !== undefined && !p.libere && !p.perdu ? p.vers : null; }

  function vue(hote, P) {
    var zone = P.el('div', 'lx-arbre-vue'), titre = P.el('p', 'lx-eyebrow'), info = P.el('p'), cadre = P.el('div');
    titre.textContent = 'Arbre désigné par racine';
    zone.appendChild(titre); zone.appendChild(cadre); zone.appendChild(info); hote.appendChild(zone);

    function afficher(e) {
      cadre.textContent = ''; info.textContent = '';
      if (!e || !e.appels || !e.appels.length) { info.textContent = 'Le programme n’a pas encore commencé.'; return; }
      var vars = e.appels[0].variables || [];
      var r = vars.filter(function (v) { return v.nom === 'racine'; })[0] || vars.filter(function (v) { return /Noeud/.test(v.type || '') && v.valeur !== undefined; })[0];
      if (!r) { info.textContent = 'Aucune variable racine n’est encore déclarée.'; return; }
      titre.textContent = 'Arbre désigné par ' + r.nom;
      if (r.valeur === undefined) { info.textContent = r.nom + ' n’a pas encore de valeur.'; return; }
      var tas = {}; (e.tas || []).forEach(function (o) { if (o.type === 'Noeud' && !o.libere) tas[o.id] = o; });
      var racine = cible(r.valeur);
      var places = [], vus = {}, x = 0, prof = 0;
      (function placer(id, d) {
        if (id === null || !tas[id] || vus[id]) return null;
        vus[id] = true;
        var o = tas[id], g = placer(cible(o.champs.gauche), d + 1);
        var p = { id: id, cle: o.champs.cle, x: x++, d: d, g: g, dr: null };
        places.push(p); prof = Math.max(prof, d);
        p.dr = placer(cible(o.champs.droit), d + 1);
        return p;
      })(racine, 0);
      var perdus = Object.keys(tas).filter(function (id) { return !vus[id]; }).length;
      if (!places.length) {
        info.textContent = r.nom + ' vaut NULL : l’arbre est vide.' + (perdus ? ' ' + perdus + ' noeud(s) alloué(s) ne sont plus accessibles : fuite de mémoire.' : '');
        return;
      }
      var DX = 46, DY = 62, R = 19, M = 26;
      var w = places.length * DX + 2 * M - DX + 2 * R, h = prof * DY + 2 * M + 2 * R - 12;
      var svg = svgEl('svg', { viewBox: '0 0 ' + w + ' ' + h, width: '100%', role: 'img' });
      svg.style.maxWidth = Math.max(w * 1.2, 160) + 'px'; svg.style.display = 'block';
      function cx(p) { return M + R + p.x * DX; } function cy(p) { return M + R - 6 + p.d * DY; }
      places.forEach(function (p) {
        [p.g, p.dr].forEach(function (f) {
          if (f) svg.appendChild(svgEl('line', { x1: cx(p), y1: cy(p), x2: cx(f), y2: cy(f), stroke: 'currentColor', 'stroke-width': 2 }));
        });
      });
      places.forEach(function (p) {
        var est = p.d === 0;
        svg.appendChild(svgEl('circle', { cx: cx(p), cy: cy(p), r: R, fill: est ? 'var(--_acc)' : 'var(--_raised)', stroke: 'currentColor', 'stroke-width': 2 }));
        var t = svgEl('text', { x: cx(p), y: cy(p) + 5, 'text-anchor': 'middle', 'font-size': 16, 'font-family': 'var(--_mono)', fill: est ? 'var(--_raised)' : 'currentColor' });
        t.textContent = p.cle === undefined ? '?' : String(p.cle);
        svg.appendChild(t);
      });
      var ordre = places.map(function (p) { return p.cle; });
      svg.setAttribute('aria-label', 'Arbre de ' + places.length + ' noeud(s), racine ' + ordre[racine !== null ? places.filter(function (p) { return p.d === 0; })[0].x : 0] + ', hauteur ' + prof + '. Clés de gauche à droite : ' + ordre.join(', ') + '.');
      cadre.appendChild(svg);
      info.textContent = places.length + ' noeud(s), hauteur ' + prof + '. Lu de gauche à droite : ' + ordre.join(' ') + '.' + (perdus ? ' ' + perdus + ' noeud(s) alloué(s) ne sont plus accessibles : fuite de mémoire.' : '');
    }
    return { afficher: afficher };
  }

  window.Notion = {
    entete: 'abr.h',
    inclut: ['stdbool.h', 'stdio.h', 'stdlib.h'],
    constantes: {},
    instructions: ['si', 'fonctions'],
    types: { Noeud: { cle: 'int', gauche: 'Noeud *', droit: 'Noeud *' } },
    operations: operations,
    vue: vue
  };
})();
