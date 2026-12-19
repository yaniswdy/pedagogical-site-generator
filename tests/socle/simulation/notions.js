/* Trois notions décrites pour le moteur. Exemples de test : dans un vrai site, le skill écrit cette description pour sa notion. */
(function (global) {
  'use strict';
  var S = {};
  function taille(s, p) { var n = s.exister(p, 'p').champs.sommet; if (n === undefined) s.invalide('La pile est utilisée avant `initialiser` : en C, `sommet` a une valeur indéterminée.'); return n; }
  function trouver(e, type) { for (var i = 0; i < e.appels.length; i++) for (var j = 0; j < e.appels[i].variables.length; j++) if (e.appels[i].variables[j].type === type) return e.appels[i].variables[j]; return null; }
  function lire(s, t) { if (t.v === undefined) s.invalide('`' + t.nom + '` n\u2019a pas de valeur : initialisez-la à `NULL`.'); return t.v; }

  S.piles = {
    entete: 'pile.h', inclut: ['stdbool.h', 'stdio.h'], constantes: { CAPACITE: 6 }, instructions: ['si', 'boucles'],
    types: { Pile: { donnees: 'int[6]', sommet: 'int' } },
    operations: {
      initialiser: { params: ['Pile *'], role: 'vide la pile', executer: function (s, p) { s.exister(p).champs.sommet = 0; s.expliquer('`sommet` passe à 0 : la pile est vide.'); } },
      est_vide: { params: ['Pile *'], retour: 'bool', pure: true, role: 'indique si la pile est vide', executer: function (s, p) { return taille(s, p) === 0; } },
      empiler: {
        params: ['Pile *', 'int'], retour: 'bool', role: 'ajoute au sommet, renvoie faux si la pile est pleine', executer: function (s, p, v) {
          var n = taille(s, p), c = p.champs;
          if (n === c.donnees.length) { s.expliquer('`sommet` vaut ' + n + ' = `CAPACITE` : la pile est pleine, rien n\u2019est écrit.'); return false; }
          c.donnees[n] = v; c.sommet = n + 1; s.expliquer('Écrit ' + v + ' dans `donnees[' + n + ']`, puis `sommet` passe de ' + n + ' à ' + (n + 1) + '.'); return true;
        }
      },
      depiler: {
        params: ['Pile *'], retour: 'int', role: 'retire et renvoie le sommet', executer: function (s, p) {
          var n = taille(s, p); if (!n) s.invalide('`depiler` sur une pile vide : en C, la fonction lirait `donnees[-1]`, un comportement indéfini.');
          p.champs.sommet = n - 1; s.expliquer('`sommet` recule de ' + n + ' à ' + (n - 1) + ', et `donnees[' + (n - 1) + ']` = ' + p.champs.donnees[n - 1] + ' est renvoyé.'); return p.champs.donnees[n - 1];
        }
      },
      sommet: { params: ['Pile *'], retour: 'int', pure: true, role: 'lit le sommet sans le retirer', executer: function (s, p) { var n = taille(s, p); if (!n) s.invalide('`sommet` sur une pile vide : il n\u2019y a aucune valeur à lire.'); return p.champs.donnees[n - 1]; } },
      afficher_pile: { params: ['Pile *'], role: 'affiche de la base au sommet', executer: function (s, p) { s.afficher('[' + p.champs.donnees.slice(0, taille(s, p)).map(function (v) { return ' ' + v; }).join('') + ' ]\n'); s.expliquer('Affiche la pile, de la base au sommet.'); } }
    },
    vue: function (hote, P) {
      hote.innerHTML = '<p class="lx-eyebrow">Pile</p><div></div>';
      var v = P.StackView(hote.lastChild, { cap: 6, compact: true, memTitle: 'donnees' });
      return { afficher: function (e) {
        var p = e && trouver(e, 'Pile'), c = p && p.champs, n = c && c.sommet || 0, avant = v.size();
        if (e && e.erreur && !n) { v.pop(); return; } /* secousse : la pile est vide */
        if (n === avant + 1) v.push(c.donnees[n - 1]); else if (n === avant - 1) v.pop(); else if (n !== avant || !e) v.set(c ? c.donnees.slice(0, n) : [], c && c.donnees);
      } };
    }
  };

  S.listes = {
    entete: 'liste.h', inclut: ['stdlib.h', 'stdio.h'], instructions: ['si', 'boucles', 'fonctions', 'memoire'],
    types: { Maillon: { valeur: 'int', suivant: 'Maillon *' } },
    operations: {
      inserer_tete: { params: ['Maillon **', 'int'], role: 'ajoute un maillon au début', executer: function (s, t, v) { lire(s, t); var m = s.allouer('Maillon'); m.champs.valeur = v; m.champs.suivant = t.v; t.v = m; s.expliquer('Un maillon contenant ' + v + ' est créé, relié à l\u2019ancienne tête, puis `' + t.nom + '` le désigne.'); } },
      supprimer_tete: { params: ['Maillon **'], role: 'retire et libère le premier maillon', executer: function (s, t) {
        var m = lire(s, t); if (m === null) s.invalide('`supprimer_tete` sur une liste vide : il n\u2019y a aucun maillon à retirer.');
        t.v = s.exister(m, t.nom).champs.suivant; s.liberer(m); s.expliquer('`' + t.nom + '` passe au maillon suivant, puis l\u2019ancien premier est libéré.');
      } },
      afficher_liste: { params: ['Maillon *'], role: 'affiche les valeurs', executer: function (s, m) {
        var t = '', vus = [];
        for (; m; m = m.champs.suivant) {
          s.exister(m, 'suivant');
          if (vus.indexOf(m) >= 0) s.invalide('La liste boucle sur elle-même : en C, l\u2019affichage ne s\u2019arrêterait jamais.');
          if (m.champs.valeur === undefined || m.champs.suivant === undefined) s.invalide('Un maillon n\u2019est pas entièrement initialisé.');
          vus.push(m); t += m.champs.valeur + ' -> ';
        }
        s.afficher(t + 'NULL\n'); s.expliquer('Parcourt la liste et affiche chaque valeur.');
      } }
    },
    vue: function (hote) {
      hote.innerHTML = '<p class="lx-eyebrow">Liste</p><div class="sim-liste"></div>'; var d = hote.lastChild;
      return { afficher: function (e) {
        d.textContent = ''; if (!e) return;
        var vus = {}, obj = {}; e.tas.forEach(function (o) { obj[o.id] = o; });
        function ajouter(l, balise, texte, change) { var x = document.createElement(balise); x.textContent = texte; if (change) x.className = 'is-change'; l.appendChild(x); }
        function chaine(nom, ref, change) {
          var l = document.createElement('p'), ici = {}, o; ajouter(l, 'b', nom, change);
          while ((o = ref && obj[ref.vers]) && !o.libere && !ici[o.id]) {
            ici[o.id] = vus[o.id] = true; ajouter(l, 'span', ' \u2192 ');
            ajouter(l, 'i', o.champs.valeur === undefined ? '?' : o.champs.valeur, e.changements.some(function (c) { return c === '#' + o.id || c.indexOf('#' + o.id + '.') === 0; }));
            ref = o.champs.suivant;
          }
          ajouter(l, 'span', ' \u2192 ' + (ref === null ? 'NULL' : ref === undefined ? '?' : o && ici[o.id] ? 'n° ' + o.id + ' (boucle)' : 'libéré')); d.appendChild(l);
        }
        e.appels.forEach(function (f, i) { f.variables.forEach(function (v) { if (/\*$/.test(v.type)) chaine((i ? f.nom + ' : ' : '') + v.nom, v.valeur, e.changements.indexOf(i + '/' + v.nom) >= 0); }); });
        e.tas.forEach(function (o) { if (!o.libere && !vus[o.id]) chaine('inaccessible', { vers: o.id }); });
      } };
    }
  };

  S.recursivite = {
    instructions: ['si', 'boucles', 'fonctions'],
    vue: function (hote) {
      hote.innerHTML = '<p class="lx-eyebrow">Pile d\u2019appels</p><ol class="lx-prog sim-appels"></ol>'; var d = hote.lastChild;
      return { afficher: function (e) {
        d.textContent = '';
        (e ? e.appels.slice().reverse() : []).forEach(function (f, i) {
          var li = document.createElement('li'), c = document.createElement('code');
          li.className = i ? '' : 'is-active'; c.textContent = f.nom === 'main' ? 'main()' : f.titre;
          li.appendChild(document.createElement('span')); li.appendChild(c); d.appendChild(li);
        });
      } };
    }
  };
  global.Notions = S;
})(typeof window === 'undefined' ? globalThis : window);
