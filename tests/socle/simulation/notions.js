/* Trois notions décrites pour le moteur. Exemples de test : dans un vrai site, le skill écrit cette description pour sa notion. */
(function (global) {
  'use strict';
  var S = {};
  function taille(s, p) { var n = s.exister(p, 'p').champs.sommet; if (n === undefined) s.invalide('La pile est utilisée avant `initialiser` : en C, `sommet` a une valeur indéterminée.'); return n; }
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
          if (n === c.donnees.length) { s.expliquer('`sommet` vaut ' + n + ' = `CAPACITE` : la pile est pleine, rien n\u2019est écrit.'); s.signaler('refus'); return false; }
          c.donnees[n] = v; c.sommet = n + 1; s.expliquer('Écrit ' + v + ' dans `donnees[' + n + ']`, puis `sommet` passe de ' + n + ' à ' + (n + 1) + '.'); return true;
        }
      },
      depiler: {
        params: ['Pile *'], retour: 'int', role: 'retire et renvoie le sommet', executer: function (s, p) {
          var n = taille(s, p); if (!n) s.invalide('`depiler` sur une pile vide : en C, la fonction lirait `donnees[-1]`, un comportement indéfini.');
          p.champs.sommet = n - 1; s.expliquer('`sommet` recule de ' + n + ' à ' + (n - 1) + ', et `donnees[' + (n - 1) + ']` = ' + p.champs.donnees[n - 1] + ' est renvoyé.'); return p.champs.donnees[n - 1];
        }
      },
      sommet: { params: ['Pile *'], retour: 'int', pure: true, role: 'lit le sommet sans le retirer', executer: function (s, p) { var n = taille(s, p); if (!n) s.invalide('`sommet` sur une pile vide : il n\u2019y a aucune valeur à lire.'); s.signaler('lecture'); return p.champs.donnees[n - 1]; } },
      afficher_pile: { params: ['Pile *'], role: 'affiche de la base au sommet', executer: function (s, p) { s.afficher('[' + p.champs.donnees.slice(0, taille(s, p)).map(function (v) { return ' ' + v; }).join('') + ' ]\n'); s.expliquer('Affiche la pile, de la base au sommet.'); } }
    },
    vue: function (hote) { return Socle.Vues.pile(hote, { type: 'Pile', donnees: 'donnees', taille: 'sommet', cap: 6 }); }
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
    vue: function (hote) { return Socle.Vues.liens(hote, { type: 'Maillon', valeur: 'valeur', liens: ['suivant'], titre: 'Liste' }); }
  };

  S.recursivite = {
    instructions: ['si', 'boucles', 'fonctions'],
    vue: function (hote) { return Socle.Vues.appels(hote); }
  };
  global.Notions = S;
})(typeof window === 'undefined' ? globalThis : window);
