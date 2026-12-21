/* Montage des activités de chaque chapitre. Les énoncés, indices et corrections sont dans les pages HTML. */
(function () {
  'use strict';
  var N = window.Notion, $ = function (s) { return document.querySelector(s); };

  /* main de vérification qui affiche une seule expression entière */
  function essai(expression) {
    return '\nint main(void)\n{\n    printf("%d\\n", ' + expression + ');\n    return 0;\n}\n';
  }
  function code(section) { return $(section + ' pre[data-fichier]').textContent; }

  /* outils du défi final, identiques à ceux de code/06-supprimer-test.c */
  var OUTILS_LISTE =
    '\nvoid test_suite(Maillon *l)\n{\n    if (l == NULL)\n        return;\n    printf(" %d", l->valeur);\n    test_suite(l->suivant);\n}\n' +
    '\nvoid test_afficher(Maillon *l)\n{\n    printf("liste :");\n    test_suite(l);\n    printf("\\n");\n}\n' +
    '\nvoid test_vider(Maillon *l)\n{\n    if (l == NULL)\n        return;\n    test_vider(l->suivant);\n    free(l);\n}\n';
  function essaiListe(valeurs, x) {
    /* valeurs dans l'ordre de la liste : on les ajoute en tête de la dernière à la première */
    var lignes = valeurs.slice().reverse().map(function (v) { return '    l = ajouter_tete(l, ' + v + ');\n'; }).join('');
    return OUTILS_LISTE + '\nint main(void)\n{\n    Maillon *l = NULL;\n' + lignes +
      '    l = supprimer(l, ' + x + ');\n    test_afficher(l);\n    test_vider(l);\n    return 0;\n}\n';
  }
  function sansFuite(e) {
    var n = e.tas.filter(function (o) { return !o.libere; }).length;
    return n ? ['À la fin du programme, ' + n + ' maillon' + (n > 1 ? 's restent alloués' : ' reste alloué') +
      '. Les outils de test libèrent la liste renvoyée : un maillon retiré de la liste sans <code>free</code> est donc une fuite de mémoire.'] : [];
  }

  var chapitres = {
    principe: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        cas: [
          { nom: 'somme(10)', suite: essai('somme(10)'), sortie: '55', aide: 'Vérifiez que l\u2019appel récursif ajoute bien <code>n</code> au résultat de <code>somme(n - 1)</code>.' },
          { nom: 'somme(0)', suite: essai('somme(0)'), sortie: '0', aide: 'Cas limite : la somme des entiers de 1 à 0 est vide, elle vaut 0. Votre cas de base le traite-t-il ?' },
          { nom: 'somme(1)', suite: essai('somme(1)'), sortie: '1' },
          { nom: 'somme(50)', suite: essai('somme(50)'), sortie: '1275' }
        ],
        explication: 'Le cas de base <code>n == 0</code> arrête les appels ; chaque appel ajoute <code>n</code> à la somme du problème plus petit <code>n - 1</code>.',
        acquis: ['identifier un cas de base', 'écrire un appel récursif sur un problème plus petit', 'remplacer une boucle simple par une récursion']
      });
    },

    pile: function () {
      var avant = '#include <stdio.h>\n\nint factorielle(int n)\n{\n    if (n == 0)\n        return 1;\n    return n * factorielle(n - 1);\n}\n\n' +
        'int fibonacci(int n)\n{\n    if (n < 2)\n        return n;\n    return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nint main(void)\n{\n';
      Socle.Labo.mount($('#labo'), {
        titre: 'Observer la pile d\u2019appels',
        intro: 'Chaque bouton ajoute un appel à main. Avancez étape par étape : un cadre s\u2019empile à chaque appel et se retire quand il renvoie sa valeur.',
        notion: N,
        source: 'code/02-labo.c',
        avant: avant,
        champs: [
          { nom: 'n', titre: 'n pour factorielle', valeur: 4, min: 0, max: 12 },
          { nom: 'm', titre: 'm pour fibonacci', valeur: 4, min: 0, max: 8 }
        ],
        operations: [
          { titre: 'Factorielle', icone: 'play', code: 'printf("%d\\n", factorielle({n}));', pas: true },
          { titre: 'Fibonacci', icone: 'step', code: 'printf("%d\\n", fibonacci({m}));', pas: true }
        ],
        pret: 'Choisissez n, puis lancez factorielle et avancez pas à pas en regardant la pile.'
      });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        reponse: '3210123',
        retours: {
          '3210': 'Vous n\u2019avez suivi que la descente. Après le retour de <code>mystere(n - 1)</code>, chaque appel reprend là où il s\u2019était arrêté et exécute encore son second <code>printf</code>.',
          '321': 'Le cas de base affiche aussi quelque chose : <code>printf("0")</code>. Et il reste la remontée.',
          '0123': 'Ceci n\u2019est que la remontée. Le premier <code>printf("%d", n)</code> a lieu avant l\u2019appel récursif : il s\u2019exécute à la descente.',
          '3210321': 'À la remontée, les cadres se retirent du plus récent au plus ancien : <code>mystere(1)</code> termine en premier, puis <code>mystere(2)</code>, puis <code>mystere(3)</code>.',
          '32100123': 'Le cas de base affiche 0 une seule fois, puis fait <code>return</code> : il n\u2019exécute pas le second <code>printf</code>.'
        },
        programme: code('#defi .lx-correction'),
        explication: 'Descente : 3, 2, 1, puis le cas de base affiche 0. Remontée : chaque cadre reprend après son appel et affiche à nouveau son <code>n</code>, du plus récent au plus ancien : 1, 2, 3.',
        acquis: ['suivre la pile d\u2019appels', 'distinguer ce qui s\u2019exécute à la descente et à la remontée']
      });
    },

    terminaison: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        cas: [
          { nom: 'pgcd(48, 18)', suite: essai('pgcd(48, 18)'), sortie: '6', aide: 'Suivez à la main : (48, 18), (18, 12), (12, 6), (6, 0). Le second argument de l\u2019appel récursif est-il bien <code>a % b</code> ?' },
          { nom: 'pgcd(7, 0)', suite: essai('pgcd(7, 0)'), sortie: '7', aide: 'Cas de base : tout entier divise 0, donc pgcd(a, 0) = a.' },
          { nom: 'pgcd(0, 5)', suite: essai('pgcd(0, 5)'), sortie: '5', aide: 'Avec a = 0 : 0 % 5 vaut 0, donc pgcd(0, 5) doit appeler pgcd(5, 0).' },
          { nom: 'pgcd(17, 5)', suite: essai('pgcd(17, 5)'), sortie: '1' }
        ],
        explication: 'Le second argument décroît strictement (a % b &lt; b) et reste positif ou nul : il atteint 0 en un nombre fini d\u2019appels. Et pgcd(a, b) = pgcd(b, a % b) garantit le résultat.',
        acquis: ['traduire une relation mathématique en fonction récursive', 'justifier la terminaison par une mesure qui décroît']
      });
    },

    multiple: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        reponse: '15',
        retours: {
          '5': '5 est la valeur de F(5), pas le nombre d\u2019appels. Comptez les nœuds de l\u2019arbre des appels.',
          '6': 'fibonacci(5) n\u2019appelle pas fibonacci une fois par valeur de 0 à 5 : certains appels sont recalculés plusieurs fois.',
          '8': '8 = F(6) : c\u2019est le nombre de feuilles de l\u2019arbre (les appels sur 0 ou 1). Il faut ajouter les nœuds internes.',
          '9': '9 est le nombre d\u2019appels pour fibonacci(4). Ajoutez ceux de fibonacci(3) et l\u2019appel fibonacci(5) lui-même.',
          '14': 'Presque : n\u2019oubliez pas de compter l\u2019appel initial fibonacci(5).',
          '32': 'L\u2019arbre n\u2019est pas complet : une branche (n - 2) est plus courte que l\u2019autre. Il y a moins de 2^5 appels.'
        },
        programme: code('#defi .lx-correction'),
        explication: 'A(n) = 1 + A(n - 1) + A(n - 2), avec A(0) = A(1) = 1 : A(2) = 3, A(3) = 5, A(4) = 9, A(5) = 15.',
        acquis: ['dessiner un arbre d\u2019appels', 'poser et résoudre une récurrence de coût']
      });
    },

    terminale: function () {
      Socle.Simulateur.mount($('#code'), { notion: window.NotionBoucles });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        cas: [
          { nom: 'inverser(1234, 0)', suite: essai('inverser(1234, 0)'), sortie: '4321', aide: 'À chaque appel, le dernier chiffre <code>n % 10</code> passe à la fin de <code>acc</code> : <code>acc * 10 + n % 10</code>.' },
          { nom: 'inverser(7, 0)', suite: essai('inverser(7, 0)'), sortie: '7' },
          { nom: 'inverser(0, 0)', suite: essai('inverser(0, 0)'), sortie: '0', aide: 'Cas limite : quand n vaut 0, il n\u2019y a plus de chiffre à traiter, et le résultat est entièrement dans <code>acc</code>.' },
          { nom: 'inverser(1200, 0)', suite: essai('inverser(1200, 0)'), sortie: '21', aide: 'Les zéros de fin de 1200 deviennent des zéros de tête, qui ne s\u2019écrivent pas : 0021 vaut 21.' }
        ],
        explication: 'Le résultat partiel voyage dans <code>acc</code> ; l\u2019appel récursif est la dernière opération, donc la fonction est récursive terminale.',
        acquis: ['utiliser un accumulateur', 'écrire une fonction récursive terminale']
      });
    },

    listes: function () {
      Socle.Simulateur.mount($('#code'), { notion: window.NotionListe });
      Socle.Defi.mount($('#defi'), {
        notion: window.NotionListe,
        cas: [
          { nom: '2 4 1 4, supprimer 4', suite: essaiListe([2, 4, 1, 4], 4), sortie: 'liste : 2 1', verifier: sansFuite,
            aide: 'Toutes les occurrences doivent disparaître, y compris la première et la dernière. Chaque maillon retiré doit être libéré.' },
          { nom: '3 7 9, supprimer 8', suite: essaiListe([3, 7, 9], 8), sortie: 'liste : 3 7 9', verifier: sansFuite,
            aide: 'Valeur absente : la liste doit rester intacte.' },
          { nom: 'liste vide', suite: essaiListe([], 1), sortie: 'liste :', verifier: sansFuite,
            aide: 'Cas de base : supprimer dans la liste vide renvoie <code>NULL</code>, sans rien lire.' },
          { nom: '6 6 6, supprimer 6', suite: essaiListe([6, 6, 6], 6), sortie: 'liste :', verifier: sansFuite,
            aide: 'Tous les maillons disparaissent : la fonction doit alors renvoyer <code>NULL</code>, et libérer les trois maillons.' }
        ],
        explication: 'La fonction nettoie d\u2019abord le reste de la liste, puis décide du maillon courant : elle le libère et renvoie le reste, ou le raccroche au reste nettoyé et le renvoie.',
        acquis: ['raisonner sur une structure récursive', 'renvoyer la nouvelle tête d\u2019une liste', 'libérer la mémoire sans la relire']
      });
    }
  };

  var f = chapitres[$('[data-chapitre]').getAttribute('data-chapitre')];
  if (f) f();
})();
