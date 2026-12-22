/* Montage des activités de chaque chapitre. Tout passe par le moteur de simulation du socle. */
(function () {
  'use strict';
  var N = window.Notion, $ = function (s) { return document.querySelector(s); };

  var ENTETE = '#include <stdio.h>\n#include "abr.h"\n';
  var ENTETE_BOOL = '#include <stdbool.h>\n#include <stdio.h>\n#include "abr.h"\n';
  var EXEMPLE = [8, 3, 10, 1, 6, 14, 4, 7, 13].map(function (c) { return '    inserer(&racine, ' + c + ');\n'; }).join('');
  var FIN = '    liberer_arbre(&racine);\n    return 0;\n}\n';

  /* ---- lecture de l'état (objet etape du moteur), sans rien recalculer d'autre */
  function variable(e, nom) {
    if (!e || !e.appels || !e.appels[0]) return null;
    return e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0] || null;
  }
  function cible(p) { return p && typeof p === 'object' && p.vers !== undefined && !p.libere && !p.perdu ? p.vers : null; }
  /* Clés (ordre infixe) et hauteur de l'arbre désigné par `racine`. */
  function arbre(e) {
    var r = variable(e, 'racine'), tas = {}, cles = [], vus = {};
    (e && e.tas || []).forEach(function (o) { if (o.type === 'Noeud' && !o.libere) tas[o.id] = o; });
    function h(id, d) {
      if (id === null || !tas[id] || vus[id]) return d - 1;
      vus[id] = true;
      var o = tas[id], hg = h(cible(o.champs.gauche), d + 1);
      cles.push(o.champs.cle);
      var hd = h(cible(o.champs.droit), d + 1);
      return Math.max(hg, hd);
    }
    var haut = h(r ? cible(r.valeur) : null, 0);
    return { cles: cles, hauteur: cles.length ? haut : -1, racine: cles.length ? tas[cible(r.valeur)].champs.cle : null };
  }
  function etatArbre(e) {
    var a = arbre(e);
    return [['Taille', String(a.cles.length)], ['Hauteur', String(a.hauteur)], ['Racine', a.racine === null ? 'NULL' : String(a.racine)]];
  }
  function suite(corps) { return '\nint main(void)\n{\n' + corps + '    return 0;\n}\n'; }

  var chapitres = {

    /* ------------------------------------------------------------ chapitre 1 */
    intro: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });

      Socle.Defi.mount($('#exo-hauteur'), {
        notion: N, reponse: '3',
        retours: {
          '4': 'Vous avez compté les <strong>noeuds</strong> du chemin 8 – 3 – 6 – 4. La hauteur compte les <strong>arêtes</strong> : un chemin de 4 noeuds a 3 arêtes.',
          '2': '2 est la profondeur de 6, ou celle de 14. Mais 4, 7 et 13 sont encore un niveau plus bas.',
          '9': '9 est la taille (le nombre de noeuds), pas la hauteur.'
        },
        explication: 'Le chemin le plus long, par exemple 8 – 3 – 6 – 4, compte 3 arêtes : la hauteur vaut 3.'
      });

      Socle.Defi.mount($('#defi'), {
        notion: N, reponse: 'B',
        retours: {
          'A': 'Chaque lien parent-fils de A est bien ordonné (9 &gt; 3), mais 9 est dans le sous-arbre <strong>gauche</strong> de 8 alors que 9 &gt; 8. La propriété porte sur tout le sous-arbre.',
          'C': 'Dans C, 10 &gt; 8 est à gauche de la racine et 3 &lt; 8 à droite : les côtés sont inversés.'
        },
        explication: 'B est le seul arbre où, pour chaque noeud, tout le sous-arbre gauche est plus petit et tout le sous-arbre droit plus grand.',
        acquis: ['Vérifier la propriété d’ABR sur des sous-arbres entiers', 'Employer le vocabulaire : racine, feuille, hauteur', 'Représenter un noeud en C avec deux pointeurs']
      });
    },

    /* ------------------------------------------------------------ chapitre 2 */
    recherche: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });

      var NB = Object.assign({}, N, { instructions: ['si', 'fonctions', 'boucles'] });
      function cas(nom, cle, sortie, avecArbre, aide) {
        return { nom: nom, sortie: sortie, aide: aide,
          suite: suite('    Noeud *racine = NULL;\n' + (avecArbre ? EXEMPLE : '') + '    printf("%d\\n", appartient(racine, ' + cle + '));\n    liberer_arbre(&racine);\n') };
      }
      var tete = ENTETE_BOOL + '\nbool appartient(Noeud *a, int cle)\n{\n';
      Socle.Defi.mount($('#defi'), {
        notion: NB, fonction: 'appartient', exigences: ['recursive', 'sans-boucle'],
        cas: [
          cas('clé présente à gauche (4)', 4, '1', true, 'Ce cas cherche 4, qui est dans le sous-arbre gauche de la racine (8, 3, 6, 4). Vérifiez la descente à gauche quand la clé est plus petite.'),
          cas('clé présente à droite (13)', 13, '1', true, 'Ce cas cherche 13, qui est dans le sous-arbre droit (8, 10, 14, 13). Vérifiez la descente à droite quand la clé est plus grande.'),
          cas('clé absente (5)', 5, '0', true, 'Ce cas cherche 5, absent : la descente 8, 3, 6, 4 aboutit à NULL. Le cas de base doit traiter l’arbre vide avant toute lecture de a->cle.'),
          cas('arbre vide', 8, '0', false, 'Ce cas appelle la fonction avec a == NULL dès le départ.')
        ],
        contreExemples: [
          { raison: 'descend toujours à gauche', code: tete + '    if (a == NULL) {\n        return false;\n    }\n    if (cle == a->cle) {\n        return true;\n    }\n    return appartient(a->gauche, cle);\n}\n' },
          { raison: 'côtés inversés', code: tete + '    if (a == NULL) {\n        return false;\n    }\n    if (cle == a->cle) {\n        return true;\n    }\n    if (cle < a->cle) {\n        return appartient(a->droit, cle);\n    }\n    return appartient(a->gauche, cle);\n}\n' },
          { raison: 'oubli du cas NULL', code: tete + '    if (cle == a->cle) {\n        return true;\n    }\n    if (cle < a->cle) {\n        return appartient(a->gauche, cle);\n    }\n    return appartient(a->droit, cle);\n}\n' },
          { raison: 'version itérative juste, mais ni récursive ni sans boucle', code: tete + '    while (a != NULL) {\n        if (cle == a->cle) {\n            return true;\n        }\n        if (cle < a->cle) {\n            a = a->gauche;\n        } else {\n            a = a->droit;\n        }\n    }\n    return false;\n}\n' }
        ],
        explication: 'Votre fonction donne la bonne réponse sur les quatre cas, elle est récursive et sans boucle.',
        acquis: ['Rechercher une clé en descendant d’un seul côté', 'Traiter l’arbre vide comme cas de base', 'Justifier un coût en O(h)']
      });
    },

    /* ------------------------------------------------------------ chapitre 3 */
    insertion: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });

      Socle.Labo.mount($('#labo'), {
        titre: 'Insérer et rechercher',
        intro: 'Chaque bouton ajoute une ligne au programme, rejoué dans la simulation.',
        notion: N, simulateur: sim, source: 'code/03-labo.c',
        avant: ENTETE + '\nint main(void)\n{\n    Noeud *racine = NULL;\n',
        apres: FIN,
        champs: [{ nom: 'v', titre: 'Clé', valeur: 50, min: -99, max: 99 }],
        operations: [
          { titre: 'Insérer', icone: 'plus', code: 'inserer(&racine, {v});' },
          { titre: 'Rechercher', icone: 'eye', code: 'printf("%d\\n", rechercher(racine, {v}));' }
        ],
        pret: 'L’arbre est vide : racine vaut NULL. Choisissez une clé et insérez-la.',
        etat: etatArbre
      });

      var teteR = ENTETE + '\nNoeud *inserer_rec(Noeud *a, int cle)\n{\n';
      Socle.Defi.mount($('#exo-inserer-rec'), {
        notion: N, fonction: 'inserer_rec',
        cas: [
          { nom: 'insérer 8, 3, 10, 6', sortie: '3 6 8 10\n2', aide: 'Ce cas part de l’arbre vide, puis insère des deux côtés de la racine. On attend l’affichage trié 3 6 8 10 et la hauteur 2 (6 est sous 3).',
            suite: suite('    Noeud *racine = NULL;\n    racine = inserer_rec(racine, 8);\n    racine = inserer_rec(racine, 3);\n    racine = inserer_rec(racine, 10);\n    racine = inserer_rec(racine, 6);\n    afficher_infixe(racine);\n    printf("%d\\n", hauteur(racine));\n    liberer_arbre(&racine);\n') },
          { nom: 'doublon', sortie: '1', aide: 'Ce cas insère deux fois la clé 5 : l’arbre doit garder un seul noeud.',
            suite: suite('    Noeud *racine = NULL;\n    racine = inserer_rec(racine, 5);\n    racine = inserer_rec(racine, 5);\n    printf("%d\\n", taille(racine));\n    liberer_arbre(&racine);\n') }
        ],
        contreExemples: [
          { raison: 'résultat de l’appel récursif non raccroché', code: teteR + '    if (a == NULL) {\n        return nouveau_noeud(cle);\n    }\n    if (cle < a->cle) {\n        inserer_rec(a->gauche, cle);\n    } else if (cle > a->cle) {\n        inserer_rec(a->droit, cle);\n    }\n    return a;\n}\n' },
          { raison: 'doublons acceptés à gauche', code: teteR + '    if (a == NULL) {\n        return nouveau_noeud(cle);\n    }\n    if (cle <= a->cle) {\n        a->gauche = inserer_rec(a->gauche, cle);\n    } else {\n        a->droit = inserer_rec(a->droit, cle);\n    }\n    return a;\n}\n' },
          { raison: 'côtés inversés', code: teteR + '    if (a == NULL) {\n        return nouveau_noeud(cle);\n    }\n    if (cle < a->cle) {\n        a->droit = inserer_rec(a->droit, cle);\n    } else if (cle > a->cle) {\n        a->gauche = inserer_rec(a->gauche, cle);\n    }\n    return a;\n}\n' }
        ],
        explication: 'Les deux cas donnent la sortie attendue : les feuilles sont bien raccrochées et le doublon est ignoré.'
      });

      Socle.Defi.mount($('#defi'), {
        notion: N,
        avant: ENTETE + '\nint main(void)\n{\n    Noeud *racine = NULL;\n',
        apres: '    return 0;\n}\n',
        appels: [{ code: 'inserer(&racine, {v});' }],
        champs: [{ nom: 'v', titre: 'Clé', valeur: 4, min: 1, max: 9 }],
        max: 10,
        cible: ['les clés 1 à 7, chacune une fois', 'hauteur 2'],
        verifier: function (e) {
          var a = arbre(e), raisons = [], tri = a.cles.slice().sort(function (x, y) { return x - y; });
          var attendu = [1, 2, 3, 4, 5, 6, 7];
          if (tri.join(',') !== attendu.join(',')) {
            var manque = attendu.filter(function (c) { return tri.indexOf(c) < 0; });
            var trop = tri.filter(function (c) { return attendu.indexOf(c) < 0; });
            raisons.push('L’arbre contient ' + (tri.length ? tri.join(', ') : 'aucune clé') + '.' + (manque.length ? ' Il manque ' + manque.join(', ') + '.' : '') + (trop.length ? ' Les clés ' + trop.join(', ') + ' ne sont pas demandées.' : ''));
          }
          if (a.hauteur !== 2 && a.cles.length) {
            raisons.push('La hauteur obtenue est ' + a.hauteur + ', pas 2. La racine est ' + a.racine + ' (la première clé insérée)' +
              (a.racine !== 4 ? ' : avec 7 clés et une hauteur 2, elle doit avoir 3 clés de chaque côté.' : ' : c’est bien la médiane ; regardez maintenant les racines des deux sous-arbres, qui doivent être insérées avant leurs descendants.'));
          }
          return raisons;
        },
        explication: 'Votre arbre contient les clés 1 à 7 et a une hauteur 2 : tous ses niveaux sont pleins.',
        acquis: ['Insérer une clé en suivant le chemin de la recherche', 'Prévoir la forme de l’arbre selon l’ordre d’insertion', 'Modifier un pointeur grâce à son adresse (Noeud **)']
      });
    },

    /* ------------------------------------------------------------ chapitre 4 */
    parcours: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });

      Socle.Defi.mount($('#exo-postfixe'), {
        notion: N, reponse: '7',
        retours: {
          '4': '4 est la troisième clé en ordre <strong>infixe</strong> (1, 3, 4). En postfixe, 3 n’est affiché qu’après tout son sous-arbre.',
          '1': '1 est la troisième clé en ordre <strong>préfixe</strong> (8, 3, 1). En postfixe, la racine vient en dernier.',
          '6': '6 n’est affiché qu’après ses deux fils 4 et 7 : en postfixe on a 1, 4, 7, puis 6.',
          '8': '8 est la racine : en postfixe, elle est affichée en <strong>dernier</strong>.'
        },
        explication: 'Le postfixe commence par 1, puis le sous-arbre de 6 donne 4, 7, 6 : la troisième clé est 7.'
      });

      var teteF = ENTETE + '\nint compter_feuilles(Noeud *a)\n{\n';
      function cas(nom, cles, sortie, aide) {
        return { nom: nom, sortie: sortie, aide: aide,
          suite: suite('    Noeud *racine = NULL;\n' + cles.map(function (c) { return '    inserer(&racine, ' + c + ');\n'; }).join('') + '    printf("%d\\n", compter_feuilles(racine));\n    liberer_arbre(&racine);\n') };
      }
      Socle.Defi.mount($('#defi'), {
        notion: N, fonction: 'compter_feuilles',
        cas: [
          cas('arbre vide', [], '0', 'Ce cas appelle la fonction sur NULL : un arbre vide n’a aucune feuille.'),
          cas('un seul noeud', [5], '1', 'Ce cas utilise un arbre réduit à 5 : la racine est elle-même une feuille.'),
          cas('arbre exemple', [8, 3, 10, 1, 6, 14, 4, 7, 13], '4', 'Ce cas utilise l’arbre exemple, dont les feuilles sont 1, 4, 7 et 13, réparties des deux côtés de la racine.'),
          cas('chaîne 3, 2, 1', [3, 2, 1], '1', 'Ce cas utilise une chaîne vers la gauche : seul 1 est une feuille.'),
          cas('racine à un seul fils', [5, 8, 7, 9], '2', 'Ce cas utilise 5, puis 8 à sa droite, puis 7 et 9 sous 8. La racine n’a qu’un fils : elle n’est pas une feuille, et les feuilles 7 et 9 sont dans son sous-arbre droit.')
        ],
        contreExemples: [
          { raison: 'compte tous les noeuds', code: teteF + '    if (a == NULL) {\n        return 0;\n    }\n    return 1 + compter_feuilles(a->gauche) + compter_feuilles(a->droit);\n}\n' },
          { raison: 'l’arbre vide compte pour une feuille', code: teteF + '    if (a == NULL) {\n        return 1;\n    }\n    return compter_feuilles(a->gauche) + compter_feuilles(a->droit);\n}\n' },
          { raison: 'test de feuille avec || au lieu de &&', code: teteF + '    if (a == NULL) {\n        return 0;\n    }\n    if (a->gauche == NULL || a->droit == NULL) {\n        return 1;\n    }\n    return compter_feuilles(a->gauche) + compter_feuilles(a->droit);\n}\n' },
          { raison: 'ne descend qu’à gauche', code: teteF + '    if (a == NULL) {\n        return 0;\n    }\n    if (a->gauche == NULL && a->droit == NULL) {\n        return 1;\n    }\n    return compter_feuilles(a->gauche);\n}\n' }
        ],
        explication: 'Votre fonction donne le bon nombre de feuilles sur les cinq arbres, y compris le vide et celui dont la racine n’a qu’un fils.',
        acquis: ['Parcourir tout un arbre récursivement', 'Distinguer feuille, noeud interne et arbre vide', 'Calculer taille et hauteur en O(n)']
      });
    },

    /* ------------------------------------------------------------ chapitre 5 */
    suppression: function () {
      Socle.Labo.mount($('#labo'), {
        titre: 'Supprimer dans l’arbre exemple',
        intro: 'Chaque bouton ajoute une ligne au programme, rejoué dans la simulation.',
        notion: N, source: 'code/05-labo.c',
        avant: ENTETE + '\nint main(void)\n{\n    Noeud *racine = NULL;\n' + EXEMPLE,
        apres: FIN,
        champs: [{ nom: 'v', titre: 'Clé', valeur: 8, min: -99, max: 99 }],
        operations: [
          { titre: 'Supprimer', icone: 'trash', code: 'supprimer(&racine, {v});' },
          { titre: 'Insérer', icone: 'plus', code: 'inserer(&racine, {v});' }
        ],
        pret: 'L’arbre exemple est construit : 9 clés, racine 8, hauteur 3.',
        etat: etatArbre
      });

      Socle.Defi.mount($('#defi'), {
        notion: N, reponse: '10',
        retours: {
          '7': '7 est le <strong>prédécesseur</strong> de 8 (le maximum du sous-arbre gauche). La méthode est valable, mais le cours utilise le successeur : le minimum du sous-arbre droit.',
          '13': '13 n’est pas le minimum du sous-arbre droit : partez de 10 et descendez à gauche. 10 n’a pas de fils gauche, donc le minimum est 10 lui-même.',
          '14': '14 est le fils de 10, qui remonte d’un cran une fois 10 retiré. Mais c’est la clé 10 qui a été recopiée dans la racine.',
          '3': 'Faire remonter le fils gauche ne marche pas quand le noeud a deux fils : il faudrait raccrocher tout le sous-arbre droit quelque part. Le cas 3 utilise le successeur.'
        },
        programme: ENTETE + '\nint main(void)\n{\n    Noeud *racine = NULL;\n' + EXEMPLE +
          '    supprimer(&racine, 8);              /* la racine a deux fils */\n    afficher_infixe(racine);\n    printf("%d\\n", racine->cle);        /* le successeur de 8 */\n' + FIN,
        explication: 'Le successeur de 8 est le minimum du sous-arbre droit, 10 : il est recopié dans la racine, puis l’ancien noeud 10 est remplacé par son fils 14.',
        acquis: ['Reconnaître les trois cas de suppression', 'Trouver le successeur d’une clé', 'Relier avant de libérer']
      });
    },

    /* ------------------------------------------------------------ chapitre 6 */
    final: function () {
      Socle.Defi.mount($('#exo-chaine'), {
        notion: N, reponse: '1000',
        retours: {
          '999': '999 est la hauteur : elle compte les arêtes. La recherche fait un test d’égalité par <strong>noeud</strong> visité, et le chemin de 1 à 1000 en contient 1000.',
          '10': '10 tests suffiraient dans l’arbre construit « par milieux ». Ici les clés arrivent dans l’ordre croissant : l’arbre est une chaîne.',
          '9': '9 est la hauteur de l’arbre « par milieux ». Ici les clés arrivent dans l’ordre croissant : l’arbre est une chaîne.',
          '1': 'Ce serait le cas si 1000 était à la racine ; mais la racine est la première clé insérée, 1.'
        },
        explication: 'L’arbre est une chaîne de 1000 noeuds : la recherche de 1000 les visite tous, soit 1000 tests d’égalité.'
      });

      var teteA = ENTETE_BOOL + '\nbool est_abr(Noeud *a, int borne_inf, int borne_sup)\n{\n';
      var appel = '    printf("%d\\n", est_abr(racine, -1000, 1000));\n    liberer_arbre(&racine);\n';
      Socle.Defi.mount($('#defi'), {
        notion: N, fonction: 'est_abr',
        cas: [
          { nom: 'arbre vide', sortie: '1', aide: 'Ce cas appelle la fonction sur NULL : l’arbre vide est un ABR.',
            suite: suite('    Noeud *racine = NULL;\n' + appel) },
          { nom: 'arbre exemple', sortie: '1', aide: 'Ce cas utilise l’arbre exemple, construit par inserer : c’est un ABR, la fonction doit renvoyer 1.',
            suite: suite('    Noeud *racine = NULL;\n' + EXEMPLE + appel) },
          { nom: '9 caché à gauche de 8', sortie: '0', aide: 'Ce cas utilise 8, avec 3 à gauche et 9 à droite de 3. Chaque lien parent-fils est bien ordonné, mais 9 &gt; 8 est dans le sous-arbre gauche de 8 : la contrainte de 8 doit atteindre ses petits-enfants de gauche.',
            suite: suite('    Noeud *sous_arbre = nouveau_noeud(3);\n    sous_arbre->droit = nouveau_noeud(9);\n    Noeud *racine = nouveau_noeud(8);\n    racine->gauche = sous_arbre;\n' + appel) },
          { nom: '5 caché à droite de 8', sortie: '0', aide: 'Ce cas utilise 8, avec 12 à droite et 5 à gauche de 12. Chaque lien est bien ordonné, mais 5 &lt; 8 est dans le sous-arbre droit de 8 : la contrainte de 8 doit atteindre ses petits-enfants de droite.',
            suite: suite('    Noeud *sous_arbre = nouveau_noeud(12);\n    sous_arbre->gauche = nouveau_noeud(5);\n    Noeud *racine = nouveau_noeud(8);\n    racine->droit = sous_arbre;\n' + appel) },
          { nom: 'doublon', sortie: '0', aide: 'Ce cas utilise 5 avec un fils gauche 5. Les clés doivent être distinctes : les inégalités sont strictes.',
            suite: suite('    Noeud *racine = nouveau_noeud(5);\n    racine->gauche = nouveau_noeud(5);\n' + appel) }
        ],
        contreExemples: [
          { raison: 'test local : chaque noeud comparé à ses seuls fils', code: teteA + '    if (a == NULL) {\n        return true;\n    }\n    if (a->gauche != NULL && a->gauche->cle >= a->cle) {\n        return false;\n    }\n    if (a->droit != NULL && a->droit->cle <= a->cle) {\n        return false;\n    }\n    return est_abr(a->gauche, borne_inf, borne_sup) && est_abr(a->droit, borne_inf, borne_sup);\n}\n' },
          { raison: 'borne supérieure non resserrée à gauche', code: teteA + '    if (a == NULL) {\n        return true;\n    }\n    if (a->cle <= borne_inf || a->cle >= borne_sup) {\n        return false;\n    }\n    if (a->gauche != NULL && a->gauche->cle >= a->cle) {\n        return false;\n    }\n    return est_abr(a->gauche, borne_inf, borne_sup) && est_abr(a->droit, a->cle, borne_sup);\n}\n' },
          { raison: 'borne inférieure non resserrée à droite', code: teteA + '    if (a == NULL) {\n        return true;\n    }\n    if (a->cle <= borne_inf || a->cle >= borne_sup) {\n        return false;\n    }\n    if (a->droit != NULL && a->droit->cle <= a->cle) {\n        return false;\n    }\n    return est_abr(a->gauche, borne_inf, a->cle) && est_abr(a->droit, borne_inf, borne_sup);\n}\n' },
          { raison: 'inégalités larges : doublon accepté', code: teteA + '    if (a == NULL) {\n        return true;\n    }\n    if (a->cle < borne_inf || a->cle > borne_sup) {\n        return false;\n    }\n    return est_abr(a->gauche, borne_inf, a->cle) && est_abr(a->droit, a->cle, borne_sup);\n}\n' },
          { raison: 'bornes échangées entre les deux côtés', code: teteA + '    if (a == NULL) {\n        return true;\n    }\n    if (a->cle <= borne_inf || a->cle >= borne_sup) {\n        return false;\n    }\n    return est_abr(a->gauche, a->cle, borne_sup) && est_abr(a->droit, borne_inf, a->cle);\n}\n' }
        ],
        explication: 'Votre fonction accepte l’arbre vide et l’arbre exemple, et refuse les deux clés cachées et le doublon : les contraintes des ancêtres descendent bien des deux côtés.',
        acquis: ['Vérifier l’invariant d’ABR sur tout l’arbre', 'Transmettre des contraintes par des paramètres', 'Relier la hauteur au coût des opérations']
      });
    }
  };

  var page = $('[data-chapitre]');
  var f = page && chapitres[page.getAttribute('data-chapitre')];
  if (f) f();
})();
