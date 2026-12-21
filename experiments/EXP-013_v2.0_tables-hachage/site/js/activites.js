/* Montage des activités de chaque chapitre. Les énoncés, indices et corrections sont dans les pages. */
(function () {
  'use strict';
  var N = window.Notion, $ = function (s) { return document.querySelector(s); };
  var ENTETE = '#include <stdbool.h>\n#include <stdio.h>\n#include "hachage.h"\n';

  /* Champs de la variable Table nommée nom dans main. */
  function tableDe(e, nom) {
    if (!e) return null;
    var v = e.appels[0].variables.filter(function (x) { return x.nom === (nom || 't'); })[0];
    return v && v.champs ? v.champs : null;
  }
  function nomCase(c) { return c === -1 ? 'VIDE' : c === -2 ? 'SUPPRIME' : c === undefined ? 'indéterminée' : String(c); }
  function etatTable(e) {
    var x = tableDe(e);
    if (!x) return [['taille', '?']];
    return [['taille', x.taille === undefined ? '?' : String(x.taille)],
      ['cases', x.cles.map(function (c) { return nomCase(c); }).join(' | ')]];
  }
  function monterSimulateur() {
    return Socle.Simulateur.mount($('#code'), { notion: N });
  }

  var chapitres = {
    principe: function () {
      Socle.Defi.mount($('#exo-case'), {
        notion: N, reponse: '3',
        retours: { '6': '6 est le quotient de 45 par 7. L’indice est le <strong>reste</strong> : 45 = 6 × 7 + 3.',
          '45': '45 n’est pas un indice : la table n’a que 7 cases, numérotées de 0 à 6.',
          '4': 'Vérifiez la division : 6 × 7 = 42, et 45 − 42 = 3.' },
        explication: '45 = 6 × 7 + 3, donc <code>hacher(45)</code> vaut 3.'
      });
      monterSimulateur();
      Socle.Defi.mount($('#defi'), {
        notion: N, reponse: '107',
        retours: { '101': '<code>hacher(101)</code> = 101 % 7 = 3, alors que <code>hacher(100)</code> = 2. Deux clés voisines ne sont pas dans la même case.',
          '114': '114 entre bien en collision avec 100 (reste 2), mais il existe un entier plus petit qui convient.',
          '2': 'C’est l’indice de 100, pas une clé plus grande que 100.',
          '100': 'La question demande un entier <strong>strictement</strong> supérieur à 100.' },
        explication: '<code>hacher(100)</code> = 2. Les clés de même indice diffèrent d’un multiple de 7 : la plus petite au-dessus de 100 est 107.',
        acquis: ['Calculer l’indice d’une clé par la méthode de division', 'Reconnaître deux clés en collision']
      });
    },

    fonctions: function () {
      monterSimulateur();
      var suite = function (lignes) {
        return '\nint main(void)\n{\n' + lignes.map(function (l) { return '    printf("%d\\n", ' + l + ');\n'; }).join('') + '    return 0;\n}\n';
      };
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          { nom: 'Clés positives ou nulles', suite: suite(['indice(10, 7)', 'indice(0, 7)', 'indice(6, 7)']), sortie: '3\n0\n6',
            aide: 'Pour une clé positive ou nulle, le reste <code>cle % m</code> convient déjà.' },
          { nom: 'Clés négatives', suite: suite(['indice(-3, 7)', 'indice(-10, 7)', 'indice(-7, 7)']), sortie: '4\n4\n0',
            aide: 'En C, <code>-3 % 7</code> vaut −3 : le reste a le signe de la clé. Un indice négatif ferait lire hors du tableau. Ajoutez <code>m</code> quand le reste est négatif. Attention à −7 : le reste vaut déjà 0.' },
          { nom: 'Autre capacité', suite: suite(['indice(-1, 10)', 'indice(25, 10)']), sortie: '9\n5',
            aide: 'La fonction doit utiliser son paramètre <code>m</code>, pas la valeur 7 écrite en dur.' }
        ],
        explication: 'Votre <code>indice</code> donne un résultat entre 0 et m − 1 sur ces cas, y compris pour des clés négatives et une autre capacité.',
        acquis: ['Savoir que le reste de % a le signe du dividende en C', 'Ramener un reste dans 0..m − 1']
      });
    },

    chainage: function () {
      Socle.Defi.mount($('#exo-tete'), {
        notion: N, reponse: '17',
        retours: { '12': '12 a été insérée la première dans la case 2. Avec l’insertion <strong>en tête</strong>, chaque nouvelle clé passe devant les précédentes.',
          '7': '7 a été insérée en tête, mais une autre clé de la case 2 est arrivée après elle.' },
        explication: 'Les clés de la case 2 sont, dans l’ordre d’arrivée, 12, 7 et 17. L’insertion en tête place la dernière arrivée, 17, en premier.'
      });
      Socle.Defi.mount($('#defi'), {
        notion: N, reponse: '4',
        retours: { '6': 'Seules les clés de la case <code>hacher_chainee(24)</code> = 4 sont comparées, pas celles des autres listes.',
          '1': 'La première comparaison échoue (19 ≠ 24). Pour conclure qu’une clé est absente, il faut parcourir <strong>toute</strong> la liste.',
          '0': 'La liste de la case 4 n’est pas vide : 4, 9, 14 et 19 y ont été rangées.',
          '5': 'Comptez les maillons de la liste de la case 4 : 19, 14, 9, 4. L’arrivée sur NULL n’est pas une comparaison de clés.' },
        explication: 'La liste de la case 4 contient 19, 14, 9 et 4 : une recherche infructueuse compare 24 à chacun de ces 4 maillons, puis s’arrête sur NULL.',
        acquis: ['Construire une table à chaînage à la main', 'Compter le coût d’une recherche infructueuse']
      });
    },

    sondage: function () {
      Socle.Defi.mount($('#exo-13'), {
        notion: N, reponse: '0',
        retours: { '6': 'La case 6 est déjà occupée par la clé 6. Le sondage continue à la case suivante.',
          '7': 'Il n’y a pas de case 7 : les indices vont de 0 à 6. Après la case 6, on revient à la case 0 grâce au <code>% CAPACITE</code>.',
          '1': 'La case 0 est libre au moment où 13 est insérée : le sondage s’y arrête.' },
        explication: '<code>hacher(13)</code> = 6, la case 6 est occupée par 6, et (6 + 1) % 7 = 0 : la case 0 est libre.'
      });
      var sim = monterSimulateur();
      Socle.Labo.mount($('#labo'), {
        titre: 'Sondage linéaire dans une table de 7 cases',
        intro: 'Insérez et cherchez des clés. Chaque explication donne les cases examinées par le sondage.',
        notion: N, simulateur: sim, source: 'code/04-labo.c',
        avant: ENTETE + '\nint main(void)\n{\n    Table t;\n    initialiser(&t);\n',
        apres: '    return 0;\n}\n',
        champs: [{ nom: 'v', titre: 'Clé', valeur: 10, min: 0, max: 99 }],
        operations: [
          { titre: 'Insérer', icone: 'plus', code: 'inserer(&t, {v});' },
          { titre: 'Chercher', icone: 'eye', code: 'printf("%d\\n", chercher(&t, {v}));' }
        ],
        pret: 'La table est initialisée : 7 cases VIDE. Essayez 10, 17 et 24, qui ont toutes l’indice 3.',
        etat: etatTable
      });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        avant: ENTETE + '\nint main(void)\n{\n    Table t;\n    initialiser(&t);\n',
        apres: '    return 0;\n}\n',
        appels: [{ code: 'inserer(&t, {v});' }],
        champs: [{ nom: 'v', titre: 'Clé', valeur: 3, min: 0, max: 99 }],
        max: 3,
        cible: ['la case 5 contient la clé 3', 'au plus 3 insertions'],
        verifier: function (e) {
          var x = tableDe(e);
          if (!x || x.taille === undefined) return ['La table n’est pas initialisée.'];
          if (x.cles[5] === 3) return [];
          var ou = x.cles.indexOf(3);
          if (ou === -1) return ['La clé 3 n’est pas dans la table : elle doit être insérée, en dernier.'];
          if (ou === 3) return ['La clé 3 est en case 3 : <code>hacher(3)</code> = 3 et la case 3 était libre. Il faut d’abord occuper les cases 3 et 4.'];
          if (ou === 4) return ['La clé 3 est en case 4 : seule la case 3 était occupée quand vous l’avez insérée. Occupez aussi la case 4 avec une clé d’indice 4, ou d’indice 3.'];
          return ['La clé 3 est en case ' + ou + ' : la case 5 était déjà prise (par ' + nomCase(x.cles[5]) + '). Le sondage doit s’arrêter exactement en case 5 : elle doit rester libre.'];
        },
        explication: 'Les cases 3 et 4 étaient occupées et la case 5 libre : le sondage de la clé 3 part de la case 3 et s’arrête en case 5.',
        acquis: ['Prévoir la case choisie par le sondage linéaire', 'Provoquer volontairement des collisions']
      });
    },

    suppression: function () {
      Socle.Defi.mount($('#exo-naif'), {
        notion: N, reponse: '0',
        retours: { '1': 'La clé 24 est bien dans la table, en case 5. Mais la recherche part de la case 3, passe en case 4… qui est VIDE. Que fait <code>chercher</code> devant une case VIDE ?' },
        explication: 'La recherche examine la case 3 (10), puis la case 4, devenue VIDE : elle s’arrête et répond 0, alors que 24 est en case 5. La table est cassée.'
      });
      var sim = monterSimulateur();
      Socle.Labo.mount($('#labo'), {
        titre: 'Supprimer avec le marqueur SUPPRIME',
        intro: 'La table contient déjà 10, 17 et 24 (indice 3 toutes les trois). Supprimez, cherchez, réinsérez.',
        notion: N, simulateur: sim, source: 'code/05-labo.c',
        avant: ENTETE + '\nint main(void)\n{\n    Table t;\n    initialiser(&t);\n    inserer(&t, 10);\n    inserer(&t, 17);\n    inserer(&t, 24);\n',
        apres: '    return 0;\n}\n',
        champs: [{ nom: 'v', titre: 'Clé', valeur: 17, min: 0, max: 99 }],
        operations: [
          { titre: 'Supprimer', icone: 'trash', code: 'supprimer(&t, {v});' },
          { titre: 'Chercher', icone: 'eye', code: 'printf("%d\\n", chercher(&t, {v}));' },
          { titre: 'Insérer', icone: 'plus', code: 'inserer(&t, {v});' }
        ],
        pret: 'Cases 3, 4 et 5 : 10, 17 et 24. Supprimez 17, puis cherchez 24, puis insérez 31.',
        etat: etatTable
      });
      var suite = function (prep, appels) {
        return '\nint main(void)\n{\n    Table t;\n    initialiser(&t);\n' + prep.map(function (l) { return '    ' + l + '\n'; }).join('') +
          appels.map(function (a) { return '    printf("%d\\n", est_present(&t, ' + a + '));\n'; }).join('') + '    return 0;\n}\n';
      };
      var trois = ['inserer(&t, 10);', 'inserer(&t, 17);', 'inserer(&t, 24);'];
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          { nom: 'Clé dans sa case', suite: suite(['inserer(&t, 10);'], ['10', '3']), sortie: '1\n0',
            aide: 'Une clé rangée dans sa case <code>hacher(cle)</code> doit être trouvée, une clé absente non.' },
          { nom: 'Après des collisions', suite: suite(trois, ['24', '31']), sortie: '1\n0',
            aide: '24 a l’indice 3 mais elle est en case 5 : il faut avancer de case en case tant qu’on ne trouve ni la clé ni VIDE.' },
          { nom: 'Derrière une case SUPPRIME', suite: suite(trois.concat(['supprimer(&t, 17);']), ['24', '17']), sortie: '1\n0',
            aide: 'La case 4 vaut SUPPRIME. Une recherche ne doit s’arrêter que sur VIDE : SUPPRIME se franchit.' },
          { nom: 'Retour au début du tableau', suite: suite(['inserer(&t, 6);', 'inserer(&t, 13);'], ['13', '20']), sortie: '1\n0',
            aide: '13 a l’indice 6 mais elle est en case 0. L’indice de la case suivante se calcule avec <code>% CAPACITE</code>.' },
          { nom: 'Table pleine', suite: '\nint main(void)\n{\n    Table t;\n    initialiser(&t);\n    for (int c = 0; c < CAPACITE; c++) {\n        inserer(&t, c);\n    }\n    printf("%d\\n", est_present(&t, 7));\n    printf("%d\\n", est_present(&t, 6));\n    return 0;\n}\n', sortie: '0\n1',
            aide: 'Aucune case n’est VIDE : la boucle doit s’arrêter après CAPACITE cases examinées, sinon elle ne termine pas.' }
        ],
        fonction: 'est_present', exigences: ['n-appelle-pas:chercher'],
        contreExemples: [{ raison: 'utilise chercher au lieu de parcourir la table', code: ENTETE + '\nbool est_present(Table *t, int cle)\n{\n    return chercher(t, cle);\n}\n' }],
        explication: 'Votre <code>est_present</code> parcourt les cases depuis <code>hacher(cle)</code>, revient au début du tableau, franchit SUPPRIME, s’arrête sur VIDE et termine sur une table pleine, sur ces cinq cas, sans appeler <code>chercher</code>.',
        acquis: ['Écrire la recherche par sondage linéaire', 'Traiter SUPPRIME, le retour au début et la table pleine']
      });
    },

    bilan: function () {
      Socle.Defi.mount($('#exo-redim'), {
        notion: N, reponse: '23',
        retours: { '11': 'Après insertion, la charge serait 9/11 ≈ 0,82 : 4 × 9 = 36 dépasse 3 × 11 = 33. La table s’agrandit avant de ranger la clé.',
          '22': '<code>agrandir</code> passe de c à 2c + 1 cases, pas à 2c.',
          '12': 'La nouvelle capacité est 2c + 1 avec c = 11.' },
        explication: '4 × (8 + 1) = 36 &gt; 3 × 11 = 33 : <code>inserer_dyn</code> appelle <code>agrandir</code>, qui passe à 2 × 11 + 1 = 23 cases.'
      });
      var suite = function (prep, appels) {
        return '\nint main(void)\n{\n    Table t;\n    initialiser(&t);\n' + prep.map(function (l) { return '    ' + l + '\n'; }).join('') +
          appels.map(function (a) { return '    printf("%d\\n", nombre_sondages(&t, ' + a + '));\n'; }).join('') + '    return 0;\n}\n';
      };
      var trois = ['inserer(&t, 10);', 'inserer(&t, 17);', 'inserer(&t, 24);'];
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          { nom: 'Table vide', suite: suite([], ['5']), sortie: '1',
            aide: 'La case 5 est VIDE : la recherche l’examine, puis s’arrête. Cela fait une case.' },
          { nom: 'Collisions', suite: suite(trois, ['10', '24', '31']), sortie: '1\n3\n4',
            aide: 'Pour 31 (indice 3), les cases 3, 4 et 5 sont occupées et la case 6 est VIDE : 4 cases examinées. La case qui arrête la recherche compte.' },
          { nom: 'Retour au début', suite: suite(['inserer(&t, 6);', 'inserer(&t, 13);'], ['13', '20']), sortie: '2\n3',
            aide: 'Après la case 6 vient la case 0 : utilisez <code>% CAPACITE</code>.' },
          { nom: 'Case SUPPRIME', suite: suite(trois.concat(['supprimer(&t, 17);']), ['24', '17']), sortie: '3\n4',
            aide: 'SUPPRIME n’arrête pas la recherche : la case compte, et on continue.' },
          { nom: 'Table pleine', suite: '\nint main(void)\n{\n    Table t;\n    initialiser(&t);\n    for (int c = 0; c < CAPACITE; c++) {\n        inserer(&t, c);\n    }\n    printf("%d\\n", nombre_sondages(&t, 7));\n    printf("%d\\n", nombre_sondages(&t, 3));\n    return 0;\n}\n', sortie: '7\n1',
            aide: 'Sans case VIDE, la recherche d’une clé absente examine les 7 cases, puis s’arrête.' }
        ],
        explication: 'Votre <code>nombre_sondages</code> compte les cases examinées par <code>chercher</code> sur ces cinq cas : clé trouvée, clé absente, retour au début, case SUPPRIME et table pleine.',
        acquis: ['Mesurer le coût réel d’une recherche', 'Relier collisions, suppressions et coût', 'Maîtriser le sondage linéaire de bout en bout']
      });
    }
  };
  var f = chapitres[$('[data-chapitre]').getAttribute('data-chapitre')]; if (f) f();
})();
