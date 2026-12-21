/* Montage des laboratoires, simulateurs, exercices et défis, un chapitre à la fois.
   Les énoncés, indices et corrections sont dans les pages HTML ; tout est jugé par le moteur de simulation du socle. */
(function () {
  'use strict';
  var S = window.Socle, N = window.Notion, Parties = window.NotionParties;
  var $ = function (s) { return document.querySelector(s); };
  var esc = S.Pages.esc;

  /* ---------- notions dérivées : seulement ce dont chaque activité a besoin ---------- */
  function notionTableau(instructions, vue) {
    return Object.assign({}, N, { instructions: instructions, types: { Pile: N.types.Pile }, operations: Parties.tableau, vue: vue || Parties.vuePile });
  }
  function vueChainee(hote) { return S.Vues.liens(hote, { type: 'Cellule', valeur: 'valeur', liens: ['suivant'], titre: 'Pile chaînée' }); }
  function notionChainee(instructions) {
    return Object.assign({}, N, { instructions: instructions, constantes: {}, types: { Cellule: N.types.Cellule }, operations: Parties.chainee, vue: vueChainee });
  }
  function vuePileEtAppels(hote) {
    var a = Parties.vuePile(hote), b = S.Vues.appels(hote, { titre: 'Pile d’appels' });
    return { afficher: function (e) { a.afficher(e); b.afficher(e); }, reussir: function () { a.reussir(); } };
  }

  /* ---------- lecture de l'état simulé ---------- */
  function variable(e, nom) { return e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0]; }
  function contenu(e, nom) { var c = variable(e, nom).champs; return c.donnees.slice(0, c.taille); }
  function texte(l) { return l.length ? l.join(', ') : 'vide'; }
  function memes(a, b) { return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
  function cellulesVivantes(e) { return e.tas.filter(function (o) { return o.type === 'Cellule' && !o.libere; }).length; }
  function source(sel) { return $(sel).textContent; }

  /* programme « en-tête + main » utilisé par les suites des défis */
  function suite(corps) { return '\nint main(void)\n{\n' + corps.map(function (l) { return '    ' + l + '\n'; }).join('') + '    return 0;\n}\n'; }
  function remplir(valeurs) { return ['Pile p;', 'initialiser(&p);'].concat(valeurs.map(function (v) { return 'empiler(&p, ' + v + ');'; })); }
  /* la pile p doit contenir exactement attendu (du fond vers le sommet) */
  function pileIntacte(attendu, quoi) {
    return function (e) {
      var l = contenu(e, 'p');
      return memes(l, attendu) ? [] : ['La pile, du fond vers le sommet, devrait être ' + esc(texte(attendu)) + ' ; elle est ' + esc(texte(l)) + '. ' + quoi];
    };
  }

  var chapitres = {
    /* ================= 1. Le principe LIFO ================= */
    lifo: function () {
      var NP = notionTableau([]);
      S.Labo.mount($('#labo'), {
        titre: 'Manipuler une pile', notion: NP, source: 'code/01-labo.c',
        intro: 'Chaque bouton ajoute une instruction C au programme ; la simulation la rejoue et montre la pile (fond en bas, sommet en haut).',
        avant: '#include <stdio.h>\n#include "pile.h"\n\nint main(void)\n{\n    Pile p;\n    initialiser(&p);\n    empiler(&p, 3);\n',
        champs: [{ nom: 'v', titre: 'Valeur à empiler', valeur: 5, min: -99, max: 99 }],
        operations: [
          { titre: 'Empiler', icone: 'up', code: 'empiler(&p, {v});' },
          { titre: 'Dépiler', icone: 'down', code: 'printf("%d\\n", depiler(&p));' },
          { titre: 'Lire le sommet', icone: 'eye', code: 'printf("%d\\n", sommet(&p));' },
          { titre: 'Tester si vide', icone: 'check', code: 'printf("%d\\n", est_vide(&p));' }
        ],
        pret: 'La pile contient 3. Empilez quelques valeurs, puis dépilez-les : elles sortent dans l’ordre inverse. Essayez aussi de dépiler une pile vide.',
        etat: function (e) { var l = contenu(e, 'p'); return [['Éléments', String(l.length) + ' / 6'], ['Sommet', l.length ? String(l[l.length - 1]) : '—']]; }
      });

      var prog = source('#exo-trace pre');
      S.Defi.mount($('#exo-trace'), {
        notion: NP, reponse: '2', programme: prog,
        retours: {
          '9': '9 a bien été empilé, mais le second <code>depiler</code> l’a retiré : il était au sommet à ce moment-là.',
          '4': '4 est le <em>fond</em> de la pile, le premier entré. Vous raisonnez comme une file (premier entré, premier sorti). Dans une pile, <code>sommet</code> donne le dernier élément encore présent.',
          '7': '7 a été retiré par le premier <code>depiler</code>. Refaites la trace en notant l’état de la pile après chaque ligne.'
        },
        explication: 'Après les deux dépilements, la pile contient 4 puis 2 (du fond vers le sommet) : <code>sommet</code> renvoie 2.'
      });

      S.Defi.mount($('#defi'), {
        notion: NP, max: 6,
        avant: '#include <stdio.h>\n#include "pile.h"\n\nint main(void)\n{\n    Pile p;\n    initialiser(&p);\n    empiler(&p, 3);\n    empiler(&p, 8);\n',
        appels: [{ code: 'empiler(&p, {v});' }, { code: 'depiler(&p);' }],
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 5, min: -99, max: 99 }],
        cible: ['fond : 3, 5, 8 : sommet'],
        verifier: function (e, lignes) {
          var l = contenu(e, 'p'), r = [];
          if (memes(l, [3, 5, 8])) return [];
          r.push('La pile contient, du fond vers le sommet : ' + esc(texte(l)) + '. La cible est 3, 5, 8.');
          if (memes(l, [3, 8, 5])) r.push('5 est posé <em>au-dessus</em> de 8 : on ne peut ajouter qu’au sommet. Pour glisser 5 sous 8, il faut d’abord retirer 8, puis le remettre.');
          else if (l[0] !== 3) r.push('Le fond 3 a été retiré : il fallait le laisser en place. Seuls les éléments au-dessus de la position visée doivent bouger.');
          if (lignes.length > 3) r.push('On peut y arriver en trois appels.');
          return r;
        },
        explication: 'On ne peut agir qu’au sommet : pour insérer 5 sous 8, on retire 8, on pose 5, puis on repose 8.',
        acquis: ['Prédire l’effet de <code>empiler</code> et <code>depiler</code>', 'Ne modifier une pile que par son sommet']
      });
    },

    /* ================= 2. Une pile dans un tableau ================= */
    tableau: function () {
      S.Simulateur.mount($('#code'), { notion: notionTableau(['boucles']) });

      S.Defi.mount($('#exo-case'), {
        reponse: '7',
        retours: {
          '0': '<code>depiler</code> ne remet pas la case à zéro : il se contente de faire baisser <code>taille</code>. Relisez son code.',
          '9': '9 n’est empilé qu’<em>après</em> l’affichage demandé. À ce moment, la case 2 contient encore l’ancien sommet.',
          '6': '6 est dans <code>donnees[1]</code>. Les indices commencent à 0 : 5 est en case 0, 6 en case 1, 7 en case 2.'
        },
        explication: 'La case 2 contient toujours 7 : <code>depiler</code> ne l’efface pas, mais comme <code>taille</code> vaut 2, elle ne fait plus partie de la pile. Le prochain <code>empiler</code> l’écrasera.'
      });

      var NP = notionTableau(['si', 'boucles', 'fonctions']);
      function essai(n, a, b) {
        var l = [], i; for (i = 1; i <= n; i++) l.push(i);
        return suite(remplir(l).concat(['printf("%d\\n", empiler_deux(&p, ' + a + ', ' + b + '));', 'printf("%d %d\\n", p.taille, sommet(&p));']));
      }
      S.Defi.mount($('#defi'), {
        notion: NP,
        cas: [
          { nom: 'pile vide', suite: suite(['Pile p;', 'initialiser(&p);', 'printf("%d\\n", empiler_deux(&p, 1, 2));', 'printf("%d %d\\n", p.taille, sommet(&p));']), sortie: '1\n2 2' },
          { nom: 'une seule place', suite: essai(5, 6, 7), sortie: '0\n5 5',
            aide: 'Avec 5 éléments, il ne reste qu’une case : <code>a</code> tiendrait, mais pas <code>b</code>. La fonction doit le savoir <em>avant</em> d’empiler quoi que ce soit, en comparant <code>p-&gt;taille</code> à <code>CAPACITE</code>.' },
          { nom: 'deux places', suite: essai(4, 8, 9), sortie: '1\n6 9' },
          { nom: 'pile pleine', suite: essai(6, 7, 8), sortie: '0\n6 6' }
        ],
        explication: 'On vérifie la place disponible avant toute modification : ainsi, soit les deux valeurs entrent, soit la pile reste exactement comme avant.',
        acquis: ['Lire et respecter l’invariant <code>0 &lt;= taille &lt;= CAPACITE</code>', 'Écrire une opération « tout ou rien » sur une pile']
      });
    },

    /* ================= 3. Une pile chaînée ================= */
    chainee: function () {
      var NC = notionChainee([]);
      S.Labo.mount($('#labo'), {
        titre: 'Manipuler une pile chaînée', notion: NC, source: 'code/03-labo.c',
        intro: 'Chaque case est une cellule allouée sur le tas ; la flèche représente le champ <code>suivant</code>. Le nom <code>pile</code> désigne le sommet.',
        avant: '#include <stdio.h>\n#include "pile.h"\n\nint main(void)\n{\n    Cellule *pile = NULL;   /* pile vide : aucun sommet */\n    printf("vide : %d\\n", est_vide_c(pile));\n    empiler_c(&pile, 3);\n',
        champs: [{ nom: 'v', titre: 'Valeur à empiler', valeur: 5, min: -99, max: 99 }],
        operations: [
          { titre: 'Empiler', icone: 'up', code: 'empiler_c(&pile, {v});' },
          { titre: 'Dépiler', icone: 'down', code: 'printf("%d\\n", depiler_c(&pile));' },
          { titre: 'Lire le sommet', icone: 'eye', code: 'printf("%d\\n", sommet_c(pile));' },
          { titre: 'Tout libérer', icone: 'trash', code: 'vider_c(&pile);' }
        ],
        pret: 'La pile contient une cellule, de valeur 3. Empilez : chaque valeur reçoit sa propre cellule.',
        etat: function (e) { var n = cellulesVivantes(e); return [['Cellules allouées', String(n)], ['pile', variable(e, 'pile').valeur === null ? 'NULL' : 'n° ' + variable(e, 'pile').valeur.vers]]; }
      });

      S.Defi.mount($('#exo-fuite'), {
        notion: NC, reponse: '2', programme: source('#exo-fuite pre'),
        retours: {
          '0': '<code>pile = NULL</code> ne libère rien : il change seulement l’adresse rangée dans la variable. Les cellules existent toujours sur le tas.',
          '3': 'La cellule de 3 a été libérée par <code>depiler_c</code>, qui appelle <code>free</code>. Seules les cellules encore en place au moment de <code>pile = NULL</code> sont perdues.',
          '1': 'Après le dépilement, il reste deux cellules (2 au sommet, 1 dessous). Les deux deviennent inaccessibles en même temps.'
        },
        explication: 'Les cellules de 2 et de 1 sont encore allouées, mais plus aucun pointeur ne mène à elles : on ne pourra jamais les libérer. C’est une fuite de mémoire.'
      });

      S.Defi.mount($('#defi'), {
        notion: notionChainee(['memoire', 'fonctions']),
        cas: [
          { nom: 'trois éléments', suite: '\nint main(void)\n{\n    Cellule *pile = NULL;\n    empiler_c(&pile, 1);\n    empiler_c(&pile, 2);\n    empiler_c(&pile, 3);\n    pile = retirer(pile);\n    printf("%d\\n", sommet_c(pile));\n    vider_c(&pile);\n    return 0;\n}\n', sortie: '2',
            verifier: function (e) { return e.fuites ? ['À la fin du programme, ' + e.fuites + ' cellule(s) n’ont jamais été libérées. L’ancienne cellule du sommet est devenue inaccessible sans passer par <code>free</code> : c’est une fuite.'] : []; } },
          { nom: 'un seul élément', suite: '\nint main(void)\n{\n    Cellule *pile = NULL;\n    empiler_c(&pile, 7);\n    pile = retirer(pile);\n    printf("%d\\n", est_vide_c(pile));\n    return 0;\n}\n', sortie: '1',
            verifier: function (e) { return e.fuites ? ['La cellule de 7 n’a pas été libérée.'] : []; },
            aide: 'Avec un seul élément, le nouveau sommet est <code>NULL</code> : c’est la valeur du champ <code>suivant</code> de la dernière cellule.' }
        ],
        explication: 'On garde l’adresse de la cellule du dessous <em>avant</em> <code>free</code>, parce qu’après, lire <code>pile-&gt;suivant</code> serait un comportement indéfini.',
        acquis: ['Libérer une cellule sans perdre la suite de la pile', 'Éviter fuites de mémoire et accès après <code>free</code>']
      });
    },

    /* ================= 4. La pile d'appels ================= */
    appels: function () {
      var NA = Object.assign({}, N, { instructions: ['si', 'fonctions'], types: {}, constantes: {}, operations: {}, vue: function (h) { return S.Vues.appels(h, { titre: 'Pile d’appels' }); } });
      var prog = source('#code pre');
      S.Simulateur.mount($('#code'), { notion: NA });

      S.Defi.mount($('#exo-cadres'), {
        notion: NA, reponse: '4', programme: prog,
        retours: {
          '5': 'Vous comptez sans doute <code>main</code>. La question porte sur les cadres de <code>factorielle</code> seulement.',
          '3': 'L’appel <code>factorielle(1)</code> a lui aussi son cadre, même s’il renvoie tout de suite : il faut compter n = 4, 3, 2 et 1.',
          '1': 'Chaque appel récursif s’ajoute au-dessus du précédent, qui attend son résultat : les cadres s’accumulent avant de se retirer.'
        },
        explication: 'Au moment où <code>factorielle(1)</code> s’exécute, les cadres de n = 4, 3, 2 et 1 sont empilés au-dessus de celui de <code>main</code> : quatre cadres de <code>factorielle</code>.'
      });

      var NP = notionTableau(['si', 'fonctions'], vuePileEtAppels);
      var fin = ['afficher_fond_d_abord(&p);', 'printf("%d %d\\n", p.taille, sommet(&p));'];
      S.Defi.mount($('#defi'), {
        notion: NP,
        cas: [
          { nom: 'trois éléments', suite: suite(remplir([1, 2, 3]).concat(fin)), sortie: '1\n2\n3\n3 3', verifier: pileIntacte([1, 2, 3], 'Chaque élément dépilé doit être rempilé après l’affichage.'),
            aide: 'Le sommet 3 doit s’afficher en <em>dernier</em> : dépilez-le, laissez l’appel récursif afficher le reste, puis seulement affichez-le et rempilez-le.' },
          { nom: 'un élément', suite: suite(remplir([5]).concat(fin)), sortie: '5\n1 5', verifier: pileIntacte([5], '') },
          { nom: 'pile vide', suite: suite(remplir([]).concat(['afficher_fond_d_abord(&p);', 'printf("%d\\n", p.taille);'])), sortie: '0',
            aide: 'Sur une pile vide, il ne faut ni dépiler ni lire le sommet : c’est le cas d’arrêt.' }
        ],
        explication: 'Chaque appel garde dans son cadre la valeur qu’il a dépilée. Les cadres se retirent dans l’ordre inverse : le fond s’affiche en premier. La pile d’appels a servi de pile auxiliaire.',
        acquis: ['Suivre les cadres d’une fonction récursive', 'Utiliser la pile d’appels comme pile implicite']
      });
    },

    /* ================= 5. Algorithmes avec une pile ================= */
    algos: function () {
      S.Simulateur.mount($('#code'), { notion: notionTableau(['boucles']) });

      S.Defi.mount($('#exo-postfixe'), {
        reponse: '14',
        retours: {
          '-14': 'Vous avez inversé les opérandes de la soustraction : le premier dépilé est l’opérande de <em>droite</em>. Il faut calculer 17 - 3, pas 3 - 17.',
          '-12': 'Revoyez l’ordre : <code>+</code> s’applique aux deux valeurs au sommet, 1 et 2, et non à 5 et 1.',
          '12': 'Revoyez l’ordre : <code>+</code> s’applique aux deux valeurs au sommet au moment où on le lit.'
        },
        explication: '1 + 2 = 3, puis 3 × 4 = 12, puis 5 + 12 = 17, puis 17 - 3 = 14. Il reste une seule valeur : le résultat.'
      });

      var NP = notionTableau(['si', 'boucles', 'fonctions']);
      function essai(valeurs) { return suite(remplir(valeurs).concat(['int f = fond(&p);', 'printf("%d %d %d\\n", f, p.taille, sommet(&p));'])); }
      S.Defi.mount($('#defi'), {
        notion: NP,
        cas: [
          { nom: 'trois éléments', suite: essai([4, 8, 15]), sortie: '4 3 15', verifier: pileIntacte([4, 8, 15], 'Après avoir renversé la pile dans une pile auxiliaire, il faut tout remettre en place.'),
            aide: 'Le fond n’est accessible qu’une fois tout le reste retiré. Rangez les éléments retirés dans une seconde pile <code>Pile aux;</code>, puis remettez-les.' },
          { nom: 'un élément', suite: essai([7]), sortie: '7 1 7', verifier: pileIntacte([7], '') },
          { nom: 'pile pleine', suite: essai([1, 2, 3, 4, 5, 6]), sortie: '1 6 6', verifier: pileIntacte([1, 2, 3, 4, 5, 6], '') }
        ],
        explication: 'Deux transvasements renversent deux fois la pile : elle retrouve son ordre d’origine. Le coût est proportionnel au nombre d’éléments.',
        acquis: ['Utiliser une pile auxiliaire', 'Restaurer une pile après l’avoir parcourue']
      });
    },

    /* ================= 6. Défi final ================= */
    final: function () {
      var NP = notionTableau(['si', 'boucles', 'fonctions']);
      function essai(valeurs) { return suite(remplir(valeurs).concat(['trier(&p);', 'while (!est_vide(&p)) {', '    printf("%d\\n", depiler(&p));', '}'])); }
      S.Defi.mount($('#defi'), {
        notion: NP, reglages: { etapes: 4000 },
        cas: [
          { nom: 'désordre', suite: essai([5, 1, 4, 2, 3]), sortie: '5\n4\n3\n2\n1',
            aide: 'L’affichage dépile p : il doit sortir du plus grand au plus petit. Le plus grand doit donc finir au sommet de p.' },
          { nom: 'doublons', suite: essai([3, 1, 3, 2]), sortie: '3\n3\n2\n1',
            aide: 'Avec deux valeurs égales, attention à la comparaison : une boucle qui déplace les éléments « &lt;= x » au lieu de « &lt; x » doit, elle aussi, se terminer.' },
          { nom: 'ordre inverse, pile pleine', suite: essai([6, 5, 4, 3, 2, 1]), sortie: '6\n5\n4\n3\n2\n1' },
          { nom: 'un élément', suite: essai([7]), sortie: '7' },
          { nom: 'pile vide', suite: essai([]), sortie: '',
            aide: 'Sur une pile vide, <code>trier</code> ne doit rien dépiler ni lire.' }
        ],
        explication: 'La pile auxiliaire reste toujours rangée (plus grand au fond). Chaque élément retiré de p y est inséré à sa place, quitte à rendre temporairement à p les éléments plus petits. Dans le pire cas, le coût est quadratique.',
        acquis: ['Concevoir un algorithme avec une pile auxiliaire', 'Maintenir un invariant de boucle', 'Traiter les cas limites : vide, un élément, doublons, pile pleine']
      });
    }
  };

  var page = document.querySelector('[data-chapitre]'), f = page && chapitres[page.getAttribute('data-chapitre')];
  if (f) f();
})();
