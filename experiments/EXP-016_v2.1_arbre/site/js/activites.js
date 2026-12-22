/* Montage des activités de chaque chapitre. Les énoncés, indices et corrections sont dans les pages. */
(function () {
  'use strict';
  var N = window.Notion, $ = function (s) { return document.querySelector(s); };
  var ENTETE = '#include <stdio.h>\n#include <stdlib.h>\n#include "arbre.h"\n\nint main(void)\n{\n';

  /* ---------- accès à l'état simulé ---------- */
  function variable(e, nom) { return e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0]; }
  function objet(e, p) {
    if (!p || p.vers === undefined) return null;
    return e.tas.filter(function (o) { return o.id === p.vers; })[0] || null;
  }
  /* notation valeur(gauche,droite) ; « . » pour NULL */
  function forme(e, p, prof) {
    if (p === null) return '.';
    if (p === undefined) return '?';
    var o = objet(e, p);
    if (!o || o.libere || (prof || 0) > 30) return '!';
    var v = o.champs.valeur === undefined ? '?' : String(o.champs.valeur), g = o.champs.gauche, d = o.champs.droite;
    if (g === null && d === null) return v;
    return v + '(' + forme(e, g, (prof || 0) + 1) + ',' + forme(e, d, (prof || 0) + 1) + ')';
  }
  function accessibles(e, p, vus) {
    var o = objet(e, p); if (!o || vus[o.id]) return 0;
    vus[o.id] = true;
    return 1 + accessibles(e, o.champs.gauche, vus) + accessibles(e, o.champs.droite, vus);
  }
  function vivants(e) { return e.tas.filter(function (o) { return o.type === 'Noeud' && !o.libere; }).length; }

  /* ---------- programmes de test : construction d'un arbre [v, g, d] ---------- */
  /* chaque nœud est créé dans sa propre variable, puis accroché à son parent */
  function construire(nom, a) {
    var l = [], k = 0;
    function rec(parent, x) {
      [['gauche', x[1]], ['droite', x[2]]].forEach(function (c) {
        if (!c[1]) return;
        var v = 'n' + (++k);
        l.push('    Noeud *' + v + ' = nouveau_noeud(' + c[1][0] + ');');
        l.push('    ' + parent + '->' + c[0] + ' = ' + v + ';');
        rec(v, c[1]);
      });
    }
    l.push('    Noeud *' + nom + ' = nouveau_noeud(' + a[0] + ');');
    rec(nom, a);
    return l.join('\n') + '\n';
  }
  function suite(corps) { return '\nint main(void)\n{\n' + corps + '    return 0;\n}\n'; }
  function cas(nom, arbre, fonction, etiquette, sortie, aide, extra) {
    var appel = arbre ? fonction + '(a' + (extra || '') + ')' : fonction + '(NULL' + (extra || '') + ')';
    return { nom: nom, suite: suite((arbre ? construire('a', arbre) : '') + '    printf("' + etiquette + ' : %d\\n", ' + appel + ');\n'), sortie: etiquette + ' : ' + sortie, aide: aide };
  }
  function parInsertion(valeurs, fonction, etiquette, sortie, nom, aide) {
    var c = '    Noeud *a = NULL;\n' + valeurs.map(function (v) { return '    inserer(&a, ' + v + ');\n'; }).join('');
    return { nom: nom, suite: suite(c + '    printf("' + etiquette + ' : %d\\n", ' + fonction + '(a));\n'), sortie: etiquette + ' : ' + sortie, aide: aide };
  }
  function lireDepart(sel) { return $(sel).textContent; }

  var T1 = [1, [2, [4], [5]], [3, null, [6]]];

  var chapitres = {
    /* ---------------- chapitre 1 ---------------- */
    vocabulaire: function () {
      Socle.Defi.mount($('#exo-feuilles'), {
        reponse: '3',
        retours: {
          '7': 'Vous avez compté tous les nœuds. Une feuille est un nœud <em>sans aucun enfant</em>.',
          '4': 'Un nœud avec un seul enfant (comme 9) n’est pas une feuille : il a encore un fils.',
          '2': 'Il en manque une : regardez aussi le bas de la branche droite.'
        },
        explication: 'Les feuilles sont 3, 8 et 25 : ce sont les seuls nœuds sans enfant. 9 a un fils gauche, ce n’est donc pas une feuille.'
      });
      Socle.Defi.mount($('#defi'), {
        reponse: '4',
        retours: {
          '3': '3, c’est le nombre d’<em>arêtes</em> du plus long chemin, ou la profondeur de 8. Avec la convention de ce cours, la hauteur compte les <em>nœuds</em> du plus long chemin de la racine à une feuille.',
          '7': '7 est le nombre de nœuds (la taille), pas la hauteur.',
          '2': 'Le plus long chemin ne passe pas par 3 ou 25 : il descend jusqu’à 8.'
        },
        explication: 'Le plus long chemin de la racine à une feuille est 12 → 7 → 9 → 8 : il contient 4 nœuds, la hauteur vaut 4.',
        acquis: ['nommer racine, feuilles, nœuds internes', 'distinguer profondeur, hauteur et taille', 'appliquer une convention de hauteur']
      });
    },

    /* ---------------- chapitre 2 ---------------- */
    representation: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        avant: '#include <stdlib.h>\n#include "arbre.h"\n\nint main(void)\n{\n    Noeud *racine = NULL;\n    Noeud *n = NULL;\n',
        apres: '    return 0;\n}\n',
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 5, min: -99, max: 99 }],
        appels: [
          { code: 'racine = nouveau_noeud({v});' },
          { code: 'n = nouveau_noeud({v});' },
          { code: 'racine->gauche = n;' },
          { code: 'racine->droite = n;' },
          { code: 'racine->gauche->gauche = n;' },
          { code: 'racine->gauche->droite = n;' },
          { code: 'racine->droite->gauche = n;' },
          { code: 'racine->droite->droite = n;' }
        ],
        max: 8,
        cible: ['5(2,9(7,.))'],
        verifier: function (e) {
          var r = variable(e, 'racine'), f = forme(e, r.valeur), l = [];
          if (r.valeur === null) return ['`racine` vaut encore `NULL` : l’arbre est vide. Commencez par créer la racine avec <code>racine = nouveau_noeud(5);</code>.'];
          if (f !== '5(2,9(7,.))') l.push('Vous obtenez <code>' + f + '</code> au lieu de <code>5(2,9(7,.))</code> (notation valeur(gauche,droite), « . » pour <code>NULL</code>). Comparez nœud par nœud : la racine, puis son fils gauche, puis son fils droit.');
          var refs = {};
          e.tas.forEach(function (o) { if (o.type === 'Noeud' && !o.libere) ['gauche', 'droite'].forEach(function (c) { var p = o.champs[c]; if (p && p.vers !== undefined) refs[p.vers] = (refs[p.vers] || 0) + 1; }); });
          if (Object.keys(refs).some(function (id) { return refs[id] > 1; })) l.push('Un même nœud est accroché à deux places : <code>n</code> a été affecté à deux champs sans créer de nouveau nœud entre-temps. Un nœud d’arbre n’a qu’un seul parent.');
          var nb = vivants(e), acc = accessibles(e, r.valeur, {});
          if (nb > acc) l.push((nb - acc) + ' nœud(s) créé(s) ne sont plus accessibles depuis <code>racine</code> : un pointeur a été écrasé par un second <code>nouveau_noeud</code>. C’est une fuite de mémoire : ce nœud ne pourra plus jamais être libéré.');
          return l;
        },
        explication: 'Chaque <code>nouveau_noeud</code> crée une feuille ; l’affecter à un champ <code>gauche</code> ou <code>droite</code> l’accroche sous son parent. Le parent doit exister avant d’y accrocher un enfant.',
        acquis: ['représenter un arbre binaire par des nœuds chaînés', 'accrocher un nœud sous son parent', 'éviter un accès par un pointeur NULL']
      });
    },

    /* ---------------- chapitre 3 ---------------- */
    parcours: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#exo-appels'), {
        reponse: '13',
        retours: {
          '6': 'Il y a bien 6 appels sur des nœuds, mais chaque appel sur une feuille appelle encore la fonction deux fois avec <code>NULL</code>. Ces appels comptent aussi.',
          '12': 'Presque : n’oubliez pas le premier appel, sur la racine.',
          '7': 'Les appels avec <code>NULL</code> sont plus nombreux que ceux d’une seule branche : comptez les champs <code>NULL</code> de tous les nœuds.'
        },
        explication: '6 appels sur les nœuds, et 7 appels sur <code>NULL</code> (un arbre binaire à n nœuds a n + 1 pointeurs <code>NULL</code>) : 2 × 6 + 1 = 13.'
      });
      var corr = lireDepart('#defi .lx-correction pre');
      Socle.Defi.mount($('#defi'), {
        notion: N,
        reponse: '2 4 8 5 9 7',
        programme: corr,
        retours: {
          '7 4 2 9 8 5': 'C’est l’ordre <strong>préfixe</strong> : le nœud est affiché avant ses sous-arbres. En suffixe, il passe après.',
          '4 2 7 8 9 5': 'C’est l’ordre <strong>infixe</strong> : le nœud est entre ses deux sous-arbres.',
          '7 4 9 2 8 5': 'C’est le parcours <strong>en largeur</strong>, niveau par niveau.',
          '5 8 9 2 4 7': 'C’est l’ordre préfixe lu à l’envers. Le suffixe n’est pas le préfixe inversé : il visite quand même le sous-arbre gauche avant le droit.'
        },
        explication: 'En suffixe, chaque nœud est affiché après ses deux sous-arbres : 2, puis 4 ; 8, 5, puis 9 ; et la racine 7 en dernier.',
        acquis: ['dérouler un parcours préfixe, infixe ou suffixe', 'écrire un parcours récursif', 'distinguer parcours en profondeur et en largeur']
      });
    },

    /* ---------------- chapitre 4 ---------------- */
    mesures: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#exo-somme'), {
        notion: N,
        cas: [
          cas('arbre vide', null, 'somme', 'vide', '0', 'Cet essai appelle <code>somme(NULL)</code> : quelle est la somme d’aucune valeur ?'),
          cas('exemple', T1, 'somme', 'exemple', '21', 'Cet essai utilise l’arbre 1(2(4,5),3(.,6)) : toutes les valeurs, des deux côtés, doivent être additionnées.'),
          cas('valeurs négatives', [-3, [5], [-4]], 'somme', 'negatifs', '-2', 'Cet essai utilise l’arbre -3(5,-4).')
        ],
        contreExemples: [
          { raison: 'oublie le sous-arbre droit', code: '#include <stdio.h>\n#include "arbre.h"\n\nint somme(Noeud *a)\n{\n    if (a == NULL) {\n        return 0;\n    }\n    int sg = somme(a->gauche);\n    return a->valeur + sg;\n}\n' },
          { raison: 'compte 1 pour l’arbre vide', code: '#include <stdio.h>\n#include "arbre.h"\n\nint somme(Noeud *a)\n{\n    if (a == NULL) {\n        return 1;\n    }\n    int sg = somme(a->gauche);\n    int sd = somme(a->droite);\n    return a->valeur + sg + sd;\n}\n' }
        ],
        explication: 'Le cas <code>NULL</code> renvoie 0, l’élément neutre de l’addition ; sinon la valeur du nœud s’ajoute aux sommes des deux sous-arbres.'
      });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        fonction: 'nombre_feuilles',
        exigences: ['recursive'],
        cas: [
          cas('arbre vide', null, 'nombre_feuilles', 'vide', '0', 'Cet essai appelle la fonction sur <code>NULL</code> : un arbre vide n’a aucune feuille.'),
          cas('un seul nœud', [1], 'nombre_feuilles', 'seul', '1', 'Cet essai utilise un arbre réduit à sa racine : la racine est alors une feuille.'),
          cas('gauche seul', [1, [2, [4], [5]], null], 'nombre_feuilles', 'gauche seul', '2', 'Cet essai utilise 1(2(4,5),.) : la racine n’a qu’un fils, à gauche. Elle n’est pas une feuille, et ses deux petits-enfants le sont.'),
          cas('droite seul', [1, null, [3, [6], [7]]], 'nombre_feuilles', 'droite seul', '2', 'Cet essai utilise 1(.,3(6,7)) : la racine n’a qu’un fils, à droite.'),
          cas('exemple', T1, 'nombre_feuilles', 'exemple', '3', 'Cet essai utilise 1(2(4,5),3(.,6)) : les feuilles sont 4, 5 et 6.')
        ],
        contreExemples: [
          { raison: 'traite un nœud à un seul enfant comme une feuille', code: '#include <stdio.h>\n#include "arbre.h"\n\nint nombre_feuilles(Noeud *a)\n{\n    if (a == NULL) {\n        return 0;\n    }\n    if (a->gauche == NULL || a->droite == NULL) {\n        return 1;\n    }\n    int fg = nombre_feuilles(a->gauche);\n    int fd = nombre_feuilles(a->droite);\n    return fg + fd;\n}\n' },
          { raison: 'ne regarde que le fils gauche', code: '#include <stdio.h>\n#include "arbre.h"\n\nint nombre_feuilles(Noeud *a)\n{\n    if (a == NULL) {\n        return 0;\n    }\n    if (a->gauche == NULL) {\n        return 1;\n    }\n    int fg = nombre_feuilles(a->gauche);\n    int fd = nombre_feuilles(a->droite);\n    return fg + fd;\n}\n' },
          { raison: 'compte les pointeurs NULL au lieu des feuilles', code: '#include <stdio.h>\n#include "arbre.h"\n\nint nombre_feuilles(Noeud *a)\n{\n    if (a == NULL) {\n        return 1;\n    }\n    int fg = nombre_feuilles(a->gauche);\n    int fd = nombre_feuilles(a->droite);\n    return fg + fd;\n}\n' },
          { raison: 'compte tous les nœuds', code: '#include <stdio.h>\n#include "arbre.h"\n\nint nombre_feuilles(Noeud *a)\n{\n    if (a == NULL) {\n        return 0;\n    }\n    int fg = nombre_feuilles(a->gauche);\n    int fd = nombre_feuilles(a->droite);\n    return 1 + fg + fd;\n}\n' },
          { raison: 'juste, mais nombre_feuilles délègue à une autre fonction et ne s’appelle pas elle-même', code: '#include <stdio.h>\n#include "arbre.h"\n\nint compter(Noeud *a)\n{\n    if (a == NULL) {\n        return 0;\n    }\n    if (a->gauche == NULL && a->droite == NULL) {\n        return 1;\n    }\n    int fg = compter(a->gauche);\n    int fd = compter(a->droite);\n    return fg + fd;\n}\n\nint nombre_feuilles(Noeud *a)\n{\n    return compter(a);\n}\n' }
        ],
        explication: 'Trois cas suffisent : l’arbre vide (0), la feuille (1) et le nœud interne, qui additionne les feuilles de ses deux sous-arbres sans se compter.',
        acquis: ['écrire une fonction récursive sur un arbre', 'distinguer arbre vide, feuille et nœud interne', 'justifier un coût en O(n)']
      });
    },

    /* ---------------- chapitre 5 ---------------- */
    abr: function () {
      var sim = Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Labo.mount($('#labo'), {
        titre: 'Insérer et chercher dans un ABR',
        intro: 'L’arbre de départ est construit par six insertions : 8, 3, 10, 1, 6, 14. Chaque bouton ajoute une instruction au programme, rejoué par la simulation.',
        notion: N, simulateur: sim,
        source: 'code/05-labo.c',
        avant: '#include <stdio.h>\n#include <stdlib.h>\n#include "arbre.h"\n\nint main(void)\n{\n    Noeud *racine = NULL;\n    inserer(&racine, 8);\n    inserer(&racine, 3);\n    inserer(&racine, 10);\n    inserer(&racine, 1);\n    inserer(&racine, 6);\n    inserer(&racine, 14);\n',
        apres: '    liberer_arbre(racine);\n    return 0;\n}\n',
        champs: [{ nom: 'v', titre: 'Valeur', valeur: 7, min: -99, max: 99 }],
        operations: [
          { titre: 'Insérer', icone: 'plus', code: 'inserer(&racine, {v});' },
          { titre: 'Chercher', icone: 'eye', code: 'printf("%d\\n", contient(racine, {v}));' }
        ],
        pret: 'L’ABR 8(3(1,6),10(.,14)) est construit. Choisissez une valeur, puis insérez-la ou cherchez-la.',
        etat: function (e) {
          var r = variable(e, 'racine');
          return [['Nœuds', String(accessibles(e, r.valeur, {}))], ['Arbre', forme(e, r.valeur)]];
        }
      });
      Socle.Defi.mount($('#exo-hauteur'), {
        reponse: '5',
        retours: {
          '3': '3 serait la hauteur d’un arbre <em>équilibré</em> à 5 nœuds. Ici chaque nouvelle valeur est plus grande que toutes les autres : où va-t-elle ?',
          '1': 'Chaque insertion ajoute un nœud sous le précédent : la hauteur augmente à chaque fois.',
          '4': 'Comptez les nœuds du chemin, pas les arêtes : la convention de ce cours donne 1 à une feuille seule.'
        },
        explication: 'Chaque valeur est plus grande que les précédentes : elle descend toujours à droite. L’arbre est une chaîne 1 → 2 → 3 → 4 → 5, de hauteur 5. C’est le cas dégénéré.'
      });
      Socle.Defi.mount($('#defi'), {
        notion: N,
        cas: [
          parInsertion([5], 'minimum', 'seul', '5', 'un seul nœud', 'Cet essai utilise un arbre réduit à sa racine 5 : le minimum est la racine.'),
          parInsertion([8, 3, 10, 1, 6, 14], 'minimum', 'exemple', '1', 'exemple', 'Cet essai utilise l’ABR 8(3(1,6),10(.,14)) : le minimum est au bout de la branche gauche.'),
          parInsertion([4, 9, 6], 'minimum', 'racine minimale', '4', 'racine sans fils gauche', 'Cet essai utilise 4(.,9(6,.)) : la racine n’a pas de fils gauche, c’est donc elle le minimum.'),
          parInsertion([5, 2, 3], 'minimum', 'minimum non feuille', '2', 'minimum qui n’est pas une feuille', 'Cet essai utilise 5(2(.,3),.) : le minimum 2 a un fils droit. Il faut s’arrêter dès qu’il n’y a plus de fils gauche, pas sur une feuille.')
        ],
        contreExemples: [
          { raison: 'descend à droite (cherche le maximum)', code: '#include <stdio.h>\n#include "arbre.h"\n\nint minimum(Noeud *a)\n{\n    while (a->droite != NULL) {\n        a = a->droite;\n    }\n    return a->valeur;\n}\n' },
          { raison: 'descend jusqu’à une feuille', code: '#include <stdio.h>\n#include "arbre.h"\n\nint minimum(Noeud *a)\n{\n    while (a->gauche != NULL || a->droite != NULL) {\n        if (a->gauche != NULL) {\n            a = a->gauche;\n        } else {\n            a = a->droite;\n        }\n    }\n    return a->valeur;\n}\n' },
          { raison: 'ne descend que d’un niveau', code: '#include <stdio.h>\n#include "arbre.h"\n\nint minimum(Noeud *a)\n{\n    if (a->gauche != NULL) {\n        return a->gauche->valeur;\n    }\n    return a->valeur;\n}\n' },
          { raison: 'renvoie toujours la valeur du fils gauche', code: '#include <stdio.h>\n#include "arbre.h"\n\nint minimum(Noeud *a)\n{\n    return a->gauche->valeur;\n}\n' }
        ],
        explication: 'Dans un ABR, toute valeur plus petite que celle d’un nœud est dans son sous-arbre gauche : le minimum est le nœud atteint en descendant à gauche tant que c’est possible, même s’il a un fils droit.',
        acquis: ['utiliser la propriété d’ordre d’un ABR', 'insérer et chercher en O(h)', 'reconnaître un ABR dégénéré']
      });
    },

    /* ---------------- chapitre 6 ---------------- */
    final: function () {
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#exo-ordre'), {
        reponse: 'suffixe',
        retours: {
          'prefixe': 'En préfixe, le nœud serait libéré <em>avant</em> ses enfants : lire ensuite <code>a->gauche</code> utiliserait une mémoire rendue, un comportement indéfini.',
          'infixe': 'En infixe, le nœud est libéré avant son sous-arbre droit : lire <code>a->droite</code> après <code>free(a)</code> est un comportement indéfini.'
        },
        explication: 'Seul l’ordre suffixe libère un nœud après avoir fini d’utiliser ses champs <code>gauche</code> et <code>droite</code>.'
      });
      var D = 'Cet essai ';
      function c6(nom, arbre, etiquette, sortie, aide) { return cas(nom, arbre, 'est_abr_entre', etiquette, sortie, D + aide, ', -1000, 1000'); }
      Socle.Defi.mount($('#defi'), {
        notion: N,
        fonction: 'est_abr_entre',
        exigences: ['recursive'],
        cas: [
          c6('arbre vide', null, 'vide', '1', 'appelle la fonction sur <code>NULL</code> : l’arbre vide est un ABR.'),
          c6('un seul nœud', [5], 'seul', '1', 'utilise un arbre réduit à 5, entre -1000 et 1000.'),
          c6('ABR correct', [8, [3, [1], [6]], [10, null, [14]]], 'abr', '1', 'utilise l’ABR 8(3(1,6),10(.,14)).'),
          c6('faux à gauche', [8, [3, [1], [9]], [10]], 'faux a gauche', '0', 'utilise 8(3(1,9),10) : chaque nœud est bien placé par rapport à son parent, mais 9 est dans le sous-arbre gauche de 8.'),
          c6('faux à droite', [8, [3], [10, [7], [14]]], 'faux a droite', '0', 'utilise 8(3,10(7,14)) : 7 est dans le sous-arbre droit de 8.'),
          c6('doublon à gauche', [8, [8], null], 'doublon a gauche', '0', 'utilise 8(8,.) : ce cours interdit les doublons dans un ABR.'),
          c6('doublon à droite', [8, null, [8]], 'doublon a droite', '0', 'utilise 8(.,8) : ce cours interdit les doublons dans un ABR.')
        ],
        contreExemples: [
          { raison: 'compare seulement chaque nœud à ses enfants', code: '#include <stdio.h>\n#include <stdbool.h>\n#include "arbre.h"\n\nbool est_abr_entre(Noeud *a, int min, int max)\n{\n    if (a == NULL) {\n        return true;\n    }\n    if (a->gauche != NULL && a->gauche->valeur >= a->valeur) {\n        return false;\n    }\n    if (a->droite != NULL && a->droite->valeur <= a->valeur) {\n        return false;\n    }\n    if (!est_abr_entre(a->gauche, min, max)) {\n        return false;\n    }\n    return est_abr_entre(a->droite, min, max);\n}\n' },
          { raison: 'ne resserre pas les bornes', code: '#include <stdio.h>\n#include <stdbool.h>\n#include "arbre.h"\n\nbool est_abr_entre(Noeud *a, int min, int max)\n{\n    if (a == NULL) {\n        return true;\n    }\n    if (a->valeur <= min || a->valeur >= max) {\n        return false;\n    }\n    if (!est_abr_entre(a->gauche, min, max)) {\n        return false;\n    }\n    return est_abr_entre(a->droite, min, max);\n}\n' },
          { raison: 'accepte les doublons (< au lieu de <=)', code: '#include <stdio.h>\n#include <stdbool.h>\n#include "arbre.h"\n\nbool est_abr_entre(Noeud *a, int min, int max)\n{\n    if (a == NULL) {\n        return true;\n    }\n    if (a->valeur < min || a->valeur > max) {\n        return false;\n    }\n    if (!est_abr_entre(a->gauche, min, a->valeur)) {\n        return false;\n    }\n    return est_abr_entre(a->droite, a->valeur, max);\n}\n' },
          { raison: 'resserre la borne à gauche seulement', code: '#include <stdio.h>\n#include <stdbool.h>\n#include "arbre.h"\n\nbool est_abr_entre(Noeud *a, int min, int max)\n{\n    if (a == NULL) {\n        return true;\n    }\n    if (a->valeur <= min || a->valeur >= max) {\n        return false;\n    }\n    if (!est_abr_entre(a->gauche, min, a->valeur)) {\n        return false;\n    }\n    return est_abr_entre(a->droite, min, max);\n}\n' },
          { raison: 'renvoie false pour l’arbre vide', code: '#include <stdio.h>\n#include <stdbool.h>\n#include "arbre.h"\n\nbool est_abr_entre(Noeud *a, int min, int max)\n{\n    if (a == NULL) {\n        return false;\n    }\n    if (a->gauche == NULL && a->droite == NULL) {\n        return a->valeur > min && a->valeur < max;\n    }\n    if (a->valeur <= min || a->valeur >= max) {\n        return false;\n    }\n    if (a->gauche != NULL && !est_abr_entre(a->gauche, min, a->valeur)) {\n        return false;\n    }\n    if (a->droite != NULL && !est_abr_entre(a->droite, a->valeur, max)) {\n        return false;\n    }\n    return true;\n}\n' },
          { raison: 'juste, mais est_abr_entre délègue à une autre fonction et ne s’appelle pas elle-même', code: '#include <stdio.h>\n#include <stdbool.h>\n#include "arbre.h"\n\nbool verifier(Noeud *a, int min, int max)\n{\n    if (a == NULL) {\n        return true;\n    }\n    if (a->valeur <= min || a->valeur >= max) {\n        return false;\n    }\n    if (!verifier(a->gauche, min, a->valeur)) {\n        return false;\n    }\n    return verifier(a->droite, a->valeur, max);\n}\n\nbool est_abr_entre(Noeud *a, int min, int max)\n{\n    return verifier(a, min, max);\n}\n' }
        ],
        explication: 'Chaque appel reçoit l’intervalle ]min, max[ permis par tous ses ancêtres. En descendant à gauche, la valeur du nœud devient la borne supérieure ; à droite, la borne inférieure. Ainsi une valeur mal placée loin sous un ancêtre, ou un doublon, est détectée.',
        acquis: ['vérifier un invariant global par récursion', 'transmettre des bornes à travers les appels', 'relier ABR, parcours et libération de la mémoire']
      });
    }
  };
  var f = chapitres[$('[data-chapitre]').getAttribute('data-chapitre')]; if (f) f();
})();
