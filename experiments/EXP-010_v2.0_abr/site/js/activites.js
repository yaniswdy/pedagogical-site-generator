/* Montage des activités, chapitre par chapitre. Les énoncés, indices et corrections sont dans les pages. */
(function () {
  'use strict';
  var N = window.Notion, $ = function (s) { return document.querySelector(s); };

  /* ---------- morceaux de programmes ---------- */
  var TETE = '#include <stdio.h>\n#include "abr.h"\n\nint main(void)\n{\n    Noeud *racine = NULL;\n';
  function inserts(nom, cles) { return cles.map(function (k) { return '    inserer(&' + nom + ', ' + k + ');\n'; }).join(''); }
  var COURS = [8, 3, 10, 1, 6, 14, 4, 7, 13];
  var FIN_DETRUIRE = '    detruire(&racine);\n    return 0;\n}\n';
  function main(corps) { return '\nint main(void)\n{\n' + corps + '    return 0;\n}\n'; }
  function imprimer(expr) { return '    printf("%d\\n", ' + expr + ');\n'; }

  /* ---------- lecture de l'état simulé ---------- */
  function variable(e, nom) { return e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0]; }
  function arbre(e, nom) {
    var objets = {}, v = variable(e, nom);
    e.tas.forEach(function (t) { if (t.type === 'Noeud' && !t.libere) objets[t.id] = t.champs; });
    function cible(p) { return p && p.vers !== undefined && objets[p.vers] && !p.libere ? p.vers : null; }
    function cles(id, vus) { if (id === null || vus[id]) return []; vus[id] = 1; var c = objets[id]; return cles(cible(c.gauche), vus).concat([c.cle], cles(cible(c.droit), vus)); }
    function h(id, p) { if (id === null || p > 50) return -1; var c = objets[id]; return 1 + Math.max(h(cible(c.gauche), p + 1), h(cible(c.droit), p + 1)); }
    var r = v ? cible(v.valeur) : null;
    return { racine: r === null ? null : objets[r].cle, cles: cles(r, {}), hauteur: h(r, 0), vivants: Object.keys(objets).length };
  }
  function etatArbre(e) {
    var a = arbre(e, 'racine');
    return [['Racine', a.racine === null ? 'NULL' : String(a.racine)], ['Taille', String(a.cles.length)], ['Hauteur', String(a.hauteur)]];
  }
  function sansFuite(e) {
    var n = e.tas.filter(function (t) { return t.type === 'Noeud' && !t.libere; }).length;
    return n ? ['À la fin du programme, après <code>detruire</code>, ' + n + ' nœud' + (n > 1 ? 's restent' : ' reste') + ' en mémoire sans être libéré' + (n > 1 ? 's' : '') + ' : votre fonction a détaché un nœud de l’arbre sans appeler <code>free</code>. C’est une fuite de mémoire.'] : [];
  }

  var chapitres = {
    /* ===== 1. Définition ===== */
    definition: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#defi'), {
        reponse: '3',
        retours: {
          '4': 'Vous avez sans doute compté 10 ou 14. Les clés sont distinctes et les inégalités strictes : 10 et 14 sont déjà dans l’arbre.',
          '5': 'Vous avez compté de 10 à 14 inclus. Mais 10 et 14 sont déjà dans l’arbre, et les clés sont distinctes.',
          '13': 'Vous n’avez regardé que le parent 14 (clés de 1 à 13). Mais le nœud est aussi dans le sous-arbre droit de 10 : il doit être plus grand que 10.',
          '2': 'Une valeur manque. Listez les entiers strictement compris entre les deux bornes.'
        },
        explication: 'Le nœud est à gauche de 14 (donc &lt; 14) et dans le sous-arbre droit de 10 et de 8 (donc &gt; 10). Seuls 11, 12 et 13 conviennent.',
        acquis: ['Vérifier la propriété d’ABR sur tous les ancêtres d’un nœud, pas seulement son parent']
      });
    },

    /* ===== 2. Recherche ===== */
    recherche: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Labo.mount($('#labo'), {
        titre: 'Chercher dans l’arbre du cours', intro: 'Choisissez une clé, puis cherchez-la : l’explication donne le chemin suivi depuis la racine.',
        notion: N, simulateur: sim, source: 'code/02-labo.c',
        avant: TETE + inserts('racine', COURS), apres: FIN_DETRUIRE,
        champs: [{ nom: 'v', titre: 'Clé', valeur: 7, min: -99, max: 99 }],
        operations: [
          { titre: 'Chercher', icone: 'eye', code: 'printf("%d\\n", contient(racine, {v}));' },
          { titre: 'Minimum', icone: 'down', code: 'printf("%d\\n", minimum(racine));' },
          { titre: 'Maximum', icone: 'up', code: 'printf("%d\\n", maximum(racine));' }
        ],
        pret: 'L’arbre du cours est construit. Cherchez 7, puis 5, puis 13.', etat: etatArbre
      });
      Socle.Defi.mount($('#defi'), {
        notion: N.reduite(['inserer', 'detruire'], ['si', 'boucles', 'fonctions']),
        fonction: 'appartient', exigences: ['recursive'],
        contreExemples: [{ raison: 'version itérative : juste, mais pas récursive', code: '#include <stdio.h>\n#include <stdbool.h>\n#include "abr.h"\n\nbool appartient(Noeud *a, int cle)\n{\n    while (a != NULL) {\n        if (cle == a->cle) {\n            return true;\n        }\n        if (cle < a->cle) {\n            a = a->gauche;\n        } else {\n            a = a->droit;\n        }\n    }\n    return false;\n}\n' }],
        cas: [
          { nom: 'arbre vide', suite: main('    Noeud *vide = NULL;\n' + imprimer('appartient(vide, 5)')), sortie: '0' },
          { nom: 'clés présentes 8, 13, 1', suite: main('    Noeud *racine = NULL;\n' + inserts('racine', COURS) + imprimer('appartient(racine, 8)') + imprimer('appartient(racine, 13)') + imprimer('appartient(racine, 1)') + '    detruire(&racine);\n'), sortie: '1\n1\n1',
            aide: 'Une clé présente doit donner 1. Vérifiez la comparaison avec <code>a-&gt;cle</code> et le côté où vous descendez.' },
          { nom: 'clés absentes 5, 15, 0', suite: main('    Noeud *racine = NULL;\n' + inserts('racine', COURS) + imprimer('appartient(racine, 5)') + imprimer('appartient(racine, 15)') + imprimer('appartient(racine, 0)') + '    detruire(&racine);\n'), sortie: '0\n0\n0',
            aide: 'Une clé absente mène toujours à <code>NULL</code> : c’est votre cas d’arrêt « non trouvé ».' }
        ],
        explication: 'Votre fonction donne les bonnes réponses sur l’arbre vide, sur trois clés présentes et sur trois clés absentes, et elle s’appelle elle-même.',
        acquis: ['Écrire une recherche récursive dans un ABR', 'Traiter l’arbre vide comme cas d’arrêt']
      });
    },

    /* ===== 3. Insertion ===== */
    insertion: function () {
      Socle.Labo.mount($('#labo'), {
        titre: 'Construire un ABR clé par clé', intro: 'Insérez des clés et observez où chacune s’accroche. Essayez les mêmes clés dans un autre ordre.',
        notion: N, source: 'code/03-labo.c',
        avant: TETE, apres: FIN_DETRUIRE,
        champs: [{ nom: 'v', titre: 'Clé', valeur: 8, min: -99, max: 99 }],
        operations: [
          { titre: 'Insérer', icone: 'plus', code: 'inserer(&racine, {v});' },
          { titre: 'Afficher la hauteur', icone: 'info', code: 'printf("%d\\n", hauteur(racine));' },
          { titre: 'Tout libérer', icone: 'trash', code: 'detruire(&racine);' }
        ],
        pret: 'L’arbre est vide : racine vaut NULL.', etat: etatArbre
      });
      Socle.Defi.mount($('#exo-ordre'), {
        notion: N, avant: TETE,
        appels: [{ code: 'inserer(&racine, {v});' }],
        champs: [{ nom: 'v', titre: 'Clé', valeur: 4 }], max: 7,
        cible: ['clés 1 à 7', 'hauteur 2'],
        verifier: function (e) {
          var a = arbre(e, 'racine'), l = [], hors = a.cles.filter(function (k) { return k < 1 || k > 7; });
          if (hors.length) l.push('La clé ' + hors[0] + ' n’est pas entre 1 et 7.');
          var manque = [1, 2, 3, 4, 5, 6, 7].filter(function (k) { return a.cles.indexOf(k) < 0; });
          if (manque.length) l.push('Il manque ' + (manque.length > 1 ? 'les clés ' : 'la clé ') + manque.join(', ') + '. Une clé insérée deux fois est refusée par <code>inserer</code> : elle ne compte qu’une fois.');
          if (!l.length && a.hauteur !== 2) l.push('L’arbre a la hauteur ' + a.hauteur + ', pas 2. La première clé insérée reste la racine pour toujours : laquelle partage les autres en deux groupes de 3 ?');
          return l;
        },
        explication: 'Les sept clés sont dans l’arbre et sa hauteur vaut 2 : c’est la plus petite hauteur possible pour 7 nœuds.'
      });
      Socle.Defi.mount($('#defi'), {
        notion: N.reduite(['taille', 'hauteur', 'detruire'], ['si', 'fonctions', 'memoire']),
        cas: [
          { nom: 'un seul nœud', suite: main('    Noeud *r1 = NULL;\n    r1 = ajouter(r1, 5);\n' + imprimer('r1->cle') + imprimer('taille(r1)') + '    detruire(&r1);\n'), sortie: '5\n1',
            aide: 'Sur l’arbre vide, <code>ajouter</code> doit allouer un nœud et renvoyer son adresse.' },
          { nom: 'forme de l’arbre (8, 3, 10, 6)', suite: main('    Noeud *r2 = NULL;\n    r2 = ajouter(r2, 8);\n    r2 = ajouter(r2, 3);\n    r2 = ajouter(r2, 10);\n    r2 = ajouter(r2, 6);\n' + imprimer('r2->gauche->droit->cle') + imprimer('r2->droit->cle') + imprimer('taille(r2)') + '    detruire(&r2);\n'), sortie: '6\n10\n4',
            aide: 'Après l’appel récursif, il faut raccrocher le résultat : <code>a-&gt;gauche = ajouter(a-&gt;gauche, cle);</code>.' },
          { nom: 'doublons (8, 3, 8, 3)', suite: main('    Noeud *r3 = NULL;\n    r3 = ajouter(r3, 8);\n    r3 = ajouter(r3, 3);\n    r3 = ajouter(r3, 8);\n    r3 = ajouter(r3, 3);\n' + imprimer('taille(r3)') + imprimer('hauteur(r3)') + '    detruire(&r3);\n'), sortie: '2\n1',
            aide: 'Une clé déjà présente ne doit rien ajouter : l’arbre est renvoyé tel quel.' }
        ],
        explication: 'Sur ces trois essais, votre fonction crée la racine d’un arbre vide, place chaque clé du bon côté et ignore les doublons.',
        acquis: ['Insérer dans un ABR en renvoyant la nouvelle racine', 'Raccrocher le résultat d’un appel récursif', 'Refuser les doublons']
      });
    },

    /* ===== 4. Parcours ===== */
    parcours: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#defi'), {
        notion: N.reduite(['inserer', 'detruire'], ['si', 'fonctions']),
        cas: [
          { nom: 'arbre vide', suite: main('    Noeud *r1 = NULL;\n' + imprimer('nb_feuilles(r1)')), sortie: '0',
            aide: 'L’arbre vide n’a aucune feuille : ce n’est pas une feuille lui-même.' },
          { nom: 'un seul nœud', suite: main('    Noeud *r2 = NULL;\n    inserer(&r2, 5);\n' + imprimer('nb_feuilles(r2)') + '    detruire(&r2);\n'), sortie: '1',
            aide: 'Un nœud sans enfant est une feuille : il faut le reconnaître avant de descendre.' },
          { nom: 'arbre du cours', suite: main('    Noeud *r3 = NULL;\n' + inserts('r3', COURS) + imprimer('nb_feuilles(r3)') + '    detruire(&r3);\n'), sortie: '4' },
          { nom: 'peigne 1, 2, 3, 4', suite: main('    Noeud *r4 = NULL;\n' + inserts('r4', [1, 2, 3, 4]) + imprimer('nb_feuilles(r4)') + '    detruire(&r4);\n'), sortie: '1',
            aide: 'Un nœud qui n’a qu’un enfant n’est pas une feuille.' }
        ],
        explication: 'Votre fonction compte correctement les feuilles sur l’arbre vide, un nœud seul, l’arbre du cours (1, 4, 7 et 13) et un peigne.',
        acquis: ['Écrire une fonction récursive qui parcourt tout l’arbre', 'Distinguer l’arbre vide d’une feuille']
      });
    },

    /* ===== 5. Suppression ===== */
    suppression: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Labo.mount($('#labo'), {
        titre: 'Supprimer dans l’arbre du cours', intro: 'Supprimez une feuille (1), un nœud à un enfant (14), puis un nœud à deux enfants (3 ou 8).',
        notion: N, simulateur: sim, source: 'code/05-labo.c',
        avant: TETE + inserts('racine', COURS), apres: FIN_DETRUIRE,
        champs: [{ nom: 'v', titre: 'Clé', valeur: 3, min: -99, max: 99 }],
        operations: [
          { titre: 'Supprimer', icone: 'trash', code: 'supprimer(&racine, {v});' },
          { titre: 'Insérer', icone: 'plus', code: 'inserer(&racine, {v});' },
          { titre: 'Afficher (infixe)', icone: 'eye', code: 'afficher_infixe(racine);' }
        ],
        pret: 'L’arbre du cours est construit. Commencez par supprimer 3.', etat: etatArbre
      });
      var base = '    Noeud *r2 = NULL;\n' + inserts('r2', COURS);
      Socle.Defi.mount($('#defi'), {
        notion: N.reduite(['inserer', 'minimum', 'taille', 'detruire'], ['si', 'fonctions', 'memoire']),
        cas: [
          { nom: 'arbre vide', suite: main('    Noeud *r1 = NULL;\n    r1 = supprimer_min(r1);\n' + imprimer('r1 == NULL')), sortie: '1', verifier: sansFuite },
          { nom: 'minimum en feuille', suite: main(base + '    r2 = supprimer_min(r2);\n' + imprimer('minimum(r2)') + imprimer('taille(r2)') + '    detruire(&r2);\n'), sortie: '3\n8', verifier: sansFuite,
            aide: 'Le minimum est le nœud le plus à gauche : descendez tant que <code>a-&gt;gauche</code> n’est pas <code>NULL</code>.' },
          { nom: 'la racine est le minimum (5, 9, 7)', suite: main('    Noeud *r3 = NULL;\n' + inserts('r3', [5, 9, 7]) + '    r3 = supprimer_min(r3);\n' + imprimer('r3->cle') + imprimer('minimum(r3)') + imprimer('taille(r3)') + '    detruire(&r3);\n'), sortie: '9\n7\n2', verifier: sansFuite,
            aide: 'Si le minimum a un enfant droit, cet enfant prend sa place : renvoyez-le.' }
        ],
        explication: 'Sur ces trois essais, votre fonction retire le minimum, raccroche son enfant droit et libère le nœud retiré : aucun nœud ne reste en mémoire à la fin.',
        acquis: ['Supprimer le minimum d’un ABR', 'Raccrocher un sous-arbre à la place d’un nœud', 'Libérer le nœud retiré']
      });
    },

    /* ===== 6. Complexité et défi final ===== */
    final: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      var creer = '\nNoeud *creer(int cle, Noeud *g, Noeud *d)\n{\n    Noeud *n = malloc(sizeof(Noeud));\n    n->cle = cle;\n    n->gauche = g;\n    n->droit = d;\n    return n;\n}\n';
      function avecCreer(corps) { return creer + main(corps); }
      Socle.Defi.mount($('#defi'), {
        notion: N.reduite(['inserer', 'detruire'], ['si', 'fonctions', 'memoire']),
        cas: [
          { nom: 'arbre vide', suite: avecCreer(imprimer('est_abr(NULL, -1000, 1000)')), sortie: '1',
            aide: 'L’arbre vide est un ABR.' },
          { nom: 'ABR construit par inserer', suite: avecCreer('    Noeud *r = NULL;\n' + inserts('r', [8, 3, 10, 1, 6, 14]) + imprimer('est_abr(r, -1000, 1000)') + '    detruire(&r);\n'), sortie: '1' },
          { nom: 'piège : 9 sous le 3', suite: avecCreer('    Noeud *f1 = creer(1, NULL, NULL);\n    Noeud *f9 = creer(9, NULL, NULL);\n    Noeud *g = creer(3, f1, f9);\n    Noeud *d = creer(10, NULL, NULL);\n    Noeud *a = creer(8, g, d);\n' + imprimer('est_abr(a, -1000, 1000)') + '    detruire(&a);\n'), sortie: '0',
            aide: 'Chaque nœud respecte son parent, mais 9 est dans le sous-arbre gauche de 8. Une comparaison avec les seuls enfants ne suffit pas : transmettez des bornes.' },
          { nom: 'doublon : 5 sous 5', suite: avecCreer('    Noeud *x = creer(5, NULL, NULL);\n    Noeud *b = creer(5, x, NULL);\n' + imprimer('est_abr(b, -1000, 1000)') + '    detruire(&b);\n'), sortie: '0',
            aide: 'Les clés sont distinctes : les inégalités sont strictes.' },
          { nom: 'enfant mal placé : 12 à gauche de 8', suite: avecCreer('    Noeud *y = creer(12, NULL, NULL);\n    Noeud *c = creer(8, y, NULL);\n' + imprimer('est_abr(c, -1000, 1000)') + '    detruire(&c);\n'), sortie: '0' }
        ],
        explication: 'Votre fonction accepte l’arbre vide et un ABR construit par insertion, et refuse les trois arbres faux, y compris le piège où seule une comparaison avec un ancêtre éloigné révèle l’erreur.',
        acquis: ['Vérifier l’invariant d’ABR avec des bornes transmises', 'Déjouer le piège de la vérification locale', 'Mobiliser récursivité, pointeurs et invariant ensemble']
      });
    }
  };
  var f = chapitres[$('[data-chapitre]').getAttribute('data-chapitre')]; if (f) f();
})();
