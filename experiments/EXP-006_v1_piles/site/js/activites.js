/* Montage des laboratoires, simulateurs, exercices et défis, chapitre par chapitre.
   Tout est rejoué par le moteur du socle : aucune activité ne calcule l'état de son côté. */
(function () {
  'use strict';
  var N = window.Notion, NL = window.NotionListe, $ = function (s) { return document.querySelector(s); };
  var ENTETE = '#include <stdio.h>\n#include "pile.h"\n\n';

  function variable(e, nom) { return e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0]; }
  function contenu(v) { return v.champs.donnees.slice(0, v.champs.nb); }
  function etatPile(e) {
    var v = variable(e, 'p'), n = v.champs.nb;
    return [['Taille (<code>nb</code>)', String(n)], ['Sommet', n ? String(v.champs.donnees[n - 1]) : 'aucun']];
  }
  /* une suite de test : déclare une pile, l'initialise, empile les valeurs, puis le corps */
  function suitePile(nom, valeurs, corps) {
    return '\nint main(void)\n{\n    Pile ' + nom + ';\n    initialiser(&' + nom + ');\n' +
      valeurs.map(function (v) { return '    empiler(&' + nom + ', ' + v + ');\n'; }).join('') + corps + '    return 0;\n}\n';
  }
  function suiteListe(valeurs, corps) {
    return '\nint main(void)\n{\n    Cellule *pile = NULL;\n' +
      valeurs.map(function (v) { return '    empiler_liste(&pile, ' + v + ');\n'; }).join('') + corps + '    return 0;\n}\n';
  }
  var AFFICHER = '    printf("taille %d\\n", taille(&p));\n    while (!est_vide(&p)) {\n        printf("%d\\n", depiler(&p));\n    }\n';

  var chapitres = {
    /* ---------------------------------------------------------------- 1 */
    lifo: function () {
      Socle.Defi.mount($('#exo-compter'), {
        reponse: '3',
        retours: {
          '5': 'Vous avez compté les empilements sans retirer les dépilements : 4 + 1 = 5, mais deux éléments sont sortis entre-temps.',
          '1': 'Vous avez peut-être retiré les deux dépilements et l’empilement final : seuls les dépilements diminuent la taille.',
          '7': 'Un dépilement retire un élément, il n’en ajoute pas : la taille diminue de 1 à chaque <code>depiler</code>.'
        },
        explication: 'Chaque empilement ajoute 1, chaque dépilement retire 1 : 4 - 2 + 1 = 3.'
      });
      Socle.Labo.mount($('#labo'), {
        titre: 'Empiler, dépiler, consulter', intro: 'Chaque bouton ajoute une instruction au programme, puis la simulation la rejoue. La pile peut contenir 6 entiers au plus.', notion: N,
        source: 'code/01-labo.c',
        avant: ENTETE + 'int main(void)\n{\n    Pile p;\n    initialiser(&p);\n',
        champs: [{ nom: 'v', titre: 'Valeur à empiler', valeur: 5, min: -99, max: 99 }],
        operations: [
          { titre: 'Empiler', icone: 'plus', code: 'empiler(&p, {v});' },
          { titre: 'Dépiler', icone: 'down', code: 'printf("%d\\n", depiler(&p));' },
          { titre: 'Consulter le sommet', icone: 'eye', code: 'printf("%d\\n", sommet(&p));' },
          { titre: 'Est-elle vide ?', icone: 'info', code: 'printf("%d\\n", est_vide(&p));' }
        ],
        pret: 'La pile est vide. Empilez quelques valeurs, puis dépilez-les : observez l’ordre de sortie. Essayez aussi de dépiler une pile vide.',
        etat: etatPile
      });
      Socle.Defi.mount($('#defi'), {
        notion: N, reponse: '3',
        programme: ENTETE + 'int main(void)\n{\n    Pile p;\n    initialiser(&p);\n    empiler(&p, 3);\n    empiler(&p, 8);\n    depiler(&p);\n    empiler(&p, 5);\n    empiler(&p, 1);\n    depiler(&p);\n    depiler(&p);\n    printf("%d\\n", sommet(&p));\n    return 0;\n}\n',
        retours: {
          '8': '8 a été dépilé juste après avoir été empilé : il n’est plus dans la pile.',
          '5': 'Après <code>empiler(&amp;p, 1)</code>, il y a deux dépilements : le premier retire 1, le second retire 5.',
          '1': '1 est le dernier entré, donc le premier sorti : le dépilement qui suit le retire.',
          '9': 'La question porte sur la valeur du sommet, pas sur une somme.'
        },
        explication: 'États successifs, du fond au sommet : [3], [3, 8], [3], [3, 5], [3, 5, 1], [3, 5], [3]. Le sommet est 3.',
        acquis: ['Appliquer la règle « dernier entré, premier sorti »', 'Suivre l’état d’une pile opération par opération']
      });
    },

    /* ---------------------------------------------------------------- 2 */
    tableau: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#exo-deuxieme'), {
        notion: N, variables: true,
        cas: [
          { nom: 'pile 1, 2, 3', suite: suitePile('p', [1, 2, 3], '    int d = deuxieme(&p);\n    printf("%d %d %d\\n", d, taille(&p), sommet(&p));\n'), sortie: '2 3 3',
            aide: 'La fonction doit renvoyer l’élément sous le sommet <em>et</em> laisser la pile comme elle était : taille 3, sommet 3.' },
          { nom: 'pile 7, 9', suite: suitePile('p', [7, 9], '    int d = deuxieme(&p);\n    printf("%d %d %d\\n", d, taille(&p), sommet(&p));\n'), sortie: '7 2 9' }
        ],
        explication: 'On retire provisoirement le sommet, on lit le nouveau sommet, puis on remet l’ancien. Le dernier <code>empiler</code> réussit toujours : il réoccupe la place que <code>depiler</code> vient de libérer.'
      });
      Socle.Defi.mount($('#defi'), {
        notion: N, max: 6,
        avant: ENTETE + 'int main(void)\n{\n    Pile p;\n    initialiser(&p);\n    empiler(&p, 4);\n    empiler(&p, 9);\n',
        champs: [{ nom: 'v', titre: 'Valeur à empiler', valeur: 7, min: -99, max: 99 }],
        appels: [{ code: 'empiler(&p, {v});' }, { code: 'depiler(&p);' }],
        cible: ['du fond au sommet : 4, 7, 2'],
        verifier: function (e, lignes) {
          var c = contenu(variable(e, 'p')), r = [];
          if (c.join() === '4,7,2') { if (lignes.length > 3) r.push('La pile est juste, mais avec ' + lignes.length + ' appels : il est possible d’y arriver en 3. Quels appels s’annulent ?'); return r; }
          if (c.indexOf(9) >= 0) r.push('9 est encore dans la pile. Il est au-dessus de 4 : un <code>depiler</code> l’enlève sans toucher à 4.');
          if (c[0] !== 4) r.push('4 n’est plus au fond : vous l’avez dépilé. Le fond se garde tant qu’on ne descend pas jusqu’à lui.');
          if (c.length > 3 && c.indexOf(9) < 0) r.push('La pile contient ' + c.length + ' éléments au lieu de 3.');
          if (!r.length) r.push('Obtenu, du fond au sommet : ' + (c.join(', ') || 'pile vide') + '. L’ordre compte : le premier empilé est le plus bas.');
          return r;
        },
        explication: 'Trois appels suffisent : <code>depiler</code> retire 9, puis 7 et 2 sont empilés dans cet ordre.',
        acquis: ['Utiliser les opérations d’une pile rangée dans un tableau', 'Relier l’ordre des appels à l’ordre dans le tableau']
      });
    },

    /* ---------------------------------------------------------------- 3 */
    limites: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#exo-capacite'), {
        reponse: '6',
        retours: {
          '8': 'Avec <code>CAPACITE</code> égale à 6, les deux derniers appels à <code>empiler</code> renvoient <code>false</code> et ne rangent rien : 7 et 8 ne sont jamais entrés.',
          '7': 'Un seul refus ne suffit pas : 7 <em>et</em> 8 sont refusés, car la pile est déjà pleine après le sixième appel.'
        },
        explication: 'Seuls 1 à 6 sont rangés. On affiche donc 6 valeurs, de 6 à 1. Ignorer la valeur renvoyée par <code>empiler</code> fait perdre 7 et 8 sans le moindre message.'
      });
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          { nom: 'pile 4, 5, 6', suite: suitePile('p', [4, 5, 6], '    int s = vider_et_sommer(&p);\n    printf("%d %d\\n", s, taille(&p));\n'), sortie: '15 0',
            aide: 'Il faut dépiler <em>tous</em> les éléments : une boucle s’impose, et sa condition décide quand s’arrêter.' },
          { nom: 'pile vide', suite: suitePile('p', [], '    int s = vider_et_sommer(&p);\n    printf("%d %d\\n", s, taille(&p));\n'), sortie: '0 0',
            aide: 'Sur une pile vide, aucun <code>depiler</code> ne doit avoir lieu : testez <em>avant</em> de dépiler.' },
          { nom: 'pile -3', suite: suitePile('p', [-3], '    int s = vider_et_sommer(&p);\n    printf("%d %d\\n", s, taille(&p));\n'), sortie: '-3 0' }
        ],
        explication: 'La condition <code>!est_vide(p)</code> est évaluée avant chaque <code>depiler</code> : la précondition est donc toujours respectée, même pour une pile vide au départ.',
        acquis: ['Respecter la précondition de <code>depiler</code>', 'Traiter le cas de la pile vide', 'Parcourir une pile en la vidant']
      });
    },

    /* ---------------------------------------------------------------- 4 */
    usages: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#exo-postfixe'), {
        reponse: '15',
        retours: {
          '-15': 'Vous avez calculé 2 - 7. Le premier élément dépilé est l’opérande de <em>droite</em> : on calcule 7 - 2.',
          '1': 'Vous avez lu l’expression comme 7 - 2 × 3. En notation postfixée, « 7 2 - » est calculé d’abord, puis multiplié par 3.',
          '5': '5 est la valeur intermédiaire après « 7 2 - ». Il reste à traiter « 3 * ».'
        },
        explication: 'Piles successives : [7], [7, 2], [5], [5, 3], [15]. Le résultat est 15.'
      });
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          { nom: 'a = 1, 2, 3', suite: '\nint main(void)\n{\n    Pile a;\n    Pile b;\n    initialiser(&a);\n    initialiser(&b);\n    empiler(&a, 1);\n    empiler(&a, 2);\n    empiler(&a, 3);\n    copier(&a, &b);\n    printf("tailles %d %d\\n", taille(&a), taille(&b));\n    while (!est_vide(&a)) {\n        printf("a %d\\n", depiler(&a));\n    }\n    while (!est_vide(&b)) {\n        printf("b %d\\n", depiler(&b));\n    }\n    return 0;\n}\n',
            sortie: 'tailles 3 3\na 3\na 2\na 1\nb 3\nb 2\nb 1',
            aide: 'Comparez l’ordre obtenu à l’ordre attendu. Transvaser une pile dans une autre inverse l’ordre : combien de transvasements faut-il pour le rétablir ? Et <code>src</code> doit retrouver tous ses éléments.' },
          { nom: 'a vide', suite: '\nint main(void)\n{\n    Pile a;\n    Pile b;\n    initialiser(&a);\n    initialiser(&b);\n    copier(&a, &b);\n    printf("tailles %d %d\\n", taille(&a), taille(&b));\n    return 0;\n}\n',
            sortie: 'tailles 0 0' },
          { nom: 'a = 5', suite: '\nint main(void)\n{\n    Pile a;\n    Pile b;\n    initialiser(&a);\n    initialiser(&b);\n    empiler(&a, 5);\n    copier(&a, &b);\n    printf("tailles %d %d\\n", taille(&a), taille(&b));\n    while (!est_vide(&a)) {\n        printf("a %d\\n", depiler(&a));\n    }\n    while (!est_vide(&b)) {\n        printf("b %d\\n", depiler(&b));\n    }\n    return 0;\n}\n',
            sortie: 'tailles 1 1\na 5\nb 5' }
        ],
        explication: 'Un premier transvasement vers <code>aux</code> inverse l’ordre. Le second, vers <code>src</code> et <code>dst</code> à la fois, le rétablit dans les deux piles.',
        acquis: ['Utiliser une pile auxiliaire', 'Prévoir l’effet d’un transvasement sur l’ordre', 'Laisser une donnée d’entrée intacte']
      });
    },

    /* ---------------------------------------------------------------- 5 */
    chainee: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: NL });
      Socle.Labo.mount($('#labo'), {
        titre: 'Une pile de cellules', intro: 'Chaque empilement alloue une cellule, chaque dépilement en libère une. La flèche part de <code>pile</code> et mène au sommet.', notion: NL, simulateur: sim,
        source: 'code/05-labo.c',
        avant: '#include <stdio.h>\n#include <stdlib.h>\n#include "pile.h"\n\nint main(void)\n{\n    Cellule *pile = NULL;\n    printf("%d\\n", est_vide_liste(pile));\n',
        champs: [{ nom: 'v', titre: 'Valeur à empiler', valeur: 5, min: -99, max: 99 }],
        operations: [
          { titre: 'Empiler', icone: 'plus', code: 'empiler_liste(&pile, {v});' },
          { titre: 'Dépiler', icone: 'down', code: 'printf("%d\\n", depiler_liste(&pile));' },
          { titre: 'Consulter le sommet', icone: 'eye', code: 'printf("%d\\n", sommet_liste(pile));' }
        ],
        pret: '<code>pile</code> vaut <code>NULL</code> : la pile est vide. Empilez, puis dépilez, et suivez les allocations et les libérations.',
        etat: function (e) {
          var v = variable(e, 'pile').valeur, n = 0, vus = {};
          var t = e.tas.filter(function (x) { return !x.libere; }), parId = {};
          t.forEach(function (x) { parId[x.id] = x; });
          while (v && parId[v.vers] && !vus[v.vers]) { vus[v.vers] = true; n++; v = parId[v.vers].champs.suivant; }
          return [['Éléments', String(n)], ['Cellules allouées', String(t.length)]];
        }
      });
      Socle.Defi.mount($('#exo-taille'), {
        notion: NL, variables: true,
        cas: [
          { nom: 'trois cellules', suite: suiteListe([4, 8, 15], '    printf("%d\\n", taille_liste(pile));\n'), sortie: '3',
            aide: 'Il faut suivre les liens <code>suivant</code> un par un, jusqu’à rencontrer <code>NULL</code>.' },
          { nom: 'pile vide', suite: suiteListe([], '    printf("%d\\n", taille_liste(pile));\n'), sortie: '0' }
        ],
        explication: 'Le parcours suit chaque lien <code>suivant</code> jusqu’à <code>NULL</code> : il coûte O(n), contre O(1) pour <code>taille</code> dans la version tableau.'
      });
      var ops = Object.assign({}, NL.operations); delete ops.depiler_liste;
      var NLD = Object.assign({}, NL, { operations: ops });
      function fuites(e) {
        var n = e.tas.filter(function (x) { return !x.libere; }).length;
        return n ? [n + ' cellule' + (n > 1 ? 's sont restées allouées' : ' est restée allouée') + ' : c’est une fuite de mémoire. Chaque cellule obtenue par <code>malloc</code> doit être rendue par <code>free</code>.'] : [];
      }
      var fin = '    liberer_liste(pile);\n    pile = NULL;\n    printf("liberee\\n");\n';
      Socle.Defi.mount($('#defi'), {
        notion: NLD, variables: true,
        cas: [
          { nom: 'trois cellules', suite: suiteListe([1, 2, 3], fin), sortie: 'liberee', verifier: fuites,
            aide: 'Libérer la première cellule ne libère pas les suivantes. Il faut une boucle, et garder l’adresse de la cellule suivante <em>avant</em> d’appeler <code>free</code>.' },
          { nom: 'pile vide', suite: suiteListe([], fin), sortie: 'liberee', verifier: fuites },
          { nom: 'une cellule', suite: suiteListe([7], fin), sortie: 'liberee', verifier: fuites }
        ],
        explication: 'La variable <code>suivant</code> garde le lien avant que <code>free</code> ne rende la cellule : on ne lit jamais une mémoire libérée.',
        acquis: ['Allouer et libérer les cellules d’une pile chaînée', 'Éviter les fuites et les accès à une mémoire libérée', 'Parcourir une liste de cellules']
      });
    },

    /* ---------------------------------------------------------------- 6 */
    final: function () {
      function cas(nom, valeurs, sortie, aide) {
        return { nom: nom, suite: suitePile('p', valeurs, '    trier(&p);\n' + AFFICHER), sortie: sortie, aide: aide };
      }
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true, reglages: { etapes: 4000 },
        cas: [
          cas('pile 3, 1, 2', [3, 1, 2], 'taille 3\n3\n2\n1', 'La sortie affiche la pile du sommet vers le fond : on attend le plus grand en premier. Deux transvasements ne font que restaurer l’ordre initial : il faut <em>insérer</em> chaque élément à sa place dans <code>aux</code>.'),
          cas('pile vide', [], 'taille 0'),
          cas('doublons 5, 1, 9, 5', [5, 1, 9, 5], 'taille 4\n9\n5\n5\n1', 'Avec des doublons, comparez avec <code>&lt;</code> et non <code>&lt;=</code>, sans perdre d’élément : la taille doit rester 4.'),
          cas('pile pleine, croissante', [1, 2, 3, 4, 5, 6], 'taille 6\n6\n5\n4\n3\n2\n1'),
          cas('pile pleine, décroissante', [6, 5, 4, 3, 2, 1], 'taille 6\n6\n5\n4\n3\n2\n1', 'Cas le plus défavorable : chaque nouvel élément oblige à rendre à <code>p</code> une partie de <code>aux</code>.')
        ],
        explication: 'L’invariant « <code>aux</code> est décroissante du fond au sommet » est maintenu à chaque insertion. Le transvasement final met le plus petit au fond de <code>p</code> et le plus grand au sommet.',
        acquis: ['Concevoir un algorithme avec une pile auxiliaire', 'Raisonner avec un invariant', 'Respecter les préconditions grâce au court-circuit de <code>&amp;&amp;</code>', 'Évaluer une complexité en O(n²)']
      });
    }
  };
  var f = chapitres[$('[data-chapitre]').getAttribute('data-chapitre')]; if (f) f();
})();
