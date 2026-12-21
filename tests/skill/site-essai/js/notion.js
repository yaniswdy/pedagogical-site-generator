/* Notion du site d'essai, décrite pour le moteur. */
window.Notion = {
  entete: 'compte.h', inclut: ['stdbool.h', 'stdio.h'], instructions: ['si', 'fonctions'],
  types: { Compte: { solde: 'int', plafond: 'int' } },
  operations: {
    ouvrir: { params: ['Compte *', 'int'], role: 'ouvre un compte vide', executer: function (s, c, p) { var x = s.exister(c).champs; x.solde = 0; x.plafond = p; s.expliquer('Le solde passe à 0, le plafond à ' + p + '.'); } },
    deposer: { params: ['Compte *', 'int'], retour: 'bool', role: 'ajoute v au solde, sauf au-delà du plafond', executer: function (s, c, v) {
      var x = s.exister(c).champs; if (x.solde === undefined) s.invalide('Le compte est utilisé avant `ouvrir`.');
      if (x.solde + v > x.plafond) { s.signaler('refus'); s.expliquer(x.solde + ' + ' + v + ' dépasserait le plafond ' + x.plafond + ' : dépôt refusé.'); return false; }
      x.solde += v; s.expliquer('Le solde passe à ' + x.solde + '.'); return true; } },
    solde: { params: ['Compte *'], retour: 'int', pure: true, role: 'lit le solde', executer: function (s, c) { s.signaler('lecture'); return s.exister(c).champs.solde; } }
  },
  vue: function (hote, P) {
    var d = P.el('p', 'lx-lead'); hote.appendChild(d);
    return { afficher: function (e) { var v = e && e.appels[0].variables.filter(function (x) { return x.type === 'Compte'; })[0]; d.textContent = v && v.champs.solde !== undefined ? 'Solde : ' + v.champs.solde + ' / ' + v.champs.plafond : 'Compte non ouvert'; } };
  }
};
