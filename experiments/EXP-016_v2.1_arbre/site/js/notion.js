/* Description de la notion « arbre binaire » pour le moteur de simulation du socle.
   Chaque opération reproduit exactement la fonction de même nom de code/arbre.c. */
(function () {
  'use strict';

  function nomValeur(o) { return o.champs.valeur === undefined ? '?' : String(o.champs.valeur); }

  /* Un champ pointeur jamais écrit a une valeur indéterminée en C. */
  function lirePointeur(s, o, champ) {
    var p = o.champs[champ];
    if (p === undefined) s.invalide('Le champ `' + champ + '` du nœud ' + nomValeur(o) + ' n’a jamais reçu de valeur : en C, son contenu est indéterminé et le suivre est un comportement indéfini.');
    if (p !== null && p.mort) s.invalide('Le champ `' + champ + '` du nœud ' + nomValeur(o) + ' désigne une mémoire déjà libérée : la suivre est un comportement indéfini.');
    return p;
  }
  function lireValeur(s, o) {
    if (o.champs.valeur === undefined) s.invalide('Un nœud traversé n’a pas de `valeur` : en C, son contenu est indéterminé.');
    return o.champs.valeur;
  }
  function creer(s, v) {
    var n = s.allouer('Noeud');
    n.champs.valeur = v; n.champs.gauche = null; n.champs.droite = null;
    return n;
  }

  /* ---------- vue : dessin de l'arbre ---------- */
  var R = 17, DX = 44, DY = 62, MARGE = 26, HAUT = 40;

  function dessiner(e, esc) {
    if (!e) return '<p class="lx-small">Aucun nœud pour l’instant.</p>';
    var objets = {}, vise = {}, noms = {}, libres = [];
    (e.tas || []).forEach(function (o) { if (o.type === 'Noeud' && !o.libere) objets[o.id] = o; });
    function cible(p) { return p && p.vers !== undefined && objets[p.vers] ? p.vers : null; }
    Object.keys(objets).forEach(function (id) {
      ['gauche', 'droite'].forEach(function (c) { var t = cible(objets[id].champs[c]); if (t !== null && String(t) !== id) vise[t] = true; });
    });
    /* pointeurs de main et de l'appel en cours */
    var cadres = [e.appels[0]];
    if (e.appels.length > 1) cadres.push(e.appels[e.appels.length - 1]);
    cadres.forEach(function (c, k) {
      (c.variables || []).forEach(function (v) {
        if (!v.type || v.type.replace(/\s/g, '') !== 'Noeud*') return;
        var nom = v.nom + (k > 0 ? ' (' + c.nom + ')' : '');
        var t = cible(v.valeur);
        if (t !== null) (noms[t] = noms[t] || []).push(nom);
        else if (v.valeur === null) libres.push(nom + ' = NULL');
        else if (v.valeur === undefined) libres.push(nom + ' : non initialisé');
        else libres.push(nom + ' : mémoire libérée');
      });
    });
    /* placement : ordre infixe pour x, profondeur pour y */
    var racines = Object.keys(objets).filter(function (id) { return !vise[id]; });
    racines.sort(function (a, b) { return (noms[b] ? 1 : 0) - (noms[a] ? 1 : 0) || a - b; });
    var pos = {}, col = 0, prof = 0;
    function placer(id, p, vus) {
      if (id === null || vus[id] || pos[id]) return;
      vus[id] = true;
      placer(cible(objets[id].champs.gauche), p + 1, vus);
      pos[id] = { x: MARGE + col * DX, y: HAUT + p * DY }; col++; prof = Math.max(prof, p);
      placer(cible(objets[id].champs.droite), p + 1, vus);
    }
    racines.forEach(function (id) { placer(id, 0, {}); col += 0.5; });
    Object.keys(objets).forEach(function (id) { if (!pos[id]) placer(id, 0, {}); });
    var largeur = Math.max(120, MARGE * 2 + (col - 1) * DX), hauteur = HAUT + prof * DY + R + 28;
    var traits = '', boites = '', marques = '';
    Object.keys(objets).forEach(function (id) {
      var o = objets[id], a = pos[id];
      [['gauche', -1], ['droite', 1]].forEach(function (cs) {
        var p = o.champs[cs[0]], t = cible(p);
        if (t !== null) {
          var b = pos[t];
          traits += '<line x1="' + a.x + '" y1="' + (a.y + R) + '" x2="' + b.x + '" y2="' + (b.y - R) + '" stroke="currentColor" stroke-width="2"/>';
        } else if (p === undefined) {
          marques += '<text x="' + (a.x + cs[1] * 16) + '" y="' + (a.y + R + 16) + '" text-anchor="middle" font-size="14" fill="var(--_danger)">?</text>';
        } else if (p !== null) {
          marques += '<text x="' + (a.x + cs[1] * 16) + '" y="' + (a.y + R + 16) + '" text-anchor="middle" font-size="14" fill="var(--_danger)">x</text>';
        }
      });
      var seul = !vise[id] && !noms[id];
      boites += '<circle cx="' + a.x + '" cy="' + a.y + '" r="' + R + '" fill="var(--_raised)" stroke="' + (seul ? 'var(--_danger)' : 'currentColor') + '" stroke-width="2"/>' +
        '<text x="' + a.x + '" y="' + (a.y + 5) + '" text-anchor="middle" font-size="15" font-family="var(--_mono)" fill="currentColor">' + esc(nomValeur(o)) + '</text>';
      var etiquette = noms[id] ? noms[id].join(', ') : (seul ? 'inaccessible' : '');
      if (etiquette) boites += '<text x="' + a.x + '" y="' + (a.y - R - 6) + '" text-anchor="middle" font-size="13" fill="' + (seul ? 'var(--_danger)' : 'var(--_acc)') + '">' + esc(etiquette) + '</text>';
    });
    var n = Object.keys(objets).length;
    var resume = n === 0 ? 'Aucun nœud en mémoire.' : n + (n > 1 ? ' nœuds' : ' nœud') + ' en mémoire.';
    var desc = racines.map(function (id) { return forme(id); }).join(' ; ');
    function forme(id) {
      var o = objets[id], g = cible(o.champs.gauche), d = cible(o.champs.droite);
      if (g === null && d === null) return nomValeur(o);
      return nomValeur(o) + '(' + (g === null ? '.' : forme(g)) + ',' + (d === null ? '.' : forme(d)) + ')';
    }
    var svg = n === 0 ? '' : '<svg role="img" aria-label="' + esc('Arbre en mémoire : ' + desc + ' (notation valeur(gauche,droite), point = NULL)') + '" viewBox="0 0 ' + largeur + ' ' + hauteur + '" width="100%" style="max-width:' + largeur + 'px">' + traits + boites + marques + '</svg>';
    return svg + '<p class="lx-small">' + esc(resume + (libres.length ? ' ' + libres.join(' ; ') + '.' : '')) + '</p>';
  }

  window.Notion = {
    entete: 'arbre.h',
    inclut: ['stdbool.h', 'stdio.h', 'stdlib.h'],
    constantes: {},
    instructions: ['si', 'boucles', 'fonctions', 'memoire'],
    types: { Noeud: { valeur: 'int', gauche: 'Noeud *', droite: 'Noeud *' } },
    operations: {
      nouveau_noeud: { params: ['int'], retour: 'Noeud *', role: 'crée une feuille (gauche et droite valent NULL)',
        executer: function (s, v) {
          var n = creer(s, v);
          s.expliquer('`nouveau_noeud` réserve un nœud sur le tas : `valeur` vaut ' + v + ', `gauche` et `droite` valent `NULL`.');
          return n;
        } },
      liberer_arbre: { params: ['Noeud *'], role: 'libère tous les nœuds, en ordre suffixe',
        executer: function (s, a) {
          var ordre = [];
          function lib(o) {
            if (o === null) return;
            if (o.mort) s.invalide('Un nœud de l’arbre est déjà libéré : le libérer à nouveau est un comportement indéfini (double `free`).');
            lib(lirePointeur(s, o, 'gauche'));
            lib(lirePointeur(s, o, 'droite'));
            ordre.push(nomValeur(o));
            s.liberer(o);
          }
          lib(a);
          s.expliquer(ordre.length ? 'Les nœuds sont rendus dans l’ordre suffixe : ' + ordre.join(', ') + '.' : '`liberer_arbre(NULL)` ne fait rien : l’arbre est vide.');
        } },
      inserer: { params: ['Noeud **', 'int'], retour: 'bool', role: 'ABR : ajoute la valeur si elle est absente',
        executer: function (s, c, v) {
          var chemin = [], o = c.v;
          if (o === undefined) s.invalide('`' + c.nom + '` n’est pas initialisé : un arbre vide doit valoir `NULL`.');
          if (o === null) { c.v = creer(s, v); s.expliquer('L’arbre était vide : ' + v + ' devient la racine.'); return true; }
          for (;;) {
            if (o.mort) s.invalide('L’arbre désigne une mémoire libérée : comportement indéfini.');
            var x = lireValeur(s, o); chemin.push(x);
            if (v === x) { s.signaler('refus'); s.expliquer('Chemin ' + chemin.join(' → ') + ' : ' + v + ' est déjà présente, rien n’est ajouté (pas de doublon). `inserer` renvoie `false`.'); return false; }
            var champ = v < x ? 'gauche' : 'droite', p = lirePointeur(s, o, champ);
            if (p === null) {
              o.champs[champ] = creer(s, v);
              s.expliquer('Chemin ' + chemin.join(' → ') + ' : ' + v + (v < x ? ' < ' : ' > ') + x + ' et la place `' + champ + '` est vide, la nouvelle feuille ' + v + ' y est accrochée.');
              return true;
            }
            o = p;
          }
        } },
      contient: { params: ['Noeud *', 'int'], retour: 'bool', pure: true, role: 'ABR : indique si la valeur est présente',
        executer: function (s, a, v) {
          var chemin = [], o = a;
          s.signaler('lecture');
          while (o !== null) {
            var x = lireValeur(s, o); chemin.push(x);
            if (v === x) { s.expliquer('Chemin ' + chemin.join(' → ') + ' : ' + v + ' est trouvée, `contient` renvoie `true` (affiché 1).'); return true; }
            o = lirePointeur(s, o, v < x ? 'gauche' : 'droite');
          }
          s.expliquer((chemin.length ? 'Chemin ' + chemin.join(' → ') + ' puis `NULL`' : 'Arbre vide') + ' : ' + v + ' est absente, `contient` renvoie `false` (affiché 0).');
          return false;
        } }
    },
    vue: function (hote, P) {
      var boite = P.el('div', 'lx-arbre'); hote.appendChild(boite);
      return { afficher: function (e) { boite.innerHTML = dessiner(e, P.esc); } };
    }
  };
})();
