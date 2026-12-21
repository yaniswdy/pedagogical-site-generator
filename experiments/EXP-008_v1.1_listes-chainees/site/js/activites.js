/* Montage des activités de chaque chapitre. Les énoncés, indices et corrections sont dans les pages HTML. */
(function () {
  'use strict';
  var N = window.Notion, $ = function (s) { return document.querySelector(s); };

  /* ---- lecture de l'état simulé */
  function variable(e, nom) { return e && e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0]; }
  function objet(e, id) { return e.tas.filter(function (o) { return o.id === id; })[0]; }
  /* valeurs de la liste désignée par la variable nom de main, dans l'ordre des liens */
  function contenu(e, nom) {
    var v = variable(e, nom), p = v && v.valeur, l = [], n = 0;
    while (p && p.vers !== undefined && n++ < 50) { var o = objet(e, p.vers); if (!o || o.libere) break; l.push(o.champs.valeur); p = o.champs.suivant; }
    return l;
  }
  function ecrire(l) { return l.concat(['NULL']).join(' → '); }
  function texteDe(sel) { var p = $(sel); return p ? p.textContent : ''; }
  function nonLiberees(e) { return e.tas.filter(function (o) { return !o.libere; }).length; }

  var ENTREE = '#include "liste.h"\n\nint main(void)\n{\n';

  var chapitres = {
    /* ---------------------------------------------------------------- 1 */
    cellule: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      var defi = texteDe('#defi pre[data-fichier="01-defi.c"]');
      Socle.Defi.mount($('#defi'), {
        notion: N, reponse: '1 3 2', programme: defi, variables: true,
        retours: {
          '1 2 3': 'Vous avez suivi l’ordre des déclarations (x, y, z). Dans une liste, l’ordre est donné par les champs <code>suivant</code> : regardez vers quoi pointe <code>x-&gt;suivant</code>.',
          '3 2 1': 'Ce serait l’ordre inverse des valeurs. La tête est <code>liste = x</code>, qui vaut 1 : partez de là et suivez les liens.',
          'erreur': 'Toutes les cellules utilisées ont reçu une valeur et un <code>suivant</code> avant d’être lues, et <code>y-&gt;suivant</code> vaut <code>NULL</code> mais n’est jamais suivi : le programme est correct.'
        },
        explication: 'La liste suit les liens : x (1), puis x-&gt;suivant = z (3), puis z-&gt;suivant = y (2). L’ordre en mémoire ou dans le code ne compte pas.',
        acquis: ['Lire une liste en suivant les champs <code>suivant</code>', 'Reconnaître la fin d’une liste à <code>NULL</code>']
      });
    },

    /* ---------------------------------------------------------------- 2 */
    parcours: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          { nom: 'liste vide', sortie: '0',
            suite: '\nint main(void)\n{\n    Cellule *liste = NULL;\n    printf("%d\\n", somme(liste));\n    return 0;\n}\n',
            aide: 'Avec la liste vide, la boucle ne doit faire aucun tour et la somme vaut 0.' },
          { nom: '4 -> -2 -> 7', sortie: '9',
            suite: '\nint main(void)\n{\n    Cellule *liste = NULL;\n    inserer_tete(&liste, 7);\n    inserer_tete(&liste, -2);\n    inserer_tete(&liste, 4);\n    printf("%d\\n", somme(liste));\n    liberer(&liste);\n    return 0;\n}\n',
            aide: 'Chaque cellule doit être visitée une fois : un curseur part de la tête et avance par <code>p = p-&gt;suivant</code> tant que <code>p != NULL</code>. Obtenir 2 révèle que la dernière cellule (7) a été oubliée, 5 que la première (4) a été sautée.' },
          { nom: 'une seule cellule (5)', sortie: '5',
            suite: '\nint main(void)\n{\n    Cellule *liste = NULL;\n    inserer_tete(&liste, 5);\n    printf("%d\\n", somme(liste));\n    liberer(&liste);\n    return 0;\n}\n',
            aide: 'Avec une seule cellule, une condition <code>p-&gt;suivant != NULL</code> arrête la boucle avant d’avoir compté la cellule : la condition doit porter sur <code>p</code>.' }
        ],
        explication: 'Un parcours visite chaque cellule exactement une fois : O(n) pour une liste de n cellules, et 0 pour la liste vide sans traitement particulier.',
        acquis: ['Parcourir une liste avec un curseur', 'Choisir la bonne condition d’arrêt (<code>p != NULL</code>)']
      });
    },

    /* ---------------------------------------------------------------- 3 */
    insertion: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Labo.mount($('#labo'), {
        titre: 'Insérer dans une liste', intro: 'Chaque bouton ajoute un appel au programme, rejoué par la simulation.',
        notion: N, simulateur: sim, source: 'code/03-labo.c',
        avant: ENTREE + '    Cellule *liste = NULL;\n    afficher(liste);\n',
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 5, min: -99, max: 99 }],
        operations: [
          { titre: 'Insérer en tête', icone: 'up', code: 'inserer_tete(&liste, {v});' },
          { titre: 'Insérer en queue', icone: 'down', code: 'inserer_queue(&liste, {v});' },
          { titre: 'Insérer en tête, pas à pas', icone: 'step', code: 'inserer_tete(&liste, {v});', pas: true },
          { titre: 'Afficher', icone: 'eye', code: 'afficher(liste);' }
        ],
        pret: 'La liste est vide : liste vaut NULL.',
        etat: function (e) { var l = contenu(e, 'liste'); return [['Liste', ecrire(l)], ['Longueur', String(l.length)]]; }
      });
      Socle.Defi.mount($('#exo-appels'), {
        notion: N, max: 2,
        avant: ENTREE + '    Cellule *liste = NULL;\n    inserer_tete(&liste, 6);\n    inserer_tete(&liste, 4);\n',
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 0, min: -99, max: 99 }],
        appels: [{ code: 'inserer_tete(&liste, {v});' }, { code: 'inserer_queue(&liste, {v});' }],
        cible: ['2 -> 4 -> 6 -> 9 -> NULL'],
        verifier: function (e) {
          var l = contenu(e, 'liste'), r = [];
          if (l.join(',') === '2,4,6,9') return r;
          r.push('La liste obtenue est <code>' + ecrire(l) + '</code>, la cible est <code>2 → 4 → 6 → 9 → NULL</code>.');
          if (l[0] === 9 || l[l.length - 1] === 2) r.push('Une valeur est du mauvais côté : <code>inserer_tete</code> ajoute au début, <code>inserer_queue</code> à la fin.');
          return r;
        },
        explication: 'Le 2 va au début (inserer_tete, O(1)), le 9 à la fin (inserer_queue, qui parcourt la liste : O(n)).'
      });
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          { nom: 'liste vide', sortie: '7 -> NULL',
            suite: '\nint main(void)\n{\n    Cellule *a = NULL;\n    a = ajouter_queue(a, 7);\n    afficher(a);\n    liberer(&a);\n    return 0;\n}\n',
            aide: 'Si la liste est vide, il n’y a pas de dernière cellule à modifier : la nouvelle cellule devient la tête, et c’est elle qu’il faut renvoyer.' },
          { nom: '1 -> 2, puis 7', sortie: '1 -> 2 -> 7 -> NULL',
            suite: '\nint main(void)\n{\n    Cellule *b = NULL;\n    inserer_tete(&b, 2);\n    inserer_tete(&b, 1);\n    b = ajouter_queue(b, 7);\n    afficher(b);\n    liberer(&b);\n    return 0;\n}\n',
            aide: 'Il faut s’arrêter SUR la dernière cellule (<code>p-&gt;suivant == NULL</code>) pour pouvoir modifier son champ <code>suivant</code>. Si le curseur va jusqu’à <code>NULL</code>, il n’y a plus de cellule à modifier.' },
          { nom: 'trois ajouts depuis la liste vide', sortie: '1 -> 2 -> 3 -> NULL',
            suite: '\nint main(void)\n{\n    Cellule *c = NULL;\n    c = ajouter_queue(c, 1);\n    c = ajouter_queue(c, 2);\n    c = ajouter_queue(c, 3);\n    afficher(c);\n    liberer(&c);\n    return 0;\n}\n',
            aide: 'Si la liste n’était pas vide, la tête ne change pas : renvoyez <code>liste</code>, pas la nouvelle cellule.' }
        ],
        explication: 'Deux cas : liste vide (la nouvelle cellule devient la tête) et liste non vide (on s’arrête sur la dernière cellule, en O(n)).',
        acquis: ['Insérer en tête et en queue', 'Traiter à part le cas de la liste vide', 'Justifier O(1) en tête et O(n) en queue']
      });
    },

    /* ---------------------------------------------------------------- 4 */
    suppression: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Labo.mount($('#labo'), {
        titre: 'Supprimer et libérer', intro: 'La liste de départ est 3 -> 5 -> 8 -> 5. Chaque bouton ajoute un appel au programme.',
        notion: N, simulateur: sim, source: 'code/04-labo.c',
        avant: ENTREE + '    Cellule *liste = NULL;\n    inserer_tete(&liste, 5);\n    inserer_tete(&liste, 8);\n    inserer_tete(&liste, 5);\n    inserer_tete(&liste, 3);\n',
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 5, min: -99, max: 99 }],
        operations: [
          { titre: 'Supprimer la tête', icone: 'up', code: 'supprimer_tete(&liste);' },
          { titre: 'Supprimer la valeur', icone: 'trash', code: 'supprimer(&liste, {v});' },
          { titre: 'Insérer en tête', icone: 'plus', code: 'inserer_tete(&liste, {v});' },
          { titre: 'Tout libérer', icone: 'reset', code: 'liberer(&liste);' }
        ],
        pret: 'liste vaut 3 -> 5 -> 8 -> 5 -> NULL.',
        etat: function (e) { var l = contenu(e, 'liste'); return [['Liste', ecrire(l)], ['Cellules encore allouées', String(nonLiberees(e))]]; }
      });
      function toutLibere(e) {
        var n = nonLiberees(e);
        return n ? ['À la fin, ' + n + ' cellule' + (n > 1 ? 's restent allouées' : ' reste allouée') + ' alors que la liste a été libérée : une cellule retirée de la chaîne n’a pas reçu son <code>free</code>. C’est une fuite de mémoire.'] : [];
      }
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          { nom: '1 -> 2, v = 9 (absente)', sortie: '1 -> 2 -> NULL', verifier: toutLibere,
            suite: '\nint main(void)\n{\n    Cellule *a = NULL;\n    inserer_tete(&a, 2);\n    inserer_tete(&a, 1);\n    a = supprimer_tous(a, 9);\n    afficher(a);\n    liberer(&a);\n    return 0;\n}\n' },
          { nom: '3 -> 3 -> 1 -> 3 -> 4, v = 3', sortie: '1 -> 4 -> NULL', verifier: toutLibere,
            suite: '\nint main(void)\n{\n    Cellule *b = NULL;\n    inserer_tete(&b, 4);\n    inserer_tete(&b, 3);\n    inserer_tete(&b, 1);\n    inserer_tete(&b, 3);\n    inserer_tete(&b, 3);\n    b = supprimer_tous(b, 3);\n    afficher(b);\n    liberer(&b);\n    return 0;\n}\n',
            aide: 'Deux 3 de suite en tête : après avoir retiré le premier, la nouvelle tête vaut encore 3. Au milieu, n’avancez <code>prec</code> que si vous n’avez rien retiré, sinon deux 3 consécutifs vous échappent.' },
          { nom: '2 -> 2, v = 2 (tout disparaît)', sortie: 'NULL', verifier: toutLibere,
            suite: '\nint main(void)\n{\n    Cellule *c = NULL;\n    inserer_tete(&c, 2);\n    inserer_tete(&c, 2);\n    c = supprimer_tous(c, 2);\n    afficher(c);\n    liberer(&c);\n    return 0;\n}\n',
            aide: 'Quand toutes les cellules sont retirées, la fonction doit renvoyer <code>NULL</code> sans lire de champ.' },
          { nom: 'liste vide', sortie: 'NULL',
            suite: '\nint main(void)\n{\n    Cellule *d = NULL;\n    d = supprimer_tous(d, 5);\n    afficher(d);\n    return 0;\n}\n',
            aide: 'Avec la liste vide, aucun champ ne doit être lu : testez <code>liste != NULL</code> avant <code>liste-&gt;valeur</code>.' }
        ],
        explication: 'La tête se traite à part (elle change), puis on examine toujours la cellule qui suit <code>prec</code>. Chaque cellule retirée est libérée, et <code>suivant</code> est lu avant le <code>free</code>.',
        acquis: ['Supprimer en tête et au milieu sans perdre la chaîne', 'Libérer chaque cellule retirée', 'Traiter la liste vide et la suppression de toutes les cellules']
      });
    },

    /* ---------------------------------------------------------------- 5 */
    variantes: function () {
      Socle.Defi.mount($('#defi'), {
        notion: N, reponse: 'c',
        retours: {
          a: 'Avec un pointeur de queue, l’insertion en queue se fait en O(1) : <code>queue-&gt;suivant = c; queue = c;</code>.',
          b: 'L’insertion en tête ne parcourt rien : O(1), avec ou sans pointeur de queue.',
          d: 'Supprimer la tête ne demande que la tête et son suivant : O(1).'
        },
        explication: 'Pour retirer la dernière cellule, il faut modifier l’avant-dernière, qu’une liste simplement chaînée ne permet d’atteindre qu’en partant de la tête : O(n). Une liste doublement chaînée y accède en O(1) par <code>queue-&gt;prec</code>.',
        acquis: ['Comparer les coûts des opérations selon la représentation', 'Choisir une variante adaptée']
      });
    },

    /* ---------------------------------------------------------------- 6 */
    final: function () {
      function enPlace(n) {
        return function (e) {
          return e.tas.length > n ? ['Le programme a alloué ' + (e.tas.length - n) + ' cellule' + (e.tas.length - n > 1 ? 's' : '') + ' de plus que la liste de départ. L’inversion doit se faire en place : on ne crée aucune cellule, on retourne seulement les liens.'] : [];
        };
      }
      Socle.Defi.mount($('#defi'), {
        notion: N, variables: true,
        cas: [
          { nom: 'liste vide', sortie: 'NULL', verifier: enPlace(0),
            suite: '\nint main(void)\n{\n    Cellule *a = NULL;\n    a = inverser(a);\n    afficher(a);\n    return 0;\n}\n' },
          { nom: 'une cellule (7)', sortie: '7 -> NULL', verifier: enPlace(1),
            suite: '\nint main(void)\n{\n    Cellule *b = NULL;\n    inserer_tete(&b, 7);\n    b = inverser(b);\n    afficher(b);\n    liberer(&b);\n    return 0;\n}\n' },
          { nom: '1 -> 2 -> 3 -> 4', sortie: '4 -> 3 -> 2 -> 1 -> NULL', verifier: enPlace(4),
            suite: '\nint main(void)\n{\n    Cellule *c = NULL;\n    inserer_tete(&c, 4);\n    inserer_tete(&c, 3);\n    inserer_tete(&c, 2);\n    inserer_tete(&c, 1);\n    c = inverser(c);\n    afficher(c);\n    liberer(&c);\n    return 0;\n}\n',
            aide: 'À chaque tour, trois pointeurs : <code>prec</code> (déjà inversé), <code>courant</code>, et la suite, à mémoriser AVANT de modifier <code>courant-&gt;suivant</code>. À la fin, la nouvelle tête est <code>prec</code>.' }
        ],
        explication: 'Un seul parcours, trois pointeurs, aucune allocation : O(n) en temps et O(1) en mémoire supplémentaire.',
        acquis: ['Modifier les liens d’une liste en place', 'Raisonner avec plusieurs curseurs', 'Traiter les cas vide et à une cellule']
      });
    }
  };
  var f = chapitres[$('[data-chapitre]').getAttribute('data-chapitre')]; if (f) f();
})();
