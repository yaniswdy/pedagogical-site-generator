/* Tours de Hanoï : animation coup par coup, avec la pile d'appels (chapitre 6). */
(function () {
  const racine = document.getElementById("widget-hanoi");
  if (!racine) return;
  const el = {
    n: document.getElementById("hanoi-n"),
    debut: document.getElementById("hanoi-debut"),
    prec: document.getElementById("hanoi-prec"),
    suiv: document.getElementById("hanoi-suiv"),
    auto: document.getElementById("hanoi-auto"),
    vitesse: document.getElementById("hanoi-vitesse"),
    tiges: [...document.querySelectorAll("#hanoi-plateau .tige")],
    compteur: document.getElementById("hanoi-compteur"),
    message: document.getElementById("hanoi-message"),
    appels: document.getElementById("hanoi-appels"),
  };
  const INDICE = { A: 0, B: 1, C: 2 };

  let n = 3, coups = [], i = 0, minuterie = null;

  /* Même algorithme que le code Python, qui enregistre les coups
     ainsi que l'état de la pile d'appels au moment de chaque coup. */
  function generer(nb) {
    const res = [], pile = [];
    function hanoi(k, depart, arrivee, intermediaire) {
      if (k === 0) return;
      pile.push(`hanoi(${k}, ${depart}, ${arrivee}, ${intermediaire})`);
      hanoi(k - 1, depart, intermediaire, arrivee);
      res.push({ disque: k, de: depart, vers: arrivee, pile: pile.slice() });
      hanoi(k - 1, intermediaire, arrivee, depart);
      pile.pop();
    }
    hanoi(nb, "A", "C", "B");
    return res;
  }

  function etat(nbCoups) {
    const tours = [[], [], []];
    for (let d = n; d >= 1; d--) tours[0].push(d);
    for (let k = 0; k < nbCoups; k++) {
      const c = coups[k];
      tours[INDICE[c.vers]].push(tours[INDICE[c.de]].pop());
    }
    return tours;
  }

  function afficher() {
    const tours = etat(i);
    const dernier = i > 0 ? coups[i - 1] : null;
    el.tiges.forEach((tige, t) => {
      tige.querySelectorAll(".disque").forEach(d => d.remove());
      tours[t].forEach((d, rangDansTige) => {
        const div = document.createElement("div");
        div.className = "disque";
        if (dernier && d === dernier.disque && rangDansTige === tours[t].length - 1) div.classList.add("bouge");
        div.style.width = `${28 + 66 * d / n}%`;
        div.style.background = `hsl(${(d * 360) / (n + 1)}, 62%, 48%)`;
        div.textContent = d;
        tige.appendChild(div);
      });
    });
    const total = coups.length;
    el.compteur.innerHTML = `Coup <strong>${i}</strong> / ${total} &nbsp;(2<sup>${n}</sup> − 1 = ${total})`;
    if (!dernier) {
      el.message.innerHTML = `Position initiale : ${n} disque(s) sur A. Objectif : les amener sur C.`;
      el.appels.innerHTML = `<div>hanoi(${n}, A, C, B) va être appelé</div>`;
    } else {
      el.message.innerHTML = `Le disque <strong>${dernier.disque}</strong> passe de <strong>${dernier.de}</strong> à ` +
        `<strong>${dernier.vers}</strong>.` + (i === total ? " <strong>Terminé !</strong>" : "");
      el.appels.innerHTML = dernier.pile.map((a, k) =>
        `<div>${"&nbsp;&nbsp;".repeat(k)}${a}${k === dernier.pile.length - 1
          ? ` <span style="color:var(--accent)">← déplace le disque ${dernier.disque}</span>` : ""}</div>`).join("");
    }
    el.debut.disabled = el.prec.disabled = i === 0;
    el.suiv.disabled = i === total;
  }

  function arreter() {
    clearTimeout(minuterie);
    minuterie = null;
    el.auto.textContent = "⏵ Lecture auto";
  }

  function boucle() {
    if (i < coups.length) { i++; afficher(); }
    if (i >= coups.length) { arreter(); return; }
    minuterie = setTimeout(boucle, 1650 - 150 * Number(el.vitesse.value));
  }

  function reinitialiser() {
    arreter();
    n = Number(el.n.value);
    coups = generer(n);
    i = 0;
    afficher();
  }

  el.n.addEventListener("change", reinitialiser);
  el.debut.addEventListener("click", () => { arreter(); i = 0; afficher(); });
  el.prec.addEventListener("click", () => { arreter(); if (i > 0) { i--; afficher(); } });
  el.suiv.addEventListener("click", () => { arreter(); if (i < coups.length) { i++; afficher(); } });
  el.auto.addEventListener("click", () => {
    if (minuterie) { arreter(); return; }
    if (i === coups.length) { i = 0; afficher(); }
    el.auto.textContent = "⏸ Pause";
    minuterie = setTimeout(boucle, 300);
  });

  reinitialiser();
})();
