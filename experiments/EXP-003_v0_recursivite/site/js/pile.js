/* Animation de la pile d'appels de fact(n) (chapitre 2).
   Principe : on exécute réellement une version instrumentée de fact
   qui enregistre, à chaque étape, une « photo » de la pile. */
(function () {
  const racine = document.getElementById("widget-pile");
  if (!racine) return;

  const CODE = [
    "def fact(n):",
    "    if n == 0:",
    "        return 1",
    "    return n * fact(n - 1)",
  ];

  const el = {
    n: document.getElementById("pile-n"),
    code: document.getElementById("pile-code"),
    cadres: document.getElementById("pile-cadres"),
    message: document.getElementById("pile-message"),
    compteur: document.getElementById("pile-compteur"),
    debut: document.getElementById("pile-debut"),
    prec: document.getElementById("pile-prec"),
    suiv: document.getElementById("pile-suiv"),
    auto: document.getElementById("pile-auto"),
  };

  let etapes = [];
  let i = 0;
  let minuterie = null;

  function genererEtapes(N) {
    const res = [];
    const pile = [];
    const photo = (ligne, message) =>
      res.push({ ligne, message, pile: pile.map(c => Object.assign({}, c)) });

    function fact(n) {
      const cadre = { n, texte: "début de l'appel", etat: "actif" };
      pile.push(cadre);
      photo(0, `Appel de <code>fact(${n})</code> : un nouveau cadre est <strong>empilé</strong>. ` +
        `Il contient sa propre variable <code>n = ${n}</code>.`);

      if (n === 0) {
        cadre.texte = "test n == 0 : vrai";
        photo(1, `Test <code>n == 0</code> : <strong>vrai</strong>. C'est le cas de base.`);
        cadre.texte = "renvoie 1";
        cadre.etat = "retour";
        photo(2, `<code>fact(0)</code> renvoie directement 1, sans nouvel appel. ` +
          `La descente est terminée : la remontée commence.`);
        pile.pop();
        return 1;
      }

      cadre.texte = `test n == 0 : faux`;
      photo(1, `Test <code>n == 0</code> : <strong>faux</strong> (n vaut ${n}). On passe au cas récursif.`);
      cadre.texte = `en attente : ${n} × fact(${n - 1})`;
      photo(3, `Pour calculer <code>${n} * fact(${n - 1})</code>, il faut d'abord connaître ` +
        `<code>fact(${n - 1})</code>. L'exécution de <code>fact(${n})</code> est <strong>suspendue</strong> ` +
        `(son cadre reste dans la pile) et un nouvel appel est lancé.`);

      const v = fact(n - 1);
      const r = n * v;
      cadre.texte = `${n} × ${v} = ${r} → renvoie ${r}`;
      cadre.etat = "retour";
      photo(3, `Le cadre de <code>fact(${n - 1})</code> a été <strong>dépilé</strong> en renvoyant ${v}. ` +
        `<code>fact(${n})</code> reprend là où il s'était arrêté : ${n} × ${v} = ${r}. ` +
        `Il renvoie ${r} ${pile.length > 1 ? `à <code>fact(${n + 1})</code>` : "au programme principal"}.`);
      pile.pop();
      return r;
    }

    photo(-1, `Le programme principal va appeler <code>fact(${N})</code>. ` +
      `Pour l'instant, aucun cadre de <code>fact</code> n'est dans la pile.`);
    const resultat = fact(N);
    photo(-1, `Terminé : <code>fact(${N}) = ${resultat}</code>. Tous les cadres ont été dépilés. ` +
      `Il y a eu ${N + 1} appels, et la pile a contenu jusqu'à <strong>${N + 1} cadres simultanément</strong> ` +
      `(espace mémoire proportionnel à n).`);
    return res;
  }

  function afficher() {
    const e = etapes[i];
    el.code.innerHTML = CODE.map((l, k) =>
      `<div class="ligne${k === e.ligne ? " active" : ""}"><span class="num">${k + 1}</span>${l.replace(/</g, "&lt;")}</div>`
    ).join("");

    if (e.pile.length === 0) {
      el.cadres.innerHTML = `<div class="vide">aucun appel de fact en cours</div>`;
    } else {
      el.cadres.innerHTML = e.pile.slice().reverse().map((c, k) => {
        const classes = ["cadre"];
        if (k === 0) classes.push(c.etat === "retour" ? "retour" : "sommet");
        if (k === 0 && e.ligne === 0) classes.push("nouveau");
        return `<div class="${classes.join(" ")}">
          <div class="cadre-titre">fact &nbsp;│ n = ${c.n}</div>
          <div class="cadre-corps">${c.texte}</div></div>`;
      }).join("");
    }
    el.message.innerHTML = e.message;
    el.compteur.textContent = `Étape ${i + 1} / ${etapes.length}`;
    el.prec.disabled = i === 0;
    el.debut.disabled = i === 0;
    el.suiv.disabled = i === etapes.length - 1;
  }

  function arreterAuto() {
    clearInterval(minuterie);
    minuterie = null;
    el.auto.textContent = "⏵ Lecture auto";
  }

  function reinitialiser() {
    arreterAuto();
    etapes = genererEtapes(Number(el.n.value));
    i = 0;
    afficher();
  }

  el.n.addEventListener("change", reinitialiser);
  el.debut.addEventListener("click", () => { arreterAuto(); i = 0; afficher(); });
  el.prec.addEventListener("click", () => { arreterAuto(); if (i > 0) { i--; afficher(); } });
  el.suiv.addEventListener("click", () => { arreterAuto(); if (i < etapes.length - 1) { i++; afficher(); } });
  el.auto.addEventListener("click", () => {
    if (minuterie) { arreterAuto(); return; }
    if (i === etapes.length - 1) i = 0;
    el.auto.textContent = "⏸ Pause";
    afficher();
    minuterie = setInterval(() => {
      if (i < etapes.length - 1) { i++; afficher(); }
      if (i === etapes.length - 1) arreterAuto();
    }, 1400);
  });

  reinitialiser();
})();
