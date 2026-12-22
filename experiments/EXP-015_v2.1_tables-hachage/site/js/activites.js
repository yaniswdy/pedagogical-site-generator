/* Montage des activités, chapitre par chapitre. Énoncés, indices et corrections sont dans les pages. */
(function () {
  'use strict';
  var N = window.Notion, NL = window.NotionListe;
  var $ = function (s) { return document.querySelector(s); };

  function variable(e, nom) {
    if (!e) return null;
    return e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0] || null;
  }
  function compte(t, etat) { return t.champs.etats.filter(function (x) { return x === etat; }).length; }
  function principal(corps) { return 'int main(void)\n{\n' + corps + '    return 0;\n}\n'; }

  var ENTETE = '#include <stdbool.h>\n#include <stdio.h>\n#include "hachage.h"\n\nint main(void)\n{\n    Table t;\n    initialiser(&t);\n';

  function etatTable(e) {
    var t = variable(e, 't');
    if (!t || t.champs.nb === undefined) return [['nb', '?']];
    return [['nb (clés présentes)', String(t.champs.nb)],
            ['Cases VIDE', String(compte(t, N.constantes.VIDE))],
            ['Pierres tombales', String(compte(t, N.constantes.SUPPRIME))]];
  }

  var chapitres = {

    /* ---------- Chapitre 1 ---------- */
    idee: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      var DEPART = '#include <stdio.h>\n\n';
      function cas(nom, cle, taille, sortie, aide) {
        return { nom: nom, suite: principal('    printf("%d\\n", indice(' + cle + ', ' + taille + '));\n'), sortie: sortie, aide: aide };
      }
      Socle.Defi.mount($('#defi'), {
        notion: N,
        fonction: 'indice',
        cas: [
          cas('clé positive', 23, 7, '2', 'Ce cas vérifie une clé positive ordinaire : 23 = 3 × 7 + 2.'),
          cas('clé négative', -3, 7, '4', 'Ce cas vérifie une clé négative : en C, -3 % 7 vaut -3, qui n’est pas un indice valide. Le résultat attendu est 4, car -3 = -1 × 7 + 4.'),
          cas('multiple positif', 14, 7, '0', 'Ce cas vérifie une clé multiple de la taille : le reste est nul et doit le rester.'),
          cas('multiple négatif', -14, 7, '0', 'Ce cas vérifie une clé négative multiple de la taille : -14 % 7 vaut 0, qui est déjà un indice valide. Ajouter la taille donnerait 7, hors du tableau.')
        ],
        contreExemples: [
          { raison: 'reste brut : négatif pour une clé négative', code: DEPART + 'int indice(int cle, int taille)\n{\n    return cle % taille;\n}\n' },
          { raison: 'valeur absolue de la clé : -3 donne 3 au lieu de 4', code: DEPART + 'int indice(int cle, int taille)\n{\n    if (cle < 0) {\n        cle = -cle;\n    }\n    return cle % taille;\n}\n' },
          { raison: 'valeur absolue du reste', code: DEPART + 'int indice(int cle, int taille)\n{\n    int r = cle % taille;\n    if (r < 0) {\n        r = -r;\n    }\n    return r;\n}\n' },
          { raison: 'test r <= 0 : un reste nul devient taille', code: DEPART + 'int indice(int cle, int taille)\n{\n    int r = cle % taille;\n    if (r <= 0) {\n        r = r + taille;\n    }\n    return r;\n}\n' },
          { raison: 'ajoute la taille dès que la clé est négative, même si le reste est nul', code: DEPART + 'int indice(int cle, int taille)\n{\n    int r = cle % taille;\n    if (cle < 0) {\n        r = r + taille;\n    }\n    return r;\n}\n' }
        ],
        explication: 'Votre fonction renvoie un indice entre 0 et taille - 1 sur les quatre cas testés, y compris pour une clé négative et pour un multiple négatif de la taille.',
        acquis: ['Calculer l’indice d’une clé avec le reste de la division', 'Corriger le reste négatif que donne % en C']
      });
    },

    /* ---------- Chapitre 2 ---------- */
    fonctions: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#exo-ac'), {
        reponse: '4',
        retours: {
          '9': '9 est la valeur de la somme des codes (97 + 99 = 196, et 196 mod 11 = 9), pas celle du polynôme. Avec le polynôme, le premier caractère est multiplié par 31.',
          '378': 'C’est la valeur avant la dernière réduction : il reste à prendre 378 modulo 11.',
          '0': 'Vérifiez la première étape : h = 97 mod 11 = 9, puis h = (9 × 31 + 99) mod 11.'
        },
        explication: 'h = 97 mod 11 = 9, puis (9 × 31 + 99) mod 11 = 378 mod 11 = 4.'
      });
      Socle.Defi.mount($('#defi'), {
        reponse: '5',
        retours: {
          '2': 'C’est le résultat avec 10 alvéoles : toutes les clés finissent par 2 ou par 7, et seul le dernier chiffre compte modulo 10. Refaites le calcul modulo 11.',
          '3': 'Vérifiez chaque reste modulo 11 : 12 → 1, 22 → 0, 32 → 10, 47 → 3, 57 → 2.',
          '4': 'Une alvéole a été comptée deux fois ou oubliée : listez les cinq restes modulo 11 et comptez les valeurs différentes.'
        },
        explication: 'Modulo 11, les cinq clés tombent dans les alvéoles 1, 0, 10, 3 et 2 : aucune collision. Modulo 10, elles n’en occupaient que 2.',
        acquis: ['Calculer des indices de hachage à la main', 'Expliquer pourquoi la taille de la table influe sur les collisions']
      });
    },

    /* ---------- Chapitre 3 ---------- */
    chainage: function () {
      var DEPART = '#include <stdio.h>\n#include <stdlib.h>\n#include "hachage.h"\n\n';
      var LISTE = '    Maillon *a = malloc(sizeof(Maillon));\n    Maillon *b = malloc(sizeof(Maillon));\n    Maillon *c = malloc(sizeof(Maillon));\n' +
        '    a->cle = 3;\n    a->valeur = 30;\n    a->suivant = b;\n    b->cle = 10;\n    b->valeur = 100;\n    b->suivant = c;\n' +
        '    c->cle = 17;\n    c->valeur = 170;\n    c->suivant = NULL;\n';
      var LIBERE = '    free(c);\n    free(b);\n    free(a);\n';
      function cas(nom, appel, sortie, aide) {
        return { nom: nom, suite: principal(LISTE + '    printf("%d\\n", ' + appel + ');\n' + LIBERE), sortie: sortie, aide: aide };
      }
      Socle.Defi.mount($('#defi'), {
        notion: NL,
        variables: true,
        fonction: 'valeur_dans_liste',
        cas: [
          cas('clé en tête', 'valeur_dans_liste(a, 3)', '30', 'La liste est 3 → 10 → 17. Ce cas cherche la clé du premier maillon : la valeur attendue est 30, et non la clé.'),
          cas('clé du dernier maillon', 'valeur_dans_liste(a, 17)', '170', 'La liste est 3 → 10 → 17. Ce cas cherche la clé du dernier maillon, dont le champ suivant vaut NULL : la boucle doit encore l’examiner.'),
          cas('clé absente', 'valeur_dans_liste(a, 24)', '-1', 'La liste est 3 → 10 → 17. Ce cas cherche une clé absente : il faut parcourir toute la liste, puis renvoyer ABSENT.'),
          { nom: 'liste vide', suite: principal('    printf("%d\\n", valeur_dans_liste(NULL, 3));\n'), sortie: '-1',
            aide: 'Ce cas passe NULL, c’est-à-dire une alvéole vide : la fonction ne doit lire aucun champ et renvoyer ABSENT.' }
        ],
        contreExemples: [
          { raison: 'ne regarde que la tête de liste', code: DEPART + 'int valeur_dans_liste(Maillon *tete, int cle)\n{\n    if (tete != NULL) {\n        if (tete->cle == cle) {\n            return tete->valeur;\n        }\n    }\n    return ABSENT;\n}\n' },
          { raison: 's’arrête avant le dernier maillon', code: DEPART + 'int valeur_dans_liste(Maillon *tete, int cle)\n{\n    Maillon *m = tete;\n    while (m != NULL && m->suivant != NULL) {\n        if (m->cle == cle) {\n            return m->valeur;\n        }\n        m = m->suivant;\n    }\n    return ABSENT;\n}\n' },
          { raison: 'renvoie la clé au lieu de la valeur', code: DEPART + 'int valeur_dans_liste(Maillon *tete, int cle)\n{\n    Maillon *m = tete;\n    while (m != NULL) {\n        if (m->cle == cle) {\n            return m->cle;\n        }\n        m = m->suivant;\n    }\n    return ABSENT;\n}\n' },
          { raison: 'renvoie 0 pour une clé absente', code: DEPART + 'int valeur_dans_liste(Maillon *tete, int cle)\n{\n    Maillon *m = tete;\n    while (m != NULL) {\n        if (m->cle == cle) {\n            return m->valeur;\n        }\n        m = m->suivant;\n    }\n    return 0;\n}\n' }
        ],
        explication: 'Votre parcours trouve une clé en tête et en fin de liste, et renvoie ABSENT pour une clé absente comme pour une alvéole vide (NULL).',
        acquis: ['Parcourir la liste d’une alvéole', 'Traiter l’alvéole vide et le dernier maillon']
      });
    },

    /* ---------- Chapitre 4 ---------- */
    sondage: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Labo.mount($('#labo'), {
        titre: 'Sondage linéaire dans une table de 7 cases',
        intro: 'Choisissez une clé et une valeur, puis insérez ou cherchez. L’explication détaille les cases examinées.',
        notion: N, simulateur: sim,
        source: 'code/04-labo.c',
        avant: ENTETE,
        apres: '    return 0;\n}\n',
        champs: [{ nom: 'c', titre: 'Clé', valeur: 10, min: -99, max: 99 }, { nom: 'v', titre: 'Valeur', valeur: 1, min: 0, max: 999 }],
        operations: [
          { titre: 'Insérer', icone: 'plus', code: 'inserer(&t, {c}, {v});' },
          { titre: 'Chercher', icone: 'eye', code: 'printf("%d\\n", chercher(&t, {c}));' },
          { titre: 'Compter les sondages', icone: 'map', code: 'printf("%d\\n", sondages(&t, {c}));' }
        ],
        pret: 'La table est vide : ses 7 cases sont VIDE et nb vaut 0.',
        etat: etatTable
      });
      Socle.Defi.mount($('#exo-case24'), {
        notion: N,
        reponse: '6',
        retours: {
          '3': '3 est la case de départ, hacher(24). Elle est déjà occupée par 10 : le sondage continue.',
          '4': 'La case 4 est occupée par 17 : le sondage continue.',
          '5': 'La case 5 est occupée par 4 (rangée là parce que sa propre case, 4, était prise) : le sondage continue.',
          '0': 'Le retour à 0 n’arrive qu’après la case 6. Or la case 6 est libre.'
        },
        programme: ENTETE + '    inserer(&t, 10, 100);\n    inserer(&t, 17, 170);\n    inserer(&t, 4, 40);\n    inserer(&t, 24, 240);   /* hacher(24) = 3 ; 3, 4 et 5 occupées : case 6 */\n    printf("%d\\n", sondages(&t, 24));\n    return 0;\n}\n',
        explication: 'hacher(24) = 3 ; les cases 3, 4 et 5 sont occupées, 24 va en case 6 après 4 cases examinées.'
      });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        avant: ENTETE,
        appels: [{ titre: 'Insérer', code: 'inserer(&t, {c}, 0);' }],
        champs: [{ nom: 'c', titre: 'Clé', valeur: 15, min: -99, max: 99 }],
        max: 4,
        cible: ['la clé 15 est rangée dans la case 3'],
        verifier: function (e) {
          var t = variable(e, 't');
          if (!t || t.champs.nb === undefined) return ['La table n’est pas initialisée.'];
          var x = t.champs, ou = -1;
          for (var i = 0; i < 7; i++) if (x.etats[i] === N.constantes.OCCUPE && x.cles[i] === 15) ou = i;
          if (ou === -1) return ['La clé 15 n’est pas dans la table. Ajoutez-la avec <code>inserer(&amp;t, 15, 0);</code>, mais pas en premier : réfléchissez à ce qui doit être placé avant.'];
          if (ou === 3) return [];
          if (ou === 1) return ['15 est en case 1 : c’est sa case de départ, <code>hacher(15)</code> = 1, et elle était libre. Pour que 15 soit poussée jusqu’en 3, les cases 1 et 2 doivent être occupées <strong>avant</strong> son insertion.'];
          if (ou === 2) return ['15 est en case 2 : la case 1 était occupée, mais pas la case 2. Il faut occuper aussi la case 2 avant d’insérer 15.'];
          return ['15 est en case ' + ou + ' : les cases 1 à ' + (ou - 1) + ' étaient toutes occupées. Il faut que la case 3 soit la première case libre à partir de 1 : n’occupez que les cases 1 et 2.'];
        },
        explication: 'hacher(15) = 1. Les cases 1 et 2 étant déjà occupées, le sondage linéaire a poussé 15 jusqu’à la case 3, la première case libre.',
        acquis: ['Prévoir la case où le sondage linéaire range une clé', 'Expliquer comment une grappe de cases occupées allonge les sondages']
      });
    },

    /* ---------- Chapitre 5 ---------- */
    suppression: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Labo.mount($('#labo'), {
        titre: 'Supprimer sans casser les recherches',
        intro: 'La table contient déjà 10 (case 3), 17 (case 4) et 4 (case 5). Supprimez, puis cherchez : observez les pierres tombales.',
        notion: N, simulateur: sim,
        source: 'code/05-labo.c',
        avant: ENTETE + '    inserer(&t, 10, 100);\n    inserer(&t, 17, 170);\n    inserer(&t, 4, 40);\n',
        apres: '    return 0;\n}\n',
        champs: [{ nom: 'c', titre: 'Clé', valeur: 17, min: -99, max: 99 }, { nom: 'v', titre: 'Valeur', valeur: 1, min: 0, max: 999 }],
        operations: [
          { titre: 'Supprimer', icone: 'trash', code: 'supprimer(&t, {c});' },
          { titre: 'Insérer', icone: 'plus', code: 'inserer(&t, {c}, {v});' },
          { titre: 'Chercher', icone: 'eye', code: 'printf("%d\\n", chercher(&t, {c}));' },
          { titre: 'Compter les sondages', icone: 'map', code: 'printf("%d\\n", sondages(&t, {c}));' }
        ],
        pret: 'La table contient 10 en case 3, 17 en case 4 et 4 en case 5 ; nb vaut 3.',
        etat: etatTable
      });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        reponse: '3',
        retours: {
          '1': 'hacher(17) = 3, et la case 3 contient 3, pas 17 : la recherche ne peut pas s’arrêter là.',
          '2': 'La pierre tombale de la case 4 est bien examinée : il faut lire son état pour savoir qu’elle n’est pas VIDE et que la recherche doit continuer. Elle compte donc comme une case examinée.',
          '7': 'La recherche ne fait pas le tour complet : elle trouve 17 avant.',
          '-1': 'C’est ce qui se passerait si supprimer remettait la case 4 à VIDE : la recherche s’arrêterait là et conclurait à tort à l’absence. Avec une pierre tombale, 17 est trouvée. La question porte sur le nombre de cases examinées.'
        },
        programme: '#include <stdbool.h>\n#include <stdio.h>\n#include "hachage.h"\n\nint main(void)\n{\n    Table t;\n    initialiser(&t);\n    inserer(&t, 3, 30);     /* case 3 */\n    inserer(&t, 10, 100);   /* case 4 */\n    inserer(&t, 17, 170);   /* case 5 */\n    supprimer(&t, 10);      /* case 4 : SUPPRIME */\n    printf("%d\\n", chercher(&t, 17));\n    printf("%d\\n", sondages(&t, 17));   /* cases 3, 4 (pierre tombale) et 5 */\n    return 0;\n}\n',
        explication: 'La recherche de 17 part de la case 3 (occupée par 3), franchit la pierre tombale de la case 4 et trouve 17 en case 5 : 3 cases examinées.',
        acquis: ['Supprimer en adressage ouvert avec une pierre tombale', 'Compter les cases examinées par une recherche']
      });
    },

    /* ---------- Chapitre 6 ---------- */
    bilan: function () {
      var DEPART = '#include <stdbool.h>\n#include <stdio.h>\n#include "hachage.h"\n\n';
      function cas(nom, corps, sortie, aide) {
        return { nom: nom, suite: principal('    Table t;\n    initialiser(&t);\n' + corps), sortie: sortie, aide: aide };
      }
      function compterAvec(corps) { return DEPART + 'void compter(Table *t, int cle)\n{\n' + corps + '}\n'; }
      Socle.Defi.mount($('#defi'), {
        notion: N,
        fonction: 'compter',
        cas: [
          cas('première occurrence', '    compter(&t, 5);\n    printf("%d\\n", chercher(&t, 5));\n', '1',
            'Ce cas compte une seule fois la clé 5 : son compteur doit valoir 1.'),
          cas('répétitions', '    compter(&t, 5);\n    compter(&t, 5);\n    compter(&t, 5);\n    printf("%d\\n", chercher(&t, 5));\n', '3',
            'Ce cas compte trois fois la clé 5 : chaque appel doit ajouter 1 au compteur existant.'),
          cas('collision', '    compter(&t, 3);\n    compter(&t, 10);\n    compter(&t, 3);\n    printf("%d %d\\n", chercher(&t, 3), chercher(&t, 10));\n', '2 1',
            'Ce cas compte 3, 10, 3 : 3 et 10 ont la même case de départ mais sont deux clés différentes, avec chacune son compteur.'),
          cas('clé jamais vue', '    compter(&t, 5);\n    printf("%d %d\\n", chercher(&t, 5), chercher(&t, 12));\n', '1 -1',
            'Ce cas compte la clé 5 puis cherche 12, qui n’a jamais été comptée (et qui commence pourtant son sondage en case 5).'),
          cas('table pleine', '    for (int k = 0; k < 7; k++) {\n        compter(&t, k);\n    }\n    compter(&t, 7);\n    compter(&t, 0);\n    printf("%d %d\\n", chercher(&t, 7), chercher(&t, 0));\n', '-1 2',
            'Ce cas remplit les 7 cases avec 0 à 6, puis compte 7 (aucune place : ignorée) et 0 (déjà présente : son compteur passe à 2).')
        ],
        contreExemples: [
          { raison: 'insère toujours 1 : ne compte pas les répétitions', code: compterAvec('    inserer(t, cle, 1);\n') },
          { raison: 'ajoute 1 à ABSENT pour la première occurrence (donne 0)', code: compterAvec('    inserer(t, cle, chercher(t, cle) + 1);\n') },
          { raison: 'compare à 0 au lieu de ABSENT', code: compterAvec('    int n = chercher(t, cle);\n    if (n == 0) {\n        inserer(t, cle, 1);\n    } else {\n        inserer(t, cle, n + 1);\n    }\n') },
          { raison: 'compte par case de départ au lieu de compter par clé', code: compterAvec('    int h = hacher(cle);\n    int n = chercher(t, h);\n    if (n == ABSENT) {\n        inserer(t, h, 1);\n    } else {\n        inserer(t, h, n + 1);\n    }\n') }
        ],
        explication: 'Votre fonction compte correctement une première occurrence, des répétitions, deux clés en collision, une clé jamais vue, et se comporte bien quand la table est pleine.',
        acquis: ['Utiliser une table de hachage comme dictionnaire de compteurs', 'Distinguer clé et indice de hachage', 'Gérer le cas d’une table pleine']
      });
    }
  };

  var f = chapitres[$('[data-chapitre]').getAttribute('data-chapitre')];
  if (f) f();
})();
