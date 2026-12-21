/* Description de la notion pour le moteur de simulation. Chaque opération reproduit exactement code/pile.c. */
(function () {
  'use strict';
  var CAP = 6;

  /* une Pile utilisée avant initialiser a un champ nb indéterminé */
  function pile(s, p) {
    var x = s.exister(p).champs;
    if (x.nb === undefined) s.invalide('La pile est utilisée avant `initialiser` : `nb` a une valeur indéterminée. En C, le comportement est indéfini.');
    return x;
  }
  /* case d'un pointeur Cellule * reçue par adresse (paramètre Cellule **) */
  function tete(s, c) {
    if (c.v === undefined) s.invalide('`' + c.nom + '` n’est pas initialisé : il faut écrire `Cellule *' + c.nom + ' = NULL;` pour une pile vide.');
    if (c.v !== null) s.exister(c.v, c.nom);
    return c.v;
  }

  window.Notion = {
    entete: 'pile.h',
    inclut: ['stdbool.h'],
    constantes: { CAPACITE: CAP },
    instructions: ['si', 'boucles', 'fonctions'],
    types: {
      Pile: { donnees: 'int[6]', nb: 'int' },
      Cellule: { valeur: 'int', suivant: 'Cellule *' }
    },
    operations: {
      initialiser: { params: ['Pile *'], role: 'rend la pile vide (nb = 0)',
        executer: function (s, p) { s.exister(p).champs.nb = 0; s.expliquer('`nb` passe à 0 : la pile est vide. Les cases de `donnees` ne sont pas effacées.'); } },
      est_vide: { params: ['Pile *'], retour: 'bool', pure: true, role: 'vrai si nb vaut 0',
        executer: function (s, p) { var x = pile(s, p); s.signaler('lecture'); s.expliquer('`est_vide` compare `nb` (' + x.nb + ') à 0.'); return x.nb === 0; } },
      est_pleine: { params: ['Pile *'], retour: 'bool', pure: true, role: 'vrai si nb vaut CAPACITE',
        executer: function (s, p) { var x = pile(s, p); s.signaler('lecture'); s.expliquer('`est_pleine` compare `nb` (' + x.nb + ') à `CAPACITE` (' + CAP + ').'); return x.nb === CAP; } },
      taille: { params: ['Pile *'], retour: 'int', pure: true, role: 'renvoie nb',
        executer: function (s, p) { var x = pile(s, p); s.signaler('lecture'); s.expliquer('`taille` renvoie `nb`, soit ' + x.nb + '.'); return x.nb; } },
      empiler: { params: ['Pile *', 'int'], retour: 'bool', role: 'pose v au sommet ; renvoie false si la pile est pleine',
        executer: function (s, p, v) {
          var x = pile(s, p);
          if (x.nb === CAP) { s.signaler('refus'); s.expliquer('La pile est pleine (`nb` = ' + CAP + ') : `empiler` refuse ' + v + ' et renvoie `false`. Écrire `donnees[' + CAP + ']` sortirait du tableau.'); return false; }
          x.donnees[x.nb] = v; x.nb++;
          s.expliquer(v + ' est rangé dans `donnees[' + (x.nb - 1) + ']`, puis `nb` passe à ' + x.nb + '.');
          return true; } },
      depiler: { params: ['Pile *'], retour: 'int', role: 'retire et renvoie le sommet ; précondition : pile non vide',
        executer: function (s, p) {
          var x = pile(s, p);
          if (x.nb === 0) s.invalide('`depiler` sur une pile vide : la précondition est violée. Dans `pile.c`, `assert` arrête le programme ; sans lui, on lirait `donnees[-1]`, un comportement indéfini.');
          x.nb--;
          s.expliquer('`nb` passe à ' + x.nb + ' et `depiler` renvoie `donnees[' + x.nb + ']`, soit ' + x.donnees[x.nb] + '. La case n’est pas effacée.');
          return x.donnees[x.nb]; } },
      sommet: { params: ['Pile *'], retour: 'int', pure: true, role: 'renvoie le sommet sans le retirer ; précondition : pile non vide',
        executer: function (s, p) {
          var x = pile(s, p);
          if (x.nb === 0) s.invalide('`sommet` sur une pile vide : la précondition est violée. Dans `pile.c`, `assert` arrête le programme ; sans lui, on lirait `donnees[-1]`, un comportement indéfini.');
          s.signaler('lecture'); s.expliquer('`sommet` lit `donnees[' + (x.nb - 1) + ']`, soit ' + x.donnees[x.nb - 1] + ', sans modifier la pile.');
          return x.donnees[x.nb - 1]; } },
      est_vide_liste: { params: ['Cellule *'], retour: 'bool', pure: true, role: 'vrai si le pointeur vaut NULL',
        executer: function (s, c) { s.signaler('lecture'); s.expliquer(c === null ? 'Le pointeur vaut `NULL` : la pile est vide.' : 'Le pointeur désigne une cellule : la pile n’est pas vide.'); return c === null; } },
      empiler_liste: { params: ['Cellule **', 'int'], retour: 'bool', role: 'alloue une cellule et la place au sommet',
        executer: function (s, c, v) {
          var ancien = tete(s, c), n = s.allouer('Cellule');
          n.champs.valeur = v; n.champs.suivant = ancien; c.v = n;
          s.expliquer('`malloc` réserve la cellule n° ' + n.id + ', qui reçoit ' + v + ' et pointe vers ' + (ancien ? 'l’ancien sommet (n° ' + ancien.id + ')' : '`NULL`') + ' ; `' + c.nom + '` désigne maintenant cette cellule.');
          return true; } },
      depiler_liste: { params: ['Cellule **'], retour: 'int', role: 'retire le sommet, libère sa cellule et renvoie sa valeur',
        executer: function (s, c) {
          var t = tete(s, c);
          if (t === null) s.invalide('`depiler_liste` sur une pile vide : `' + c.nom + '` vaut `NULL`. Dans `pile.c`, `assert` arrête le programme ; sans lui, on lirait `NULL->valeur`, un comportement indéfini.');
          var v = t.champs.valeur; c.v = t.champs.suivant; s.liberer(t);
          s.expliquer('La valeur ' + v + ' est lue, `' + c.nom + '` passe à ' + (c.v ? 'la cellule n° ' + c.v.id : '`NULL`') + ', puis la cellule n° ' + t.id + ' est libérée par `free`.');
          return v; } },
      sommet_liste: { params: ['Cellule *'], retour: 'int', pure: true, role: 'renvoie la valeur du sommet ; précondition : pile non vide',
        executer: function (s, c) {
          if (c === null) s.invalide('`sommet_liste` sur une pile vide : le pointeur vaut `NULL`. Dans `pile.c`, `assert` arrête le programme ; sans lui, on lirait `NULL->valeur`, un comportement indéfini.');
          var t = s.exister(c); s.signaler('lecture'); s.expliquer('`sommet_liste` lit la valeur de la cellule n° ' + t.id + ' : ' + t.champs.valeur + '.');
          return t.champs.valeur; } }
    },
    vue: function (hote) { return Socle.Vues.pile(hote, { type: 'Pile', donnees: 'donnees', taille: 'nb', cap: CAP, titre: 'Pile', grand: true }); }
  };

  /* chapitre 5 : mêmes opérations, avec malloc et free, et une vue des cellules reliées */
  window.NotionListe = Object.assign({}, window.Notion, {
    inclut: ['stdbool.h'],
    instructions: ['si', 'boucles', 'fonctions', 'memoire'],
    vue: function (hote) { return Socle.Vues.liens(hote, { type: 'Cellule', valeur: 'valeur', liens: ['suivant'], titre: 'Cellules de la pile' }); }
  });
})();
