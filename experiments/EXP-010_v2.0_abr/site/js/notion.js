/* Arbres binaires de recherche : description pour le moteur de simulation du socle.
   Chaque opération reproduit exactement la fonction de même nom de code/abr.c. */
(function () {
  'use strict';

  /* ---------- accès sûrs, avec les mêmes arrêts que le C réel ---------- */
  function lireRacine(s, c) {
    if (c.v === undefined) s.invalide('`' + c.nom + '` n’a pas de valeur : un arbre vide s’écrit `Noeud *' + c.nom + ' = NULL;`. En C, lire un pointeur non initialisé est un comportement indéfini.');
    return c.v;
  }
  function noeud(s, n, nom) {
    n = s.exister(n, nom);
    if (n.champs.cle === undefined) s.invalide('La clé du nœud désigné par `' + nom + '` est lue avant d’avoir reçu une valeur : en C, son contenu est indéterminé.');
    return n;
  }
  function enfant(s, n, cote) {
    var v = n.champs[cote];
    if (v === undefined) s.invalide('Le champ `' + cote + '` du nœud ' + n.champs.cle + ' n’a jamais reçu de valeur : le suivre est un comportement indéfini en C. Un nœud sans enfant de ce côté doit contenir `NULL`.');
    return v;
  }
  /* parcours en profondeur avec garde contre les cycles (un arbre n'en a pas) */
  function visiter(s, n, ordre, f, vus, prof) {
    if (n === null) return;
    n = noeud(s, n, 'racine');
    if (vus.indexOf(n) >= 0) s.invalide('Le nœud ' + n.champs.cle + ' est atteint deux fois : la structure contient un cycle, ce n’est pas un arbre. En C, le parcours ne se terminerait pas.');
    vus.push(n);
    if (ordre === 'pre') f(n, prof);
    visiter(s, enfant(s, n, 'gauche'), ordre, f, vus, prof + 1);
    if (ordre === 'in') f(n, prof);
    visiter(s, enfant(s, n, 'droit'), ordre, f, vus, prof + 1);
    if (ordre === 'post') f(n, prof);
  }
  function chercher(s, r, cle) {
    var n = r, vus = [];
    while (n !== null) {
      n = noeud(s, n, 'racine');
      vus.push(n.champs.cle);
      if (n.champs.cle === cle) break;
      n = enfant(s, n, cle < n.champs.cle ? 'gauche' : 'droit');
    }
    return { n: n, chemin: vus };
  }
  function chemin(l) { return l.length ? 'Chemin suivi : ' + l.join(' → ') + '. ' : ''; }
  function nonVide(s, r, nom) {
    if (r === null) s.invalide('`' + nom + '` sur un arbre vide : la fonction lit `racine->' + (nom === 'minimum' ? 'gauche' : 'droit') + '` alors que `racine` vaut `NULL`. En C, comportement indéfini (souvent un arrêt brutal). Précondition : arbre non vide.');
    return noeud(s, r, 'racine');
  }

  var operations = {
    inserer: { params: ['Noeud **', 'int'], retour: 'bool', role: 'insère une clé (sans doublon), renvoie false si elle est déjà là',
      executer: function (s, c, cle) {
        var n = lireRacine(s, c), parent = null, cote = '', vus = [];
        while (n !== null) {
          n = noeud(s, n, c.nom);
          vus.push(n.champs.cle);
          if (cle === n.champs.cle) {
            s.signaler('refus');
            s.expliquer(chemin(vus) + 'La clé ' + cle + ' est déjà présente : rien n’est inséré et `inserer` renvoie `false`.');
            return false;
          }
          parent = n; cote = cle < n.champs.cle ? 'gauche' : 'droit';
          n = enfant(s, n, cote);
        }
        var x = s.allouer('Noeud');
        x.champs.cle = cle; x.champs.gauche = null; x.champs.droit = null;
        if (parent) parent.champs[cote] = x; else c.v = x;
        s.expliquer(parent ? chemin(vus) + 'L’emplacement suivant est `NULL` : le nouveau nœud ' + cle + ' devient l’enfant ' + cote + ' de ' + parent.champs.cle + '. C’est une feuille.'
          : 'L’arbre était vide : le nouveau nœud ' + cle + ' devient la racine, et `' + c.nom + '` le désigne.');
        return true;
      } },
    contient: { params: ['Noeud *', 'int'], retour: 'bool', pure: true, role: 'dit si la clé est dans l’arbre',
      executer: function (s, r, cle) {
        var t = chercher(s, r, cle); s.signaler('lecture');
        s.expliquer(chemin(t.chemin) + (t.n ? 'Clé ' + cle + ' trouvée : `contient` renvoie `true`.' : 'On arrive sur `NULL` : la clé ' + cle + ' est absente, `contient` renvoie `false`.'));
        return t.n !== null;
      } },
    rechercher: { params: ['Noeud *', 'int'], retour: 'Noeud *', pure: true, role: 'renvoie le nœud de la clé, ou NULL',
      executer: function (s, r, cle) {
        var t = chercher(s, r, cle); s.signaler('lecture');
        s.expliquer(chemin(t.chemin) + (t.n ? '`rechercher` renvoie l’adresse du nœud ' + cle + '.' : '`rechercher` renvoie `NULL` : la clé ' + cle + ' est absente.'));
        return t.n;
      } },
    minimum: { params: ['Noeud *'], retour: 'int', pure: true, role: 'plus petite clé (arbre non vide)',
      executer: function (s, r) {
        var n = nonVide(s, r, 'minimum'), vus = [n.champs.cle], g;
        while ((g = enfant(s, n, 'gauche')) !== null) { n = noeud(s, g, 'racine->gauche'); vus.push(n.champs.cle); }
        s.signaler('lecture'); s.expliquer('On descend toujours à gauche : ' + vus.join(' → ') + '. Le minimum est ' + n.champs.cle + '.');
        return n.champs.cle;
      } },
    maximum: { params: ['Noeud *'], retour: 'int', pure: true, role: 'plus grande clé (arbre non vide)',
      executer: function (s, r) {
        var n = nonVide(s, r, 'maximum'), vus = [n.champs.cle], d;
        while ((d = enfant(s, n, 'droit')) !== null) { n = noeud(s, d, 'racine->droit'); vus.push(n.champs.cle); }
        s.signaler('lecture'); s.expliquer('On descend toujours à droite : ' + vus.join(' → ') + '. Le maximum est ' + n.champs.cle + '.');
        return n.champs.cle;
      } },
    taille: { params: ['Noeud *'], retour: 'int', pure: true, role: 'nombre de nœuds',
      executer: function (s, r) {
        var k = 0; visiter(s, r, 'pre', function () { k++; }, [], 0);
        s.signaler('lecture'); s.expliquer('L’arbre compte ' + k + ' nœud' + (k > 1 ? 's' : '') + '.');
        return k;
      } },
    hauteur: { params: ['Noeud *'], retour: 'int', pure: true, role: 'hauteur (-1 pour l’arbre vide)',
      executer: function (s, r) {
        var h = -1; visiter(s, r, 'pre', function (n, p) { if (p > h) h = p; }, [], 0);
        s.signaler('lecture'); s.expliquer(r === null ? 'Arbre vide : par convention, la hauteur vaut -1.' : 'Le chemin le plus long de la racine à une feuille compte ' + h + ' arête' + (h > 1 ? 's' : '') + ' : la hauteur vaut ' + h + '.');
        return h;
      } },
    afficher_infixe: { params: ['Noeud *'], pure: true, role: 'affiche les clés en ordre croissant',
      executer: function (s, r) {
        var l = []; visiter(s, r, 'in', function (n) { l.push(n.champs.cle); }, [], 0);
        l.forEach(function (k) { s.afficher(k + ' '); });
        s.signaler('lecture'); s.expliquer(l.length ? 'Parcours infixe (gauche, racine, droite) : ' + l.join(' ') + '.' : 'Arbre vide : rien n’est affiché.');
      } },
    supprimer: { params: ['Noeud **', 'int'], retour: 'bool', role: 'retire une clé, renvoie false si elle est absente',
      executer: function (s, c, cle) {
        var n = lireRacine(s, c), parent = null, cote = '', vus = [];
        function poser(v) { if (parent) parent.champs[cote] = v; else c.v = v; }
        while (n !== null) {
          n = noeud(s, n, c.nom); vus.push(n.champs.cle);
          if (n.champs.cle === cle) break;
          parent = n; cote = cle < n.champs.cle ? 'gauche' : 'droit';
          n = enfant(s, n, cote);
        }
        if (n === null) { s.signaler('refus'); s.expliquer(chemin(vus) + 'On arrive sur `NULL` : la clé ' + cle + ' est absente, rien ne change et `supprimer` renvoie `false`.'); return false; }
        var g = enfant(s, n, 'gauche'), d = enfant(s, n, 'droit'), ou = parent ? 'l’enfant ' + cote + ' de ' + parent.champs.cle : 'la racine';
        if (g === null) {
          poser(d); s.liberer(n);
          s.expliquer(chemin(vus) + (d === null ? 'Le nœud ' + cle + ' est une feuille : il est libéré et ' + ou + ' devient `NULL`.' : 'Le nœud ' + cle + ' n’a qu’un enfant, à droite : cet enfant (' + noeud(s, d, 'droit').champs.cle + ') devient ' + ou + ', puis ' + cle + ' est libéré.'));
          return true;
        }
        if (d === null) {
          poser(g); s.liberer(n);
          s.expliquer(chemin(vus) + 'Le nœud ' + cle + ' n’a qu’un enfant, à gauche : cet enfant (' + noeud(s, g, 'gauche').champs.cle + ') devient ' + ou + ', puis ' + cle + ' est libéré.');
          return true;
        }
        /* deux enfants : successeur = minimum du sous-arbre droit, qui n'a pas d'enfant gauche */
        var p = n, pc = 'droit', m = noeud(s, d, 'droit'), succ = [m.champs.cle], x;
        while ((x = enfant(s, m, 'gauche')) !== null) { p = m; pc = 'gauche'; m = noeud(s, x, 'gauche'); succ.push(m.champs.cle); }
        n.champs.cle = m.champs.cle;
        p.champs[pc] = enfant(s, m, 'droit');
        s.liberer(m);
        s.expliquer(chemin(vus) + 'Le nœud ' + cle + ' a deux enfants. Son successeur est le minimum du sous-arbre droit (' + succ.join(' → ') + ') : la clé ' + m.champs.cle + ' est recopiée à la place de ' + cle + ', puis l’ancien nœud ' + m.champs.cle + ', qui n’a pas d’enfant gauche, est retiré et libéré.');
        return true;
      } },
    detruire: { params: ['Noeud **'], role: 'libère tous les nœuds et met la racine à NULL',
      executer: function (s, c) {
        var r = lireRacine(s, c), l = [];
        visiter(s, r, 'post', function (n) { l.push(n); }, [], 0);
        l.forEach(function (n) { n.champs.gauche = null; n.champs.droit = null; s.liberer(n); });
        c.v = null;
        s.expliquer(l.length ? 'Parcours postfixe : les enfants sont libérés avant leur parent (' + l.map(function (n) { return n.champs.cle; }).join(', ') + '). `' + c.nom + '` vaut ensuite `NULL`.' : 'Arbre déjà vide : rien à libérer.');
      } }
  };

  /* ---------- vue : l'arbre dessiné en SVG, avec les pointeurs qui le désignent ---------- */
  var DX = 48, DY = 66, R = 18, HAUT = 40, MARGE = 30;
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function dessin(e) {
    var objets = {}, ids = [], vise = {}, noms = {}, libres = [], pointe = {};
    if (e) e.tas.forEach(function (t) { if (t.type === 'Noeud' && !t.libere) { objets[t.id] = t.champs; ids.push(t.id); } });
    function cible(p) { return p && p.vers !== undefined && !p.libere && !p.perdu && objets[p.vers] ? p.vers : null; }
    ids.forEach(function (id) { ['gauche', 'droit'].forEach(function (c) { var t = cible(objets[id][c]); if (t !== null && t !== id) vise[t] = true; }); });
    if (e) e.appels.forEach(function (f, i) {
      f.variables.forEach(function (v) {
        if (!v.type || v.type.replace(/\s/g, '') !== 'Noeud*') return;
        var t = cible(v.valeur); if (t !== null) pointe[t] = true;
        if (i !== 0 && i !== e.appels.length - 1) return;   /* main et l'appel en cours seulement */
        var nom = v.nom + (i ? ' (' + f.nom + ')' : '');
        if (t !== null) (noms[t] = noms[t] || []).push(nom);
        else libres.push(nom + (v.valeur === null ? ' = NULL' : v.valeur === undefined ? ' = ?' : ' → mémoire libérée'));
      });
    });
    var pos = {}, rang = 0, prof = 0, racines = [];
    function placer(id, p) {
      if (id === null || pos[id]) return;
      pos[id] = { x: 0, y: p }; prof = Math.max(prof, p);
      placer(cible(objets[id].gauche), p + 1);
      pos[id].x = rang++;
      placer(cible(objets[id].droit), p + 1);
    }
    function arbre(id) { if (pos[id]) return; if (racines.length) rang += 0.6; racines.push(+id); placer(+id, 0); }
    ids.filter(function (id) { return !vise[id] && noms[id]; }).forEach(arbre);
    ids.filter(function (id) { return !vise[id]; }).forEach(arbre);
    ids.forEach(arbre);
    var bas = libres.length ? '<p class="lx-small">' + libres.map(esc).join(' · ') + '</p>' : '';
    if (!ids.length) return '<p class="lx-small">Aucun nœud en mémoire.</p>' + bas;

    function X(id) { return MARGE + pos[id].x * DX; }
    function Y(id) { return HAUT + pos[id].y * DY; }
    var W = Math.max(2 * MARGE + (rang - 1) * DX, 120), H = HAUT + prof * DY + R + 26, traits = [], ronds = [], ch = e.changements || [];
    ids.forEach(function (id) {
      ['gauche', 'droit'].forEach(function (c, k) {
        var v = objets[id][c], t = cible(v), x1 = X(id), y1 = Y(id);
        if (t !== null && pos[t] && pos[t].y > pos[id].y) {
          var x2 = X(t), y2 = Y(t), dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
          traits.push('<line x1="' + (x1 + dx * R / L) + '" y1="' + (y1 + dy * R / L) + '" x2="' + (x2 - dx * R / L) + '" y2="' + (y2 - dy * R / L) + '" style="stroke:var(--_muted);stroke-width:2"/>');
        } else if (v !== null) {
          var sx = x1 + (k ? 1 : -1) * 22, sy = y1 + 30;
          traits.push('<line x1="' + (x1 + (k ? 1 : -1) * 12) + '" y1="' + (y1 + 14) + '" x2="' + sx + '" y2="' + sy + '" style="stroke:var(--_danger);stroke-width:2;stroke-dasharray:3 3"/>' +
            '<text x="' + sx + '" y="' + (sy + 14) + '" text-anchor="middle" style="fill:var(--_danger);font-size:13px">' + (v === undefined ? '?' : '✕') + '</text>');
        }
      });
    });
    ids.forEach(function (id) {
      var c = objets[id], neuf = ch.some(function (x) { return x === '#' + id || x.indexOf('#' + id + '.') === 0; }), x = X(id), y = Y(id);
      ronds.push('<circle cx="' + x + '" cy="' + y + '" r="' + R + '" style="fill:var(--_raised);stroke:' + (neuf ? 'var(--_acc)' : 'currentColor') + ';stroke-width:' + (neuf ? 3.5 : 1.5) + '"/>' +
        '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" style="fill:currentColor;font-family:var(--_mono);font-size:15px">' + (c.cle === undefined ? '?' : esc(c.cle)) + '</text>');
      var n = noms[id] ? noms[id].join(', ') : !pointe[id] && !vise[id] ? 'inaccessible' : '';
      if (n) ronds.push('<text x="' + x + '" y="' + (y - R - 8) + '" text-anchor="middle" style="fill:' + (noms[id] ? 'var(--_acc)' : 'var(--_danger)') + ';font-size:13px">' + esc(n) + '</text>');
    });
    function prefixe(id, vus) { if (id === null || vus[id]) return []; vus[id] = 1; return [objets[id].cle === undefined ? '?' : objets[id].cle].concat(prefixe(cible(objets[id].gauche), vus), prefixe(cible(objets[id].droit), vus)); }
    var label = racines.map(function (id) { return (noms[id] ? noms[id].join(', ') : 'arbre sans pointeur') + ' : racine ' + objets[id].cle + ', ordre préfixe ' + prefixe(id, {}).join(' '); }).join(' ; ');
    return '<svg role="img" aria-label="' + esc('Arbre en mémoire. ' + label) + '" viewBox="' + (-10) + ' 0 ' + (W + 20) + ' ' + H + '" width="100%" style="max-width:' + Math.round((W + 20) * 1.25) + 'px;display:block;margin:0 auto">' +
      traits.join('') + ronds.join('') + '</svg>' + bas;
  }
  function vue(hote, P) {
    var d = P.el('div', 'lx-arbre-vue'); hote.appendChild(d);
    function afficher(e) { d.innerHTML = dessin(e); }
    afficher(null);
    return { afficher: afficher, reussir: function () {} };
  }

  var N = window.Notion = {
    entete: 'abr.h',
    inclut: ['stdbool.h', 'stdio.h', 'stdlib.h'],
    constantes: {},
    instructions: ['si', 'boucles', 'fonctions', 'memoire'],
    types: { Noeud: { cle: 'int', gauche: 'Noeud *', droit: 'Noeud *' } },
    operations: operations,
    vue: vue
  };
  /* notion réduite pour un défi : seules les opérations nommées restent disponibles */
  N.reduite = function (noms, instructions) {
    var o = {}; noms.forEach(function (n) { o[n] = operations[n]; });
    return Object.assign({}, N, { operations: o, instructions: instructions || N.instructions });
  };
})();
