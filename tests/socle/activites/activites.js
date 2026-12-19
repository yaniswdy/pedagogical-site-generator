/* Activités de démonstration : ce que le skill écrira pour chaque notion. Les composants viennent du socle, les énoncés sont dans les pages. */
(function () {
  'use strict';
  var N = window.Notions, $ = function (s) { return document.querySelector(s); }, A = window.Activites = {};
  function carte(nom, classe) { return '<span class="lx-pill lx-pill--' + classe + '">' + nom + '</span>'; }
  function valeurDe(e, nom) { return e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0]; }

  /* ---------------------------------------------------------------- piles */
  A.piles = function () {
    var PILE = '#include <stdio.h>\n#include "pile.h"\n\nint main(void)\n{\n    Pile p;\n    int x = 0;\n    initialiser(&p);\n';
    var sim = Socle.Simulateur.mount($('#code'), { notion: N.piles });
    A.labo = Socle.Labo.mount($('#labo'), {
      titre: 'Manipuler une pile', intro: 'Chaque bouton appelle la fonction C correspondante sur une pile <code>p</code> de capacité 6.', simulateur: sim,
      notion: Object.assign({}, N.piles, { vue: function (h) { return Socle.Vues.pile(h, { type: 'Pile', donnees: 'donnees', taille: 'sommet', cap: 6, grand: true }); } }),
      avant: PILE + '    empiler(&p, 10);\n    empiler(&p, 20);\n    empiler(&p, 30);\n', champs: [{ nom: 'v', titre: 'Valeur à empiler', valeur: 42 }],
      operations: [{ titre: 'Empiler', icone: 'down', code: 'empiler(&p, {v});' }, { titre: 'Dépiler', icone: 'up', code: 'x = depiler(&p);' }, { titre: 'Consulter le sommet', icone: 'eye', code: 'printf("%d\\n", sommet(&p));' }, { titre: 'Vider', icone: 'trash', code: 'initialiser(&p);' }],
      pret: 'La pile contient 10, 20 et 30. Le pointeur doré <code>sommet</code> désigne la prochaine case libre, pas le dernier élément.',
      etat: function (e) {
        var p = valeurDe(e, 'p').champs, n = p.sommet;
        return [['Taille', n + '<span> / 6</span>'], ['Sommet', n ? String(p.donnees[n - 1]) : '<span>aucun</span>'], ['État', n === 0 ? carte('Vide', 'vide') : n === 6 ? carte('Pleine', 'full') : carte('Partielle', 'ok')]];
      }
    });
    Socle.Defi.mount($('#exo'), { notion: N.piles, reponse: 2, retours: { 1: 'C\u2019est la première valeur empilée : elle est à la base, donc la dernière à sortir.', 3: '3 a bien été empilé en dernier, mais le premier <code>depiler</code> l\u2019a déjà retiré.' },
      programme: PILE + '    empiler(&p, 1);\n    empiler(&p, 2);\n    empiler(&p, 3);\n    depiler(&p);\n    x = depiler(&p);\n    printf("%d\\n", x);\n    return 0;\n}\n', explication: 'La dernière valeur empilée sort d\u2019abord : 3, puis 2.' });
    Socle.Defi.mount($('#defi'), { notion: N.piles, max: 4, avant: PILE + '    empiler(&p, 10);\n    empiler(&p, 20);\n    empiler(&p, 30);\n    empiler(&p, 40);\n',
      appels: [{ code: 'depiler(&p);' }, { code: 'empiler(&p, {v});' }], champs: [{ nom: 'v', titre: 'Valeur à empiler', valeur: 50 }], cible: ['taille == 3', 'sommet(&p) == 50'],
      verifier: function (e) {
        var p = valeurDe(e, 'p').champs, n = p.sommet, l = [];
        if (n !== 3) l.push('La pile contient <b>' + n + '</b> élément' + (n > 1 ? 's' : '') + ' au lieu de 3 : ' + (n > 3 ? 'il faut dépiler davantage.' : 'vous avez trop dépilé.'));
        if (!n) l.push('La pile est vide : elle n\u2019a pas de sommet.');
        else if (p.donnees[n - 1] !== 50) l.push('Le sommet vaut <b>' + p.donnees[n - 1] + '</b>, pas 50. Le sommet est toujours le dernier élément empilé.');
        return l;
      },
      explication: 'Trois éléments, 50 au sommet.', acquis: ['Prévoir l\u2019état d\u2019une pile après une suite d\u2019appels', 'Retirer des valeurs avant d\u2019en ajouter une au bon endroit'] });
  };

  /* ---------------------------------------------------------------- listes chaînées */
  A.listes = function () {
    var LISTE = '#include <stdio.h>\n#include <stdlib.h>\n#include "liste.h"\n\nint main(void)\n{\n    Maillon *tete = NULL;\n    inserer_tete(&tete, 3);\n    inserer_tete(&tete, 7);\n    Maillon *p = tete;\n    Maillon *m = NULL;\n';
    var sim = Socle.Simulateur.mount($('#code'), { notion: N.listes });
    A.labo = Socle.Labo.mount($('#labo'), {
      titre: 'Manipuler une liste', intro: '<code>tete</code> désigne le premier maillon, <code>p</code> sert à se déplacer.', notion: N.listes, simulateur: sim, avant: LISTE,
      champs: [{ nom: 'v', titre: 'Valeur du maillon', valeur: 5 }],
      operations: [{ titre: 'Insérer en tête', icone: 'plus', code: 'inserer_tete(&tete, {v});' },
        { titre: 'Insérer après p', icone: 'down', code: 'm = malloc(sizeof(Maillon));\nm->valeur = {v};\nm->suivant = p->suivant;\np->suivant = m;' },
        { titre: 'Avancer p', icone: 'next', code: 'p = p->suivant;' }, { titre: 'Ramener p en tête', icone: 'back', code: 'p = tete;' }, { titre: 'Retirer la tête', icone: 'trash', code: 'supprimer_tete(&tete);' }],
      etat: function (e) { var r = valeurDe(e, 'p').valeur; return [['Maillons', String(e.tas.filter(function (t) { return !t.libere; }).length)], ['p', r === null ? '<span>NULL</span>' : r.perdu ? '<span>libéré</span>' : 'n° ' + r.vers]]; }
    });
    Socle.Defi.mount($('#exo'), { notion: N.listes, max: 3, avant: LISTE, appels: [{ code: 'p = p->suivant;' }, { code: 'inserer_tete(&tete, {v});' }, { code: 'p->valeur = {w};' }], champs: [{ nom: 'v', titre: 'Valeur à insérer', valeur: 9 }, { nom: 'w', titre: 'Nouvelle valeur', valeur: 4 }],
      cible: ['9 -> 7 -> 4 -> NULL'],
      verifier: function (e) {
        var l = [], r = valeurDe(e, 'tete').valeur;
        while (r) { var m = e.tas.filter(function (t) { return t.id === r.vers; })[0].champs; l.push(m.valeur); r = m.suivant; }
        return l.join() === '9,7,4' ? [] : ['La liste obtenue est <code>' + l.join(' -> ') + ' -> NULL</code>.', l[0] !== 9 ? 'Le 9 doit être en tête.' : 'C\u2019est le maillon qui contient 3 qui doit recevoir 4 : où doit être <code>p</code> ?'];
      }, explication: 'L\u2019insertion en tête ne déplace pas <code>p</code> : il suit un maillon, pas une position.' });
    function cas(nom, corps, sortie, aide) { return { nom: nom, suite: 'int main(void)\n{\n    Maillon *t = NULL;\n' + corps + '    afficher_liste(t);\n    while (t != NULL) supprimer_tete(&t);\n    return 0;\n}\n', sortie: sortie, aide: aide }; }
    A.cas = [cas('inserer_apres(t, 5) dans 7 -> 3', '    inserer_tete(&t, 3);\n    inserer_tete(&t, 7);\n    inserer_apres(t, 5);\n', '7 -> 5 -> 3 -> NULL', 'Vérifiez l\u2019ordre : le nouveau maillon doit d\u2019abord désigner la suite de la liste.'),
      cas('inserer_apres(t, 8) dans 4', '    inserer_tete(&t, 4);\n    inserer_apres(t, 8);\n', '4 -> 8 -> NULL', 'Insérer après le dernier maillon doit aussi marcher, sans cas particulier.')];
    Socle.Defi.mount($('#defi'), { notion: N.listes, cas: A.cas, explication: 'L\u2019insertion marche au milieu comme en fin de liste.', acquis: ['Relier un maillon sans perdre la suite de la liste', 'Insérer au milieu en deux affectations, dans le bon ordre'] });
  };

  /* ---------------------------------------------------------------- récursivité */
  A.recursivite = function () {
    var FACT = '#include <stdio.h>\n\nint fact(int n)\n{\n    if (n == 0) return 1;\n    return n * fact(n - 1);\n}\n\n';
    var sim = Socle.Simulateur.mount($('#code'), { notion: N.recursivite });
    A.labo = Socle.Labo.mount($('#labo'), {
      titre: 'Suivre des appels', intro: 'Avancez vous-même : chaque appel attend le résultat du suivant. Essayez aussi une valeur négative.', notion: N.recursivite, simulateur: sim,
      avant: FACT + 'int main(void)\n{\n    int r = 0;\n', champs: [{ nom: 'n', titre: 'Valeur de n', valeur: 3, min: -1, max: 8 }], operations: [{ titre: 'Appeler fact', code: 'r = fact({n});', pas: true }],
      etat: function (e) { return [['Appels en attente', String(e.appels.length - 1)], ['r', String(valeurDe(e, 'r').valeur)]]; }
    });
    Socle.Defi.mount($('#exo'), { notion: N.recursivite, reponse: 4, retours: { 3: 'N\u2019oubliez pas l\u2019appel <code>fact(0)</code> : c\u2019est lui qui arrête la descente.', 1: '<code>fact(3)</code> appelle <code>fact(2)</code>, qui appelle à son tour… Comptez toute la chaîne.' },
      programme: FACT + 'int main(void)\n{\n    return fact(3);\n}\n', explication: '<code>fact(3)</code>, <code>fact(2)</code>, <code>fact(1)</code> et <code>fact(0)</code> : quatre appels.' });
    function cas(n, r, aide) { return { nom: 'somme(' + n + ')', suite: 'int main(void)\n{\n    printf("%d\\n", somme(' + n + '));\n    return 0;\n}\n', sortie: r, aide: aide }; }
    A.cas = [cas(0, 0, 'Commencez par le cas d\u2019arrêt : que vaut la somme quand il n\u2019y a rien à ajouter ?'), cas(1, 1), cas(4, 10, 'Quel lien y a-t-il entre <code>somme(4)</code> et <code>somme(3)</code> ?')];
    Socle.Defi.mount($('#defi'), { notion: Object.assign({}, N.recursivite, { instructions: ['si', 'fonctions'], entete: undefined }), variables: true, cas: A.cas, explication: 'Chaque appel ajoute sa valeur au résultat de l\u2019appel suivant.',
      acquis: ['Écrire un cas d\u2019arrêt', 'Ramener un problème à une version plus petite de lui-même'] });
  };
  A[$('[data-chapitre]').getAttribute('data-chapitre')]();
})();
