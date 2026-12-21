/* Description de la notion « pile » pour le moteur de simulation du socle.
   Chaque opération reproduit exactement la fonction de même nom de code/pile.c.
   Le moteur ne compile rien : il rejoue un petit sous-ensemble du C. */
(function () {
  'use strict';
  var CAPACITE = 6;

  /* ---------- Pile dans un tableau ---------- */
  function pile(s, p) {
    var x = s.exister(p).champs;
    if (x.taille === undefined) s.invalide('La pile est utilisée avant `initialiser` : en C, son champ `taille` a une valeur indéterminée, et le résultat n’a aucun sens.');
    return x;
  }
  var opsTableau = {
    initialiser: { params: ['Pile *'], role: 'rend la pile vide (taille = 0)',
      executer: function (s, p) { s.exister(p).champs.taille = 0; s.expliquer('`taille` passe à 0 : la pile est vide. Le contenu de `donnees` n’a pas d’importance.'); } },
    est_vide: { params: ['Pile *'], retour: 'bool', pure: true, role: 'vrai si la pile ne contient aucun élément',
      executer: function (s, p) { var x = pile(s, p); s.expliquer('`taille` vaut ' + x.taille + ' : la pile ' + (x.taille === 0 ? 'est vide.' : 'n’est pas vide.')); return x.taille === 0; } },
    est_pleine: { params: ['Pile *'], retour: 'bool', pure: true, role: 'vrai si taille == CAPACITE',
      executer: function (s, p) { var x = pile(s, p); s.expliquer('`taille` vaut ' + x.taille + ' sur ' + CAPACITE + ' : la pile ' + (x.taille === CAPACITE ? 'est pleine.' : 'n’est pas pleine.')); return x.taille === CAPACITE; } },
    empiler: { params: ['Pile *', 'int'], retour: 'bool', role: 'pose v au sommet ; renvoie false si la pile est pleine',
      executer: function (s, p, v) {
        var x = pile(s, p);
        if (x.taille === CAPACITE) { s.signaler('refus'); s.expliquer('La pile est pleine (' + CAPACITE + ' éléments) : `empiler` renvoie `false` et ne change rien.'); return false; }
        x.donnees[x.taille] = v; x.taille++;
        s.expliquer(v + ' est rangé dans `donnees[' + (x.taille - 1) + ']`, puis `taille` passe à ' + x.taille + '. ' + v + ' est le nouveau sommet.');
        return true;
      } },
    depiler: { params: ['Pile *'], retour: 'int', role: 'retire le sommet et le renvoie ; précondition : pile non vide',
      executer: function (s, p) {
        var x = pile(s, p);
        if (x.taille === 0) s.invalide('`depiler` sur une pile vide : la précondition est violée. Dans `pile.c`, `assert` arrête alors le programme.');
        x.taille--;
        s.expliquer('`taille` passe à ' + x.taille + ' ; `depiler` renvoie ' + x.donnees[x.taille] + ', l’ancien sommet. Sa case n’est pas effacée, mais elle ne fait plus partie de la pile.');
        return x.donnees[x.taille];
      } },
    sommet: { params: ['Pile *'], retour: 'int', pure: true, role: 'lit le sommet sans le retirer ; précondition : pile non vide',
      executer: function (s, p) {
        var x = pile(s, p);
        if (x.taille === 0) s.invalide('`sommet` sur une pile vide : la précondition est violée. Dans `pile.c`, `assert` arrête alors le programme.');
        s.signaler('lecture'); s.expliquer('Le sommet est `donnees[' + (x.taille - 1) + ']`, qui vaut ' + x.donnees[x.taille - 1] + '. La pile ne change pas.');
        return x.donnees[x.taille - 1];
      } }
  };

  /* ---------- Pile chaînée : un pointeur vers la cellule du sommet ---------- */
  function lirePointeur(s, c) {
    if (c.v === undefined) s.invalide('`' + c.nom + '` n’a pas été initialisé : en C, il contient une adresse indéterminée. Écrivez `Cellule *' + c.nom + ' = NULL;`.');
    return c.v;
  }
  function cellule(s, x) {
    if (x.champs.suivant === undefined) s.invalide('Le champ `suivant` de la cellule n° ' + x.id + ' n’a jamais reçu de valeur : en C, son contenu est indéterminé.');
    return x;
  }
  var opsChainee = {
    est_vide_c: { params: ['Cellule *'], retour: 'bool', pure: true, role: 'vrai si le pointeur vaut NULL',
      executer: function (s, c) { s.expliquer(c === null ? 'Le pointeur vaut `NULL` : la pile est vide.' : 'Le pointeur désigne une cellule : la pile n’est pas vide.'); return c === null; } },
    empiler_c: { params: ['Cellule **', 'int'], retour: 'bool', role: 'alloue une cellule pour v et la place au sommet',
      executer: function (s, c, v) {
        var ancien = lirePointeur(s, c), n = s.allouer('Cellule');
        n.champs.valeur = v; n.champs.suivant = ancien; c.v = n;
        s.expliquer('`malloc` crée la cellule n° ' + n.id + ' qui reçoit ' + v + ' ; son `suivant` désigne ' + (ancien === null ? '`NULL`' : 'l’ancien sommet (n° ' + ancien.id + ')') + ', puis `' + c.nom + '` désigne la nouvelle cellule.');
        return true;
      } },
    depiler_c: { params: ['Cellule **'], retour: 'int', role: 'retire le sommet, libère sa cellule et renvoie sa valeur ; précondition : pile non vide',
      executer: function (s, c) {
        var x = lirePointeur(s, c);
        if (x === null) s.invalide('`depiler_c` sur une pile vide : la précondition est violée. Dans `pile.c`, `assert` arrête alors le programme.');
        x = cellule(s, s.exister(x, c.nom));
        var v = x.champs.valeur; c.v = x.champs.suivant; s.liberer(x);
        s.expliquer('La valeur ' + v + ' est lue, `' + c.nom + '` descend sur ' + (c.v === null ? '`NULL`' : 'la cellule n° ' + c.v.id) + ', puis la cellule n° ' + x.id + ' est libérée par `free`.');
        return v;
      } },
    sommet_c: { params: ['Cellule *'], retour: 'int', pure: true, role: 'lit la valeur du sommet ; précondition : pile non vide',
      executer: function (s, c) {
        if (c === null) s.invalide('`sommet_c` sur une pile vide : la précondition est violée. Dans `pile.c`, `assert` arrête alors le programme.');
        s.signaler('lecture'); s.expliquer('La cellule du sommet (n° ' + c.id + ') contient ' + c.champs.valeur + '. Rien ne change.');
        return c.champs.valeur;
      } },
    vider_c: { params: ['Cellule **'], role: 'libère toutes les cellules ; le pointeur finit à NULL',
      executer: function (s, c) {
        var x = lirePointeur(s, c), n = 0;
        while (x !== null) { x = cellule(s, s.exister(x, c.nom)); c.v = x.champs.suivant; s.liberer(x); n++; x = c.v; }
        s.expliquer(n ? n + ' cellule' + (n > 1 ? 's' : '') + ' libérée' + (n > 1 ? 's' : '') + ', du sommet vers le fond ; `' + c.nom + '` vaut maintenant `NULL`.' : 'La pile était déjà vide : rien à libérer.');
      } }
  };

  function vuePile(hote) { return window.Socle.Vues.pile(hote, { type: 'Pile', donnees: 'donnees', taille: 'taille', cap: CAPACITE, grand: true }); }

  /* Notion complète ; chaque chapitre en dérive une version restreinte (js/activites.js). */
  window.Notion = {
    entete: 'pile.h',
    inclut: ['stdbool.h'],
    constantes: { CAPACITE: CAPACITE },
    instructions: [],
    types: {
      Pile: { donnees: 'int[6]', taille: 'int' },
      Cellule: { valeur: 'int', suivant: 'Cellule *' }
    },
    operations: Object.assign({}, opsTableau, opsChainee),
    vue: vuePile
  };
  window.NotionParties = { tableau: opsTableau, chainee: opsChainee, vuePile: vuePile };
})();
