/* Activités du site d'essai : une fonction par chapitre, choisie par data-chapitre. */
(function () {
  'use strict';
  var N = window.Notion, $ = function (s) { return document.querySelector(s); };
  function lire(src) { return src.replace(/\r\n/g, '\n'); }
  function solde(e) { return e.appels[0].variables.filter(function (x) { return x.nom === 'c'; })[0].champs.solde; }
  var DEBUT = '#include <stdio.h>\n#include "compte.h"\n\nint main(void)\n{\n    Compte c;\n    ouvrir(&c, 100);\n    deposer(&c, 20);\n';
  var chapitres = {
    bases: function () {
      var prog = lire($('#code pre').textContent);
      Socle.Simulateur.mount($('#code'), { notion: N });
      Socle.Defi.mount($('#defi'), { notion: N, reponse: 80, retours: { 120: 'Le dépôt de 40 est refusé : le solde ne dépasse jamais le plafond.' }, programme: prog,
        explication: '30 + 50 = 80, puis le dépôt de 40 est refusé.', acquis: ['Prévoir l\u2019effet d\u2019un dépôt refusé'] });
    },
    labo: function () {
      Socle.Labo.mount($('#labo'), { titre: 'Manipuler un compte', intro: 'Plafond : 100.', notion: N, source: 'code/02-labo.c', avant: DEBUT,
        champs: [{ nom: 'v', titre: 'Montant', valeur: 30, min: 0, max: 200 }],
        operations: [{ titre: 'Déposer', icone: 'plus', code: 'deposer(&c, {v});' }, { titre: 'Consulter', icone: 'eye', code: 'printf("%d\\n", solde(&c));' }],
        etat: function (e) { return [['Solde', String(solde(e))]]; } });
      Socle.Defi.mount($('#defi'), { notion: N, max: 2, avant: DEBUT, appels: [{ code: 'deposer(&c, {v});' }], champs: [{ nom: 'v', titre: 'Montant', valeur: 10 }], cible: ['solde == 70'],
        verifier: function (e) { var s = solde(e); return s === 70 ? [] : ['Le solde vaut <b>' + s + '</b>, pas 70.']; }, explication: '20 + 50 = 70.', acquis: ['Choisir le bon dépôt'] });
    },
    fonction: function () {
      function cas(p, d, r) { return { nom: 'plafond ' + p + ', dépôt ' + d, suite: 'int main(void)\n{\n    Compte c;\n    ouvrir(&c, ' + p + ');\n    deposer(&c, ' + d + ');\n    printf("%d\\n", restant(&c));\n    return 0;\n}\n', sortie: r }; }
      var tete = '#include <stdio.h>\n#include "compte.h"\n\nint restant(Compte *c)\n{\n';
      Socle.Defi.mount($('#defi'), { notion: N, cas: [cas(100, 30, 70), cas(10, 0, 10)], fonction: 'restant', exigences: ['appelle:solde'],
        contreExemples: [{ raison: 'lit le champ au lieu d\u2019appeler solde', code: tete + '    return c->plafond - c->solde;\n}\n' },
          { raison: 'copie le champ', code: tete + '    int s = c->solde;\n    return c->plafond - s;\n}\n' }], explication: 'Plafond moins solde.', acquis: ['Écrire une fonction qui lit un compte'] });
    }
  };
  chapitres[$('[data-chapitre]').getAttribute('data-chapitre')]();
})();
