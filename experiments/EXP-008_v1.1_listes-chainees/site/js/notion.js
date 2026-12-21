/* Description des listes chaînées pour le moteur de simulation du socle.
   Chaque opération reproduit exactement la fonction de même nom dans code/liste.c. */
(function () {
  'use strict';

  /* Lit le champ suivant d'une cellule vivante, en arrêtant si sa valeur est indéterminée. */
  function suivant(s, c) {
    var x = c.champs.suivant;
    if (x === undefined) s.invalide('Le champ `suivant` d’une cellule n’a jamais reçu de valeur : il est indéterminé, et le suivre est un comportement indéfini en C. Pensez à `suivant = NULL` pour la dernière cellule.');
    if (x && x.mort) s.invalide('Le champ `suivant` désigne une cellule déjà libérée : la lire est un comportement indéfini en C.');
    return x;
  }
  function valeur(s, c) {
    var v = c.champs.valeur;
    if (v === undefined) s.invalide('Le champ `valeur` d’une cellule n’a jamais reçu de valeur : son contenu est indéterminé.');
    return v;
  }
  /* Parcourt la liste et renvoie le tableau de ses cellules ; arrête si la chaîne boucle. */
  function cellules(s, tete) {
    var l = [], p = tete;
    if (p && p.mort) s.invalide('La liste désigne une cellule déjà libérée : la parcourir est un comportement indéfini en C.');
    while (p) {
      if (l.indexOf(p) >= 0) s.invalide('La chaîne revient sur une cellule déjà vue : la liste boucle, et le parcours de `liste.c` ne se terminerait jamais.');
      l.push(p); p = suivant(s, p);
    }
    return l;
  }
  function texte(s, tete) {
    return cellules(s, tete).map(function (c) { return valeur(s, c) + ' -> '; }).join('') + 'NULL';
  }
  function nouvelle(s, v) {
    var c = s.allouer('Cellule'); c.champs.valeur = v; c.champs.suivant = null; return c;
  }

  window.Notion = {
    entete: 'liste.h',
    inclut: ['stdbool.h', 'stdio.h', 'stdlib.h'],
    constantes: {},
    instructions: ['si', 'boucles', 'fonctions', 'memoire'],
    types: { Cellule: { valeur: 'int', suivant: 'Cellule *' } },
    operations: {
      creer_cellule: { params: ['int'], retour: 'Cellule *', role: 'alloue une cellule isolée (suivant = NULL)',
        executer: function (s, v) {
          var c = nouvelle(s, v);
          s.expliquer('`creer_cellule` alloue une cellule n° ' + c.id + ' : valeur ' + v + ', suivant `NULL`.');
          return c;
        } },
      inserer_tete: { params: ['Cellule **', 'int'], retour: 'bool', role: 'ajoute v au début de la liste, en O(1)',
        executer: function (s, l, v) {
          var c = nouvelle(s, v);
          c.champs.suivant = l.v;                       /* 1. la nouvelle cellule pointe vers l'ancienne tête */
          l.v = c;                                      /* 2. elle devient la tête */
          s.expliquer('Une cellule ' + v + ' est créée ; son `suivant` reçoit l’ancienne tête, puis `' + l.nom + '` pointe vers elle. Aucun parcours : O(1).');
          return true;
        } },
      inserer_queue: { params: ['Cellule **', 'int'], retour: 'bool', role: 'ajoute v à la fin de la liste, en O(n)',
        executer: function (s, l, v) {
          var t = cellules(s, l.v), c = nouvelle(s, v);
          if (!t.length) { l.v = c; s.expliquer('La liste était vide : la nouvelle cellule ' + v + ' devient la tête.'); return true; }
          t[t.length - 1].champs.suivant = c;
          s.expliquer('On parcourt ' + t.length + ' cellule' + (t.length > 1 ? 's' : '') + ' jusqu’à la dernière, puis son `suivant` reçoit la nouvelle cellule ' + v + '. Coût proportionnel à la longueur : O(n).');
          return true;
        } },
      supprimer_tete: { params: ['Cellule **'], retour: 'bool', role: 'retire et libère la première cellule',
        executer: function (s, l) {
          if (l.v === null) { s.signaler('refus'); s.expliquer('La liste est vide : rien à supprimer, la fonction renvoie `false`.'); return false; }
          var a = s.exister(l.v, l.nom), v = valeur(s, a);
          l.v = suivant(s, a);                          /* lire suivant AVANT de libérer */
          s.liberer(a);
          s.expliquer('`' + l.nom + '` passe à la cellule suivante, puis l’ancienne tête (' + v + ') est libérée. O(1).');
          return true;
        } },
      supprimer: { params: ['Cellule **', 'int'], retour: 'bool', role: 'retire et libère la première cellule qui contient v',
        executer: function (s, l, v) {
          if (l.v === null) { s.signaler('refus'); s.expliquer('La liste est vide : ' + v + ' est absente, la fonction renvoie `false`.'); return false; }
          var t = cellules(s, l.v);
          if (valeur(s, t[0]) === v) {
            l.v = suivant(s, t[0]); s.liberer(t[0]);
            s.expliquer('La tête contient ' + v + ' : c’est une suppression en tête, `' + l.nom + '` change.');
            return true;
          }
          for (var i = 1; i < t.length; i++) {
            if (valeur(s, t[i]) === v) {
              t[i - 1].champs.suivant = suivant(s, t[i]); s.liberer(t[i]);
              s.expliquer('La cellule précédente (' + valeur(s, t[i - 1]) + ') contourne la cellule ' + v + ', qui est ensuite libérée.');
              return true;
            }
          }
          s.signaler('refus'); s.expliquer('Toute la liste est parcourue sans trouver ' + v + ' : rien ne change, la fonction renvoie `false`.');
          return false;
        } },
      longueur: { params: ['Cellule *'], retour: 'int', pure: true, role: 'nombre de cellules, en O(n)',
        executer: function (s, l) {
          var n = cellules(s, l).length; s.signaler('lecture');
          s.expliquer('`longueur` suit les liens jusqu’à `NULL` : ' + n + ' cellule' + (n > 1 ? 's' : '') + '.');
          return n;
        } },
      rechercher: { params: ['Cellule *', 'int'], retour: 'Cellule *', pure: true, role: 'adresse de la première cellule qui contient v, ou NULL',
        executer: function (s, l, v) {
          var t = cellules(s, l); s.signaler('lecture');
          for (var i = 0; i < t.length; i++) if (valeur(s, t[i]) === v) { s.expliquer(v + ' est trouvée dans la cellule n° ' + t[i].id + ', après ' + (i + 1) + ' comparaison' + (i ? 's' : '') + '.'); return t[i]; }
          s.expliquer(v + ' est absente : ' + t.length + ' comparaison' + (t.length > 1 ? 's' : '') + ', la fonction renvoie `NULL`.');
          return null;
        } },
      afficher: { params: ['Cellule *'], role: 'affiche la liste, par exemple « 3 -> 5 -> NULL »',
        executer: function (s, l) {
          s.afficher(texte(s, l) + '\n'); s.signaler('lecture');
          s.expliquer('`afficher` parcourt la liste sans la modifier.');
        } },
      liberer: { params: ['Cellule **'], role: 'libère toutes les cellules et remet la liste à NULL',
        executer: function (s, l) {
          var t = cellules(s, l.v);
          t.forEach(function (c) { s.liberer(c); });
          l.v = null;
          s.expliquer(t.length + ' cellule' + (t.length > 1 ? 's' : '') + ' libérée' + (t.length > 1 ? 's' : '') + ', une à une, en lisant chaque `suivant` avant le `free` ; `' + l.nom + '` vaut ensuite `NULL`.');
        } }
    },
    vue: function (hote) {
      return Socle.Vues.liens(hote, { type: 'Cellule', valeur: 'valeur', liens: ['suivant'], titre: 'Cellules en mémoire' });
    }
  };
})();
