/* Défis de démonstration : une question à choix unique. Les vrais défis viendront avec les étapes 5 et 6. */
(function () {
  var f = document.querySelector('form[data-reponse]'), essais = 0;
  if (!f) return;
  f.querySelector('button').hidden = false;
  f.addEventListener('submit', function (e) {
    e.preventDefault(); essais++;
    var v = f.querySelector('.lx-verdict'), choix = new FormData(f).get('r'), ok = choix === f.getAttribute('data-reponse');
    v.className = 'lx-verdict ' + (ok ? 'is-ok' : 'is-error');
    v.textContent = ok ? 'Bonne réponse.' : choix ? 'Ce n\u2019est pas la bonne réponse. Relisez la question et réessayez.' : 'Choisissez une réponse.';
    if (ok) Socle.Parcours.valider({ score: Math.max(1, 11 - essais) + '/10', acquis: [f.getAttribute('data-acquis')] });
  });
})();
