/* Chapitre 7 : arbre des choix des sous-ensembles et animation des N reines. */

/* ---------- Arbre des choix (sous-ensembles de {a, b, c}) ---------- */
(function () {
  const zone = document.getElementById("arbre-sous-ensembles");
  if (!zone) return;
  const E = ["a", "b", "c"];
  const L_FEUILLE = 80, H_NIVEAU = 78, MARGE = 30, LARG_NOEUD = 62, HAUT_NOEUD = 28;
  const largeur = 2 * MARGE + (2 ** E.length - 1) * L_FEUILLE + LARG_NOEUD;
  const hauteur = 2 * MARGE + E.length * H_NIVEAU + HAUT_NOEUD;
  let feuille = 0, aretes = "", noeuds = "";

  // Construction récursive… d'un dessin d'arbre récursif !
  function explorer(i, choisis) {
    let x;
    const y = MARGE + i * H_NIVEAU + HAUT_NOEUD / 2;
    if (i === E.length) {
      x = MARGE + LARG_NOEUD / 2 + feuille++ * L_FEUILLE;
    } else {
      const g = explorer(i + 1, choisis.concat(E[i]));   // on prend E[i]
      const d = explorer(i + 1, choisis);                // on ne le prend pas
      x = (g.x + d.x) / 2;
      [[g, `+${E[i]}`, "#2b8a3e"], [d, `−${E[i]}`, "#c92a2a"]].forEach(([e, etiquette, coul]) => {
        aretes += `<line x1="${x}" y1="${y + HAUT_NOEUD / 2}" x2="${e.x}" y2="${e.y - HAUT_NOEUD / 2}" stroke="currentColor" stroke-opacity=".4" stroke-width="1.5"/>`;
        aretes += `<text x="${(x + e.x) / 2 + (e === g ? -12 : 12)}" y="${(y + e.y) / 2 + 4}" text-anchor="middle" font-size="12" font-weight="bold" fill="${coul}">${etiquette}</text>`;
      });
    }
    const estFeuille = i === E.length;
    noeuds += `<rect x="${x - LARG_NOEUD / 2}" y="${y - HAUT_NOEUD / 2}" width="${LARG_NOEUD}" height="${HAUT_NOEUD}" rx="8"
      fill="${estFeuille ? "#fff5d1" : "#e8ecfd"}" stroke="${estFeuille ? "#8a6100" : "#3b5bdb"}" stroke-width="1.5"/>
      <text x="${x}" y="${y + 4}" text-anchor="middle" font-family="monospace" font-size="12" fill="#1f2328">{${choisis.join(",")}}</text>`;
    return { x, y };
  }
  explorer(0, []);
  zone.innerHTML = `<svg viewBox="0 0 ${largeur} ${hauteur}" width="${largeur}" role="img"
    aria-label="Arbre des choix des sous-ensembles de a, b, c">${aretes}${noeuds}</svg>`;
})();

/* ---------- N reines pas à pas ---------- */
(function () {
  const racine = document.getElementById("widget-reines");
  if (!racine) return;
  const el = {
    n: document.getElementById("reines-n"),
    debut: document.getElementById("reines-debut"),
    suiv: document.getElementById("reines-suiv"),
    auto: document.getElementById("reines-auto"),
    solution: document.getElementById("reines-solution"),
    echiquier: document.getElementById("reines-echiquier"),
    stat: document.getElementById("reines-stat"),
    message: document.getElementById("reines-message"),
  };
  let n = 4, etapes = [], i = 0, minuterie = null;

  /* Exécute l'algorithme du cours en enregistrant chaque événement. */
  function generer(taille) {
    const res = [], cols = [];
    let solutions = 0, noeuds = 1;
    const note = (type, l, c) => res.push({ type, l, c, cols: cols.slice(), solutions, noeuds });
    function compatible(c) {
      const l = cols.length;
      return cols.every((c2, l2) => c2 !== c && Math.abs(c2 - c) !== l - l2);
    }
    function placer() {
      if (cols.length === taille) {
        solutions++;
        note("solution", taille - 1, cols[taille - 1]);
        return;
      }
      const l = cols.length;
      for (let c = 0; c < taille; c++) {
        if (compatible(c)) {
          cols.push(c);
          noeuds++;
          note("pose", l, c);
          placer();
          cols.pop();
          note("retrait", l, c);
        } else {
          note("conflit", l, c);
        }
      }
    }
    note("debut", -1, -1);
    placer();
    note("fin", -1, -1);
    return res;
  }

  function menacee(cols, l, c) {
    return cols.some((c2, l2) => l2 !== l && (c2 === c || Math.abs(c2 - c) === Math.abs(l - l2)));
  }

  function afficher() {
    const e = etapes[i];
    el.echiquier.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
    let html = "";
    for (let l = 0; l < n; l++) {
      for (let c = 0; c < n; c++) {
        const classes = ["case", (l + c) % 2 === 0 ? "claire" : "foncee"];
        const reine = e.cols[l] === c;
        if (!reine && menacee(e.cols, l, c)) classes.push("menace");
        if (e.l === l && e.c === c) {
          if (e.type === "pose" || e.type === "solution") classes.push("essai-ok");
          if (e.type === "conflit") classes.push("essai-ko");
        }
        html += `<div class="${classes.join(" ")}">${reine ? "♛" : ""}</div>`;
      }
    }
    el.echiquier.innerHTML = html;

    const messages = {
      debut: `Échiquier vide. On va placer une reine sur la ligne 1, en essayant les colonnes de gauche à droite.`,
      pose: `Ligne ${e.l + 1}, colonne ${e.c + 1} : case sûre. On y <strong>pose</strong> une reine et on passe à la ligne ${e.l + 2} (appel récursif).`,
      conflit: `Ligne ${e.l + 1}, colonne ${e.c + 1} : case <strong>menacée</strong> par une reine déjà posée. Essai refusé, on teste la colonne suivante.`,
      retrait: `<strong>Retour en arrière</strong> : l'exploration à partir de la reine en ligne ${e.l + 1}, colonne ${e.c + 1} est terminée. On la retire pour essayer la colonne suivante.`,
      solution: `<strong>Solution n° ${e.solutions} trouvée !</strong> Les ${n} reines sont placées. On l'enregistre et on continue l'exploration.`,
      fin: `Exploration terminée : <strong>${e.solutions}</strong> solution(s) pour N = ${n}.`,
    };
    el.message.innerHTML = messages[e.type];
    el.stat.innerHTML = `Étape <strong>${i + 1}</strong> / ${etapes.length} — solutions partielles visitées : ` +
      `<strong>${e.noeuds}</strong> — solutions trouvées : <strong>${e.solutions}</strong>`;
    el.debut.disabled = i === 0;
    el.suiv.disabled = el.solution.disabled = i === etapes.length - 1;
  }

  function arreter() {
    clearInterval(minuterie);
    minuterie = null;
    el.auto.textContent = "⏵ Lecture auto";
  }

  function reinitialiser() {
    arreter();
    n = Number(el.n.value);
    etapes = generer(n);
    i = 0;
    afficher();
  }

  el.n.addEventListener("change", reinitialiser);
  el.debut.addEventListener("click", () => { arreter(); i = 0; afficher(); });
  el.suiv.addEventListener("click", () => { arreter(); if (i < etapes.length - 1) { i++; afficher(); } });
  el.solution.addEventListener("click", () => {
    arreter();
    do { i++; } while (i < etapes.length - 1 && etapes[i].type !== "solution");
    afficher();
  });
  el.auto.addEventListener("click", () => {
    if (minuterie) { arreter(); return; }
    if (i === etapes.length - 1) i = 0;
    el.auto.textContent = "⏸ Pause";
    minuterie = setInterval(() => {
      if (i < etapes.length - 1) { i++; afficher(); } else arreter();
    }, n <= 5 ? 450 : 120);
  });

  reinitialiser();
})();
