/* Description, pour le moteur de simulation, de la table de hachage de code/hachage.c.
   Chaque opération reproduit exactement la fonction C du même nom. */
(function () {
  'use strict';
  var CAP = 7, VIDE = -1, SUPPRIME = -2;

  function nomCase(c) { return c === VIDE ? 'VIDE' : c === SUPPRIME ? 'SUPPRIME' : String(c); }

  /* Renvoie les champs de la table, après avoir vérifié qu'elle existe et qu'elle est initialisée. */
  function table(s, t) {
    var x = s.exister(t, 't').champs;
    if (x.taille === undefined || x.cles.some(function (c) { return c === undefined; }))
      s.invalide('La table est utilisée avant `initialiser` : ses cases ont une valeur indéterminée. En C, le résultat n’aurait aucun sens.');
    return x;
  }

  function hacher(cle) { return cle % CAP; }

  function suite(vus) {
    return vus.map(function (v) { return v.i + ' (' + nomCase(v.c) + ')'; }).join(', ');
  }

  window.Notion = {
    entete: 'hachage.h',
    inclut: ['stdbool.h', 'stdio.h'],
    constantes: { CAPACITE: CAP, VIDE: VIDE, SUPPRIME: SUPPRIME },
    instructions: ['si', 'boucles', 'fonctions'],
    types: { Table: { cles: 'int[7]', taille: 'int' } },
    operations: {
      initialiser: { params: ['Table *'], role: 'met toutes les cases à VIDE et la taille à 0',
        executer: function (s, t) {
          var x = s.exister(t, 't').champs;
          for (var i = 0; i < CAP; i++) x.cles[i] = VIDE;
          x.taille = 0;
          s.expliquer('Les 7 cases valent `VIDE` et `taille` vaut 0 : la table est vide.');
        } },
      hacher: { params: ['int'], retour: 'int', pure: true, role: 'renvoie cle % CAPACITE',
        executer: function (s, cle) {
          var h = hacher(cle);
          s.signaler('lecture');
          if (h < 0) s.expliquer('`hacher(' + cle + ')` = ' + cle + ' % 7 = ' + h + ' : en C, le reste a le signe de la clé. Ce n’est pas un indice de case valide.');
          else s.expliquer('`hacher(' + cle + ')` = ' + cle + ' % 7 = ' + h + '.');
          return h;
        } },
      lire_case: { params: ['Table *', 'int'], retour: 'int', pure: true, role: 'renvoie le contenu de la case i',
        executer: function (s, t, i) {
          var x = table(s, t);
          if (i < 0 || i >= CAP) s.invalide('`lire_case(t, ' + i + ')` : l’indice doit être entre 0 et 6. Lire hors du tableau est un comportement indéfini en C.');
          s.signaler('lecture');
          s.expliquer('La case ' + i + ' contient ' + nomCase(x.cles[i]) + (x.cles[i] < 0 ? ' (' + x.cles[i] + ')' : '') + '.');
          return x.cles[i];
        } },
      chercher: { params: ['Table *', 'int'], retour: 'bool', pure: true, role: 'indique si la clé est dans la table',
        executer: function (s, t, cle) {
          var x = table(s, t);
          s.signaler('lecture');
          if (cle < 0) { s.expliquer('Clé ' + cle + ' négative : elle ne peut pas être dans la table.'); return false; }
          var depart = hacher(cle), vus = [];
          for (var k = 0; k < CAP; k++) {
            var i = (depart + k) % CAP, c = x.cles[i];
            vus.push({ i: i, c: c });
            if (c === cle) { s.expliquer('`hacher(' + cle + ')` = ' + depart + '. Cases examinées : ' + suite(vus) + '. Clé trouvée en case ' + i + '.'); return true; }
            if (c === VIDE) { s.expliquer('`hacher(' + cle + ')` = ' + depart + '. Cases examinées : ' + suite(vus) + '. Une case VIDE arrête la recherche : ' + cle + ' est absente.'); return false; }
          }
          s.expliquer('`hacher(' + cle + ')` = ' + depart + '. Les 7 cases ont été examinées sans trouver ' + cle + ' : absente.');
          return false;
        } },
      inserer: { params: ['Table *', 'int'], retour: 'bool', role: 'range la clé si elle est absente et qu’il reste une case',
        executer: function (s, t, cle) {
          var x = table(s, t);
          if (cle < 0) { s.signaler('refus'); s.expliquer('Clé ' + cle + ' refusée : les clés doivent être positives ou nulles (VIDE et SUPPRIME sont négatifs).'); return false; }
          var depart = hacher(cle), libre = -1, vus = [];
          for (var k = 0; k < CAP; k++) {
            var i = (depart + k) % CAP, c = x.cles[i];
            vus.push({ i: i, c: c });
            if (c === cle) { s.signaler('refus'); s.expliquer('`hacher(' + cle + ')` = ' + depart + '. Cases examinées : ' + suite(vus) + '. La clé est déjà présente : pas de doublon, rien ne change.'); return false; }
            if (c === SUPPRIME && libre === -1) libre = i;
            if (c === VIDE) { if (libre === -1) libre = i; break; }
          }
          if (libre === -1) { s.signaler('refus'); s.expliquer('`hacher(' + cle + ')` = ' + depart + '. Les 7 cases sont occupées : table pleine, insertion refusée.'); return false; }
          x.cles[libre] = cle;
          x.taille++;
          s.expliquer('`hacher(' + cle + ')` = ' + depart + '. Cases examinées : ' + suite(vus) + '. ' + cle + ' est rangée en case ' + libre + (libre === depart ? '' : ', la première case réutilisable du sondage') + '. `taille` vaut ' + x.taille + '.');
          return true;
        } },
      supprimer: { params: ['Table *', 'int'], retour: 'bool', role: 'remplace la clé par SUPPRIME',
        executer: function (s, t, cle) {
          var x = table(s, t);
          if (cle < 0) { s.signaler('refus'); s.expliquer('Clé ' + cle + ' négative : elle ne peut pas être dans la table.'); return false; }
          var depart = hacher(cle), vus = [];
          for (var k = 0; k < CAP; k++) {
            var i = (depart + k) % CAP, c = x.cles[i];
            vus.push({ i: i, c: c });
            if (c === cle) {
              x.cles[i] = SUPPRIME; x.taille--;
              s.expliquer('`hacher(' + cle + ')` = ' + depart + '. Cases examinées : ' + suite(vus) + '. La case ' + i + ' devient SUPPRIME (et non VIDE). `taille` vaut ' + x.taille + '.');
              return true;
            }
            if (c === VIDE) { s.signaler('refus'); s.expliquer('`hacher(' + cle + ')` = ' + depart + '. Cases examinées : ' + suite(vus) + '. ' + cle + ' est absente : rien à supprimer.'); return false; }
          }
          s.signaler('refus'); s.expliquer('Les 7 cases ont été examinées : ' + cle + ' est absente, rien à supprimer.');
          return false;
        } }
    },
    /* Vue : les 7 cases de la table, avec leur indice. */
    vue: function (hote, P) {
      var bloc = P.el('div', 'lx-mem'), titre = P.el('p', 'lx-mem-title'), liste = P.el('ul', 'lx-mem-cells'), legende = P.el('p', 'lx-mem-title');
      liste.style.setProperty('--cap', CAP);
      legende.textContent = '· = VIDE    × = SUPPRIME';
      bloc.appendChild(titre); bloc.appendChild(liste); bloc.appendChild(legende); hote.appendChild(bloc);
      var avant = null;
      function trouver(e) {
        if (!e) return null;
        for (var a = 0; a < e.appels.length; a++) {
          var v = e.appels[a].variables.filter(function (x) { return x.type === 'Table' && x.champs; })[0];
          if (v) return { nom: v.nom, champs: v.champs };
        }
        var o = (e.tas || []).filter(function (x) { return x.type === 'Table' && !x.libere; })[0];
        return o ? { nom: 'table', champs: o.champs } : null;
      }
      return { afficher: function (e) {
        var tb = trouver(e), cles = tb ? tb.champs.cles : [];
        liste.innerHTML = '';
        titre.textContent = tb ? 'Table ' + tb.nom + ' : taille = ' + (tb.champs.taille === undefined ? '?' : tb.champs.taille) : 'Table (pas encore déclarée)';
        for (var i = 0; i < CAP; i++) {
          var c = cles[i], li = P.el('li'), idx = P.el('span'), val = P.el('b');
          idx.textContent = String(i);
          if (c === undefined) { val.textContent = '?'; li.className = 'is-unset'; }
          else if (c === VIDE) { val.textContent = '·'; li.className = 'is-unset'; }
          else if (c === SUPPRIME) { val.textContent = '×'; li.className = 'is-stale'; }
          else { val.textContent = String(c); li.className = 'is-on'; }
          if (avant && tb && avant[i] !== c) li.className += ' is-next';
          li.title = 'case ' + i + ' : ' + (c === undefined ? 'indéterminée' : nomCase(c));
          li.appendChild(idx); li.appendChild(val); liste.appendChild(li);
        }
        avant = tb ? cles.slice() : null;
      } };
    }
  };
})();
