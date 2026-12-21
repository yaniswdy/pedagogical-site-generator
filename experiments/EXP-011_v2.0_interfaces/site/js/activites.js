/* Montage des activités de chaque chapitre. Les énoncés, indices et corrections sont dans les pages. */
(function () {
  'use strict';
  var N = window.Notion;
  var $ = function (s) { return document.querySelector(s); };

  var ENTETE = '#include <stdio.h>\n#include "pile.h"\n\n';
  var FIN = '    return 0;\n}\n';

  /* Accès à l'état simulé. */
  function variable(e, nom) {
    if (!e || !e.appels || !e.appels[0]) { return undefined; }
    return e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0];
  }
  function champsPile(e, nom) {
    var v = variable(e, nom);
    return v && v.champs;
  }
  /* Contenu du fond vers le sommet, ou null si la pile n'est pas initialisée. */
  function contenu(c) {
    if (!c || c.taille === undefined) { return null; }
    return c.donnees.slice(0, c.taille);
  }
  function decrire(c) {
    var t = contenu(c);
    if (t === null) { return 'non initialisée'; }
    return t.length === 0 ? 'vide' : t.join(', ');
  }
  function lignesEtat(e, noms) {
    return noms.map(function (nom) {
      return ['Pile ' + nom + ' (fond → sommet)', decrire(champsPile(e, nom))];
    });
  }

  /* Construit un main de test : déclare p, l'initialise, empile les valeurs, puis ajoute corps. */
  function mainDeTest(valeurs, corps) {
    var s = 'int main(void)\n{\n    Pile p;\n    pile_initialiser(&p);\n';
    valeurs.forEach(function (x) { s += '    pile_empiler(&p, ' + x + ');\n'; });
    return s + corps + FIN;
  }

  var AFFICHER_ET_VIDER = 'void afficher_et_vider(Pile *p)\n{\n    while (!pile_est_vide(p)) {\n        printf("%d\\n", pile_depiler(p));\n    }\n}\n';

  var chapitres = {

    utiliser: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Labo.mount($('#labo'), {
        titre: 'Manipuler la pile par son interface',
        intro: 'Chaque bouton ajoute un appel à une fonction de pile.h ; la simulation rejoue le programme et dessine la pile.',
        notion: N, simulateur: sim,
        source: 'code/01-labo.c',
        avant: ENTETE + 'int main(void)\n{\n    Pile p;\n    pile_initialiser(&p);\n',
        apres: FIN,
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 5, min: -99, max: 99 }],
        operations: [
          { titre: 'Empiler', icone: 'plus', code: 'pile_empiler(&p, {v});' },
          { titre: 'Dépiler', icone: 'up', code: 'if (!pile_est_vide(&p)) { printf("%d\\n", pile_depiler(&p)); }' },
          { titre: 'Sommet', icone: 'eye', code: 'if (!pile_est_vide(&p)) { printf("%d\\n", pile_sommet(&p)); }' },
          { titre: 'Taille', icone: 'info', code: 'printf("%d\\n", pile_taille(&p));' }
        ],
        pret: 'La pile p est initialisée et vide. Empilez quelques valeurs, puis dépilez-les : la dernière posée sort la première.',
        etat: function (e) { return lignesEtat(e, ['p']); }
      });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        avant: ENTETE + 'int main(void)\n{\n    Pile p;\n    pile_initialiser(&p);\n    pile_empiler(&p, 3);\n    pile_empiler(&p, 8);\n    pile_empiler(&p, 6);\n',
        apres: FIN,
        appels: [{ code: 'pile_depiler(&p);' }, { code: 'pile_empiler(&p, {v});' }],
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 6, min: -99, max: 99 }],
        max: 4,
        cible: ['Pile p, du fond au sommet : 3, 6, 8'],
        verifier: function (e) {
          var t = contenu(champsPile(e, 'p'));
          if (t === null) { return ['La pile n\'est pas dans un état lisible.']; }
          if (t.join(',') === '3,6,8') { return []; }
          if (t.length !== 3) {
            return ['La pile contient ' + t.length + ' élément(s) (' + (t.join(', ') || 'aucun') + ') au lieu de 3. Chaque élément retiré doit être reposé.'];
          }
          if (t[0] !== 3) {
            return ['Le fond vaut ' + t[0] + ' au lieu de 3 : seuls les deux éléments du haut doivent bouger, il ne fallait pas descendre jusqu\'au fond.'];
          }
          return ['Vous obtenez ' + t.join(', ') + '. L\'élément posé en dernier devient le sommet : lequel doit être empilé en premier ?'];
        },
        explication: 'Pour atteindre un élément sous le sommet, il faut retirer ce qui est au-dessus : l\'interface n\'offre aucun autre accès.',
        acquis: ['Composer des appels à une interface pour atteindre un état visé', 'Raisonner sur une pile sans connaître son implémentation']
      });
    },

    entete: function () {
      Socle.Defi.mount($('#defi'), {
        notion: N,
        reponse: '3',
        retours: {
          '1': 'Seul pile.c inclut pile.h directement, mais #include recopie aussi les en-têtes inclus par un autre en-tête : suivez la chaîne depuis calcul.h.',
          '2': 'Vous avez sans doute compté pile.c et calcul.c. Regardez main.c : il inclut calcul.h, qui inclut pile.h.',
          '4': 'journal.c n\'inclut que <stdio.h> : il ne lit jamais pile.h, sa compilation ne peut pas en dépendre.',
          '5': 'Seuls les fichiers .c se compilent avec gcc -c ; un .h n\'est pas compilé seul, il est lu par les .c qui l\'incluent.',
          '6': 'On ne compte que les fichiers .c, et seulement ceux qui lisent pile.h, directement ou non.'
        },
        explication: 'pile.c, calcul.c et main.c lisent pile.h, directement ou à travers calcul.h : les trois doivent être recompilés. journal.c n\'en dépend pas.',
        acquis: ['Suivre les inclusions d\'un projet', 'Savoir ce qu\'une modification d\'en-tête oblige à recompiler']
      });
    },

    contrat: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      var cas = function (nom, valeurs, sortie, aide) {
        return {
          nom: nom,
          suite: '\n' + mainDeTest(valeurs, '    printf("%d\\n", pile_somme_en_vidant(&p));\n    printf("%d\\n", pile_taille(&p));\n'),
          sortie: sortie, aide: aide
        };
      };
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          cas('pile vide', [], '0\n0\n', 'Sur une pile vide, la somme vaut 0 et aucun pile_depiler ne doit être appelé : c\'est sa précondition.'),
          cas('pile 4, 7, 2', [4, 7, 2], '13\n0\n', 'Attendu : 13, puis une taille de 0. Chaque élément doit être ajouté une seule fois.'),
          cas('pile pleine 1 à 6', [1, 2, 3, 4, 5, 6], '21\n0\n', 'Attendu : 21, puis une taille de 0 : la pile doit être entièrement vidée.')
        ],
        explication: 'Votre fonction donne la bonne somme sur les trois essais, laisse la pile vide, et n\'a déclenché aucune violation de précondition sur ces essais, y compris pour la pile vide.',
        acquis: ['Garder chaque appel par le test de sa précondition', 'Traiter le cas vide avec l\'élément neutre']
      });
    },

    client: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Labo.mount($('#labo'), {
        titre: 'Deux piles et des transferts',
        intro: 'Empilez sur a, puis déplacez des éléments de a vers b et retour : chaque déplacement prend un sommet et le pose sur l\'autre pile.',
        notion: N, simulateur: sim,
        source: 'code/04-labo.c',
        avant: ENTETE + 'int main(void)\n{\n    Pile a;\n    Pile b;\n    pile_initialiser(&a);\n    pile_initialiser(&b);\n',
        apres: FIN,
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 1, min: -99, max: 99 }],
        operations: [
          { titre: 'Empiler sur a', icone: 'plus', code: 'pile_empiler(&a, {v});' },
          { titre: 'Déplacer de a vers b', icone: 'next', code: 'if (!pile_est_vide(&a) && !pile_est_pleine(&b)) { pile_empiler(&b, pile_depiler(&a)); }' },
          { titre: 'Déplacer de b vers a', icone: 'back', code: 'if (!pile_est_vide(&b) && !pile_est_pleine(&a)) { pile_empiler(&a, pile_depiler(&b)); }' }
        ],
        pret: 'Les piles a et b sont vides. Empilez 1, 2, 3 sur a, puis déplacez tout vers b.',
        etat: function (e) { return lignesEtat(e, ['a', 'b']); }
      });
      var cas = function (nom, valeurs, v, sortie, aide) {
        return {
          nom: nom,
          suite: '\n' + AFFICHER_ET_VIDER + '\n' + mainDeTest(valeurs, '    printf("%d\\n", pile_compter(&p, ' + v + '));\n    printf("%d\\n", pile_taille(&p));\n    afficher_et_vider(&p);\n'),
          sortie: sortie, aide: aide
        };
      };
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          cas('pile vide', [], 5, '0\n0\n', 'Sur une pile vide, le résultat est 0 et la pile reste vide.'),
          cas('5, 2, 5, 9 : compter 5', [5, 2, 5, 9], 5, '2\n4\n9\n5\n2\n5\n', 'Attendu : 2, puis la taille 4, puis 9, 5, 2, 5 (du sommet au fond). Si la taille vaut 0, la pile n\'a pas été reconstituée ; si l\'ordre est inversé, il manque un renversement.'),
          cas('pile pleine, valeur absente', [1, 2, 3, 4, 5, 6], 7, '0\n6\n6\n5\n4\n3\n2\n1\n', 'Attendu : 0, puis la taille 6 et la pile intacte, du sommet 6 au fond 1.')
        ],
        explication: 'Sur les trois essais, votre fonction compte juste et rend la pile identique, y compris pleine : la postcondition est respectée sur ces cas.',
        acquis: ['Utiliser une pile auxiliaire pour lire sans détruire', 'Respecter une postcondition « pile inchangée »']
      });
    },

    opaque: function () {
      Socle.Defi.mount($('#defi'), {
        notion: N,
        reponse: '3',
        retours: {
          '1': 'Il y en a davantage. Pour chaque ligne, demandez-vous si le compilateur a besoin de la taille ou des champs de struct Compteur.',
          '2': 'Presque. sizeof(Compteur) exige lui aussi de connaître la taille de la structure, qui est inconnue dans main.c.',
          '4': 'Trop. Copier un pointeur (ligne 4) ne demande pas de connaître la structure désignée : la taille d\'un pointeur est connue.',
          '5': 'Trop. Les lignes 2, 4 et 6 ne manipulent que des pointeurs et des fonctions déclarées dans compteur.h.',
          '6': 'Un type opaque reste utilisable par pointeur : compteur_creer et compteur_valeur sont déclarées dans compteur.h.'
        },
        explication: 'Les lignes 1, 3 et 5 demandent la taille ou les champs de struct Compteur, inconnus dans main.c. Les lignes 2, 4 et 6 n\'utilisent que des pointeurs et l\'interface.',
        acquis: ['Savoir ce qu\'on peut faire d\'un type incomplet', 'Distinguer manipuler un pointeur et accéder à l\'objet']
      });
    },

    implementations: function () {
      var aides = 'void essayer(Pile *p, int v)\n{\n    if (pile_ramener(p, v)) {\n        printf("1\\n");\n    } else {\n        printf("0\\n");\n    }\n    printf("%d\\n", pile_taille(p));\n    afficher_et_vider(p);\n}\n';
      var cas = function (nom, valeurs, v, sortie, aide) {
        return {
          nom: nom,
          suite: '\n' + AFFICHER_ET_VIDER + '\n' + aides + '\n' + mainDeTest(valeurs, '    essayer(&p, ' + v + ');\n'),
          sortie: sortie, aide: aide
        };
      };
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          cas('pile vide', [], 4, '0\n0\n', 'Sur une pile vide : résultat 0, taille 0, et aucun pile_depiler.'),
          cas('1, 2, 3 : v = 9 absent', [1, 2, 3], 9, '0\n3\n3\n2\n1\n', 'Valeur absente : résultat 0 et pile inchangée (3, 2, 1 du sommet au fond). Si l\'ordre est inversé, les éléments mis de côté n\'ont pas été remis correctement.'),
          cas('1, 2, 3, 4 : v = 2', [1, 2, 3, 4], 2, '1\n4\n2\n4\n3\n1\n', 'Attendu : 1, taille 4, puis 2, 4, 3, 1 du sommet au fond : 2 est au sommet, les autres gardent leur ordre.'),
          cas('5, 6 : v = 6 déjà au sommet', [5, 6], 6, '1\n2\n6\n5\n', 'Attendu : 1, taille 2, puis 6, 5 : la pile ne doit pas changer.'),
          cas('pile pleine 1 à 6 : v = 1 au fond', [1, 2, 3, 4, 5, 6], 1, '1\n6\n1\n6\n5\n4\n3\n2\n', 'Attendu : 1, taille 6, puis 1, 6, 5, 4, 3, 2. Sur une pile pleine, l\'élément à ramener doit être retiré avant d\'être reposé, sinon l\'empilement est refusé.'),
          cas('7, 3, 7, 1 : v = 7 deux fois', [7, 3, 7, 1], 7, '1\n4\n7\n1\n3\n7\n', 'Attendu : 1, taille 4, puis 7, 1, 3, 7 : c\'est l\'occurrence la plus proche du sommet qui monte, celle du fond reste en place.')
        ],
        explication: 'Sur les six essais, dont la pile vide, la pile pleine, une valeur absente et une valeur en double, votre fonction donne le résultat attendu, garde l\'ordre des autres éléments et ne viole aucune précondition.',
        acquis: ['Écrire une fonction client complète à partir d\'un contrat', 'Combiner pile auxiliaire, préconditions et cas limites', 'Raisonner sur la place disponible dans une pile bornée']
      });
    }
  };

  var page = $('[data-chapitre]');
  var f = page && chapitres[page.getAttribute('data-chapitre')];
  if (f) { f(); }
})();
