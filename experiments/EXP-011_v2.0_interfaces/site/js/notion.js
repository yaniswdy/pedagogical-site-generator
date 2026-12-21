/* Description, pour le moteur de simulation, de l'interface pile.h.
   Chaque opération reproduit exactement la fonction de code/pile.c. */
(function () {
  'use strict';

  var CAPACITE = 6;

  /* Renvoie les champs d'une pile initialisée, ou arrête la simulation. */
  function pile(s, p, nom) {
    var x = s.exister(p, nom || 'p').champs;
    if (x.taille === undefined) {
      s.invalide('La pile est utilisée avant `pile_initialiser` : son champ `taille` a une valeur indéterminée. En C, la lire est un comportement indéfini.');
    }
    return x;
  }

  window.Notion = {
    entete: 'pile.h',
    inclut: ['stdbool.h', 'stdio.h'],
    constantes: { PILE_CAPACITE: CAPACITE },
    instructions: ['si', 'boucles', 'fonctions'],
    types: { Pile: { donnees: 'int[6]', taille: 'int' } },
    operations: {
      pile_initialiser: {
        params: ['Pile *'], role: 'rend la pile vide',
        executer: function (s, p) {
          var x = s.exister(p, 'p').champs;
          x.taille = 0;
          s.expliquer('`taille` passe à 0 : la pile est vide. Les cases de `donnees` gardent des valeurs indéterminées, que personne ne lira.');
        }
      },
      pile_est_vide: {
        params: ['Pile *'], retour: 'bool', pure: true, role: 'vrai si la pile est vide',
        executer: function (s, p) {
          var x = pile(s, p);
          s.signaler('lecture');
          s.expliquer('`pile_est_vide` compare `taille` (' + x.taille + ') à 0.');
          return x.taille === 0;
        }
      },
      pile_est_pleine: {
        params: ['Pile *'], retour: 'bool', pure: true, role: 'vrai si la pile contient PILE_CAPACITE éléments',
        executer: function (s, p) {
          var x = pile(s, p);
          s.signaler('lecture');
          s.expliquer('`pile_est_pleine` compare `taille` (' + x.taille + ') à `PILE_CAPACITE` (' + CAPACITE + ').');
          return x.taille === CAPACITE;
        }
      },
      pile_taille: {
        params: ['Pile *'], retour: 'int', pure: true, role: "renvoie le nombre d'éléments",
        executer: function (s, p) {
          var x = pile(s, p);
          s.signaler('lecture');
          s.expliquer('La pile contient ' + x.taille + ' élément(s).');
          return x.taille;
        }
      },
      pile_empiler: {
        params: ['Pile *', 'int'], retour: 'bool', role: 'place v au sommet ; false si la pile est pleine',
        executer: function (s, p, v) {
          var x = pile(s, p);
          if (x.taille === CAPACITE) {
            s.signaler('refus');
            s.expliquer('Pile pleine : `pile_empiler` renvoie `false` et ne modifie rien. Le refus fait partie du contrat.');
            return false;
          }
          x.donnees[x.taille] = v;
          x.taille += 1;
          s.expliquer(v + ' est rangé dans `donnees[' + (x.taille - 1) + ']` ; `taille` passe à ' + x.taille + '.');
          return true;
        }
      },
      pile_depiler: {
        params: ['Pile *'], retour: 'int', role: 'retire et renvoie le sommet (précondition : non vide)',
        executer: function (s, p) {
          var x = pile(s, p);
          if (x.taille === 0) {
            s.invalide('Précondition violée : `pile_depiler` sur une pile vide. Dans pile.c, `assert` arrêterait le programme ; compilé avec NDEBUG, le comportement serait indéfini.');
          }
          x.taille -= 1;
          s.expliquer('`taille` passe à ' + x.taille + ' ; la valeur renvoyée est `donnees[' + x.taille + ']` = ' + x.donnees[x.taille] + '.');
          return x.donnees[x.taille];
        }
      },
      pile_sommet: {
        params: ['Pile *'], retour: 'int', pure: true, role: 'renvoie le sommet sans le retirer (précondition : non vide)',
        executer: function (s, p) {
          var x = pile(s, p);
          if (x.taille === 0) {
            s.invalide('Précondition violée : `pile_sommet` sur une pile vide. Dans pile.c, `assert` arrêterait le programme ; compilé avec NDEBUG, le comportement serait indéfini.');
          }
          s.signaler('lecture');
          s.expliquer('Le sommet est `donnees[' + (x.taille - 1) + ']` = ' + x.donnees[x.taille - 1] + ' ; la pile ne change pas.');
          return x.donnees[x.taille - 1];
        }
      }
    },
    vue: function (hote) {
      return Socle.Vues.pile(hote, { type: 'Pile', donnees: 'donnees', taille: 'taille', cap: CAPACITE });
    }
  };
})();
