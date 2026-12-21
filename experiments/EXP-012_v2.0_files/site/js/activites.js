/* Laboratoires, simulateurs, exercices et défis de chaque chapitre. */
(function () {
  'use strict';
  var N = window.Notion, V = window.NotionVues, $ = function (s) { return document.querySelector(s); };
  var NTableau = Object.assign({}, N, { vue: V.tableau });
  var NChainee = Object.assign({}, N, { instructions: ['si', 'boucles', 'fonctions', 'memoire'], vue: V.chainee });

  function variable(e, nom) { return e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0]; }
  function contenu(x) {
    var t = [];
    for (var i = 0; i < x.taille; i++) t.push(x.donnees[(x.tete + i) % 8]);
    return t.length ? t.join(' ') : '(vide)';
  }
  function enTete(code) { return '#include <stdio.h>\n#include "file.h"\n\n' + code; }
  function principal(corps) { return '\nint main(void)\n{\n' + corps + '    return 0;\n}\n'; }

  var chapitres = {
    /* ---------- Chapitre 1 ---------- */
    intuition: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Labo.mount($('#labo'), {
        titre: 'Une file de 8 places au plus',
        intro: 'Chaque bouton ajoute une instruction au programme, rejouée par la simulation. Observez par quel bout entrent et sortent les valeurs.',
        notion: N, simulateur: sim, source: 'code/01-labo.c',
        avant: '#include <stdio.h>\n#include "file.h"\n\nint main(void)\n{\n    File f;\n    initialiser(&f);\n    enfiler(&f, 3);\n    enfiler(&f, 8);\n',
        apres: '    return 0;\n}\n',
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 5, min: -99, max: 99 }],
        operations: [
          { titre: 'Enfiler', icone: 'plus', code: 'enfiler(&f, {v});' },
          { titre: 'Défiler', icone: 'trash', code: 'defiler(&f);' },
          { titre: 'Lire le premier', icone: 'eye', code: 'printf("%d\\n", premier(&f));' },
          { titre: 'Est vide ?', icone: 'check', code: 'printf("%d\\n", est_vide(&f));' }
        ],
        pret: 'La file contient 3 puis 8. Enfilez quelques valeurs, puis défilez-les : elles sortent dans l’ordre d’arrivée.',
        etat: function (e) {
          var x = variable(e, 'f').champs;
          return [['Contenu (tête à gauche)', contenu(x)], ['taille', String(x.taille)]];
        }
      });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        reponse: '1',
        retours: {
          '7': 'C’est la réponse d’une <strong>pile</strong> : vous avez retiré à chaque fois le dernier arrivé. Dans une file, <code>defiler</code> retire le plus ancien.',
          '4': '4 est le premier enfilé, mais il est sorti au premier <code>defiler</code>.',
          '9': '9 est en <strong>queue</strong> : c’est le dernier arrivé, il sortira en dernier. <code>premier</code> lit la tête.',
          '7 1 9': 'Il fallait une seule valeur : celle que renvoie <code>premier</code>.'
        },
        programme: $('#defi pre[data-source]').textContent,
        explication: 'Le contenu évolue ainsi : 4 ; 4 7 ; 4 7 1 ; 7 1 ; 7 1 9 ; 1 9. La tête est 1.',
        acquis: ['Suivre l’évolution d’une file opération par opération', 'Distinguer la tête (sortie) de la queue (entrée)']
      });
    },

    /* ---------- Chapitre 2 ---------- */
    circulaire: function () {
      Socle.Labo.mount($('#labo'), {
        titre: 'Le tableau circulaire de 8 cases',
        intro: 'La vue montre les 8 cases de donnees. Les cases encadrées appartiennent à la file ; les valeurs grisées sont d’anciennes valeurs qui ne comptent plus.',
        notion: NTableau, source: 'code/02-labo.c',
        avant: '#include <stdio.h>\n#include "file.h"\n\nint main(void)\n{\n    File f;\n    initialiser(&f);\n    enfiler(&f, 5);\n    enfiler(&f, 8);\n    enfiler(&f, 2);\n',
        apres: '    return 0;\n}\n',
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 7, min: -99, max: 99 }],
        operations: [
          { titre: 'Enfiler', icone: 'plus', code: 'enfiler(&f, {v});' },
          { titre: 'Défiler', icone: 'trash', code: 'defiler(&f);' }
        ],
        pret: 'La file contient 5, 8, 2 dans les cases 0 à 2. Défilez puis enfilez plusieurs fois : la file finit par repasser par la case 0.',
        etat: function (e) {
          var x = variable(e, 'f').champs;
          return [['tete', String(x.tete)], ['taille', String(x.taille)], ['Première case libre', x.taille === 8 ? 'aucune (pleine)' : String((x.tete + x.taille) % 8)]];
        }
      });
      Socle.Defi.mount($('#exo-libre'), {
        notion: N, reponse: '2',
        retours: {
          '10': 'Vous avez oublié le modulo : l’indice 10 n’existe pas dans un tableau de 8 cases. Il faut faire le tour : 10 % 8.',
          '1': '1 est la case du <strong>dernier</strong> élément, (6 + 4 - 1) % 8. La case libre est juste après.',
          '6': '6 est la tête, la case du premier élément.'
        },
        explication: '(tete + taille) % CAPACITE = (6 + 4) % 8 = 2.'
      });
      Socle.Defi.mount($('#defi'), {
        notion: NTableau,
        avant: '#include <stdio.h>\n#include "file.h"\n\nint main(void)\n{\n    File f;\n    initialiser(&f);\n    enfiler(&f, 1);\n    enfiler(&f, 2);\n    enfiler(&f, 3);\n    enfiler(&f, 4);\n    enfiler(&f, 5);\n    enfiler(&f, 6);\n',
        apres: '    printf("%d %d\\n", f.tete, f.taille);\n    return 0;\n}\n',
        appels: [{ code: 'enfiler(&f, {v});' }, { code: 'defiler(&f);' }],
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 7, min: -99, max: 99 }],
        max: 14,
        cible: ['tete vaut 6', 'taille vaut 3 : la file occupe les cases 6, 7 et 0'],
        verifier: function (e) {
          var x = variable(e, 'f').champs, r = [];
          if (x.tete !== 6) r.push('<code>tete</code> vaut ' + x.tete + ' et non 6. Chaque <code>defiler</code> avance la tête d’une case ; <code>enfiler</code> ne la déplace jamais.');
          if (x.taille !== 3) r.push('<code>taille</code> vaut ' + x.taille + ' et non 3. Comptez : chaque <code>enfiler</code> réussi ajoute 1, chaque <code>defiler</code> réussi retire 1.');
          return r;
        },
        explication: 'La tête est en 6 et la file contient 3 éléments : le troisième est rangé dans la case (6 + 2) % 8 = 0. La file fait le tour du tableau.',
        acquis: ['Prévoir où <code>enfiler</code> range une valeur', 'Faire faire le tour du tableau à une file']
      });
    },

    /* ---------- Chapitre 3 ---------- */
    operations: function () {
      Socle.Simulateur.mount($('#code'), { notion: NTableau });
      function cas(nom, corps, sortie, aide) {
        return { nom: nom, suite: principal('    File f;\n    initialiser(&f);\n' + corps + '    printf("%d\\n", indice_dernier(&f));\n'), sortie: sortie + '\n', aide: aide };
      }
      Socle.Defi.mount($('#defi'), {
        notion: NTableau,
        cas: [
          cas('un seul élément', '    enfiler(&f, 4);\n', '0', 'Avec un seul élément, le dernier est aussi le premier : il est dans la case tete, ici 0.'),
          cas('trois éléments', '    enfiler(&f, 3);\n    enfiler(&f, 5);\n    enfiler(&f, 9);\n', '2', 'Le dernier n’est pas à la tête : il est taille - 1 cases plus loin.'),
          cas('la file fait le tour', '    for (int i = 1; i <= 8; i++) {\n        enfiler(&f, i);\n    }\n    for (int i = 0; i < 6; i++) {\n        defiler(&f);\n    }\n    enfiler(&f, 9);\n    enfiler(&f, 10);\n', '1',
            'Ici tete = 6 et taille = 4 : tete + taille - 1 vaut 9, un indice hors du tableau. Il faut le ramener entre 0 et 7 avec % CAPACITE.')
        ],
        explication: 'Le dernier élément est taille - 1 cases après la tête, en faisant le tour : (tete + taille - 1) % CAPACITE. Votre fonction donne le bon indice sur les trois cas, dont celui où la file fait le tour.',
        acquis: ['Calculer un indice dans un tableau circulaire', 'Tester le cas où la file fait le tour']
      });
    },

    /* ---------- Chapitre 4 ---------- */
    abstrait: function () {
      Socle.Defi.mount($('#defi'), {
        notion: N,
        cas: [
          { nom: '3 5 9', suite: principal('    File f;\n    int s;\n    int n;\n    int p;\n    initialiser(&f);\n    enfiler(&f, 3);\n    enfiler(&f, 5);\n    enfiler(&f, 9);\n    s = somme(&f);\n    n = longueur(&f);\n    p = premier(&f);\n    printf("%d %d %d\\n", s, n, p);\n'),
            sortie: '17 3 3\n', aide: 'On affiche la somme, puis la longueur et le premier <strong>après</strong> l’appel : la file doit être intacte (3 éléments, 3 en tête).' },
          { nom: 'file vide', suite: principal('    File f;\n    int s;\n    int n;\n    initialiser(&f);\n    s = somme(&f);\n    n = longueur(&f);\n    printf("%d %d\\n", s, n);\n'),
            sortie: '0 0\n', aide: 'Une file vide a une somme nulle, et votre fonction ne doit appeler ni <code>premier</code> ni <code>defiler</code> sur elle.' },
          { nom: 'la file fait le tour', suite: principal('    File f;\n    int s;\n    int n;\n    int p;\n    initialiser(&f);\n    for (int i = 1; i <= 8; i++) {\n        enfiler(&f, i);\n    }\n    for (int i = 0; i < 6; i++) {\n        defiler(&f);\n    }\n    enfiler(&f, 9);\n    s = somme(&f);\n    n = longueur(&f);\n    p = premier(&f);\n    printf("%d %d %d\\n", s, n, p);\n'),
            sortie: '24 3 7\n', aide: 'La file contient 7 8 9 ; après l’appel, 7 doit être revenu en tête.' }
        ],
        explication: 'Chaque élément passe de la tête à la queue exactement une fois : après longueur(f) tours, la file a retrouvé son ordre. Votre fonction donne la bonne somme et laisse la file intacte sur les trois cas.',
        acquis: ['Parcourir une file sans la détruire, par rotation', 'Utiliser une file seulement à travers ses opérations']
      });
    },

    /* ---------- Chapitre 5 ---------- */
    chainee: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: NChainee });
      Socle.Labo.mount($('#labo'), {
        titre: 'Une file chaînée',
        intro: 'Chaque maillon est alloué sur le tas par fc_enfiler et libéré par fc_defiler. Le programme se termine par fc_vider, qui libère ce qui reste.',
        notion: NChainee, simulateur: sim, source: 'code/05-labo.c',
        avant: '#include <stdio.h>\n#include "file.h"\n\nint main(void)\n{\n    FileChainee f;\n    fc_initialiser(&f);\n    fc_enfiler(&f, 4);\n',
        apres: '    fc_vider(&f);\n    return 0;\n}\n',
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 4, min: -99, max: 99 }],
        operations: [
          { titre: 'Enfiler', icone: 'plus', code: 'fc_enfiler(&f, {v});' },
          { titre: 'Défiler', icone: 'trash', code: 'fc_defiler(&f);' },
          { titre: 'Lire le premier', icone: 'eye', code: 'printf("%d\\n", fc_premier(&f));' }
        ],
        pret: 'La file contient un seul maillon, 4 : tete et queue le désignent tous les deux. Défilez-le, puis enfilez une autre valeur.',
        etat: function (e) {
          var x = variable(e, 'f').champs;
          return [['taille', String(x.taille)], ['tete', x.tete === null ? 'NULL' : 'un maillon'], ['queue', x.queue === null ? 'NULL' : 'un maillon']];
        }
      });
      /* À la fin de chaque cas, la file a été vidée par fc_vider : tout maillon encore alloué a fui. */
      function sansFuite(e) {
        var restes = e.tas.filter(function (o) { return o.type === 'Maillon' && !o.libere; });
        return restes.length ? ['À la fin du cas, ' + restes.length + ' maillon' + (restes.length > 1 ? 's sont' : ' est') + ' encore alloué' + (restes.length > 1 ? 's' : '') +
          ' (valeur ' + restes.map(function (o) { return o.champs.valeur; }).join(', ') + ') alors que la file a été vidée : le maillon retiré n’a pas été libéré. Il manque un <code>free</code>.'] : [];
      }
      Socle.Defi.mount($('#defi'), {
        notion: NChainee,
        cas: [
          { nom: 'deux éléments', suite: principal('    FileChainee f;\n    bool r;\n    int p;\n    fc_initialiser(&f);\n    fc_enfiler(&f, 1);\n    fc_enfiler(&f, 2);\n    r = retirer_en_tete(&f);\n    p = fc_premier(&f);\n    printf("%d %d %d\\n", r, p, f.taille);\n    fc_vider(&f);\n'),
            sortie: '1 2 1\n', verifier: sansFuite, aide: 'Après le retrait, 2 doit être en tête et taille doit valoir 1.' },
          { nom: 'la file devient vide, puis on réenfile', suite: principal('    FileChainee f;\n    bool r;\n    int p;\n    fc_initialiser(&f);\n    fc_enfiler(&f, 5);\n    r = retirer_en_tete(&f);\n    fc_enfiler(&f, 6);\n    p = fc_premier(&f);\n    printf("%d %d %d\\n", r, p, f.taille);\n    fc_vider(&f);\n'),
            sortie: '1 6 1\n', verifier: sansFuite, aide: 'Quand le dernier maillon part, <code>queue</code> le désigne encore. <code>fc_enfiler</code> écrirait alors dans un maillon libéré : il faut remettre <code>queue</code> à <code>NULL</code>.' },
          { nom: 'file vide', suite: principal('    FileChainee f;\n    bool r;\n    fc_initialiser(&f);\n    r = retirer_en_tete(&f);\n    printf("%d %d\\n", r, f.taille);\n'),
            sortie: '0 0\n', aide: 'Sur une file vide, <code>f->tete</code> vaut <code>NULL</code> : on ne doit pas le déréférencer. Renvoyez <code>false</code>.' }
        ],
        explication: 'Votre fonction traite la file vide, la file qui devient vide (queue remis à NULL) et le cas général, et aucun maillon ne reste alloué à la fin des cas. La simulation ne vérifie pas que vous libérez le maillon au bon moment : relisez ce point dans la correction.',
        acquis: ['Retirer un maillon en tête et le libérer', 'Maintenir l’invariant tete == NULL si et seulement si queue == NULL']
      });
    },

    /* ---------- Chapitre 6 ---------- */
    final: function () {
      var depart = '#include <stdio.h>\n#include "file.h"\n\n';
      function cas(n, k, r) {
        return { nom: 'n = ' + n + ', k = ' + k, suite: principal('    printf("%d\\n", survivant(' + n + ', ' + k + '));\n'), sortie: r + '\n' };
      }
      var c = [cas(5, 2, 3), cas(7, 3, 4), cas(1, 4, 1), cas(8, 1, 8)];
      c[0].aide = 'Cercle 1 2 3 4 5, k = 2 : on élimine 2, 4, 1, 5 ; il reste 3.';
      c[2].aide = 'Une seule personne : elle survit sans qu’on élimine personne. La boucle ne doit pas tourner.';
      c[3].aide = 'k = 1 : aucune rotation, on élimine dans l’ordre 1, 2, ..., 7 ; il reste 8.';
      Socle.Defi.mount($('#defi'), {
        notion: N,
        cas: c,
        fonction: 'survivant',
        exigences: ['appelle:enfiler', 'appelle:defiler'],
        contreExemples: [
          { raison: 'utilise la formule de récurrence de Josèphe au lieu de simuler le cercle avec une file',
            code: depart + 'int survivant(int n, int k)\n{\n    int r = 0;\n    for (int i = 2; i <= n; i++) {\n        r = (r + k) % i;\n    }\n    return r + 1;\n}\n' }
        ],
        explication: 'Le cercle est simulé par une file : faire passer k - 1 personnes de la tête à la queue, puis défiler la k-ième. Votre fonction donne le bon survivant sur les quatre cas, dont n = 1 et k = 1.',
        acquis: ['Modéliser un cercle par une file qui tourne', 'Combiner les opérations dans un algorithme complet']
      });
    }
  };

  var f = chapitres[$('[data-chapitre]').getAttribute('data-chapitre')];
  if (f) f();
})();
