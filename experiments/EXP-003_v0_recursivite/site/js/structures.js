/* Chapitre 6 : parcours d'arbre animés et diagramme du tri fusion. */

/* ---------- Parcours d'un arbre binaire ---------- */
(function () {
  const zone = document.getElementById("parcours-svg");
  if (!zone) return;
  const sortie = document.getElementById("parcours-sortie");
  const NS = "http://www.w3.org/2000/svg";

  // Même arbre que dans le code Python du cours
  const N = (v, g = null, d = null) => ({ v, g, d });
  const racine = N(8, N(3, N(1), N(6, N(4), N(7))), N(10, null, N(14, N(13))));

  // Placement : abscisse = rang dans l'ordre infixe, ordonnée = profondeur
  let rang = 0;
  (function placer(a, prof) {
    if (!a) return;
    placer(a.g, prof + 1);
    a.x = 40 + rang++ * 62;
    a.y = 34 + prof * 72;
    placer(a.d, prof + 1);
  })(racine, 0);
  const largeur = 40 * 2 + (rang - 1) * 62;
  const hauteur = 34 * 2 + 3 * 72;

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${largeur} ${hauteur}`);
  svg.setAttribute("width", largeur);
  svg.style.maxWidth = "100%";
  svg.style.height = "auto";
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Arbre binaire de recherche de racine 8");
  const noeuds = new Map();

  (function dessinerAretes(a) {
    if (!a) return;
    [a.g, a.d].forEach(e => {
      if (!e) return;
      const l = document.createElementNS(NS, "line");
      Object.entries({ x1: a.x, y1: a.y, x2: e.x, y2: e.y, class: "arete" }).forEach(([k, v]) => l.setAttribute(k, v));
      svg.appendChild(l);
      dessinerAretes(e);
    });
  })(racine);

  (function dessinerNoeuds(a) {
    if (!a) return;
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "noeud-arbre");
    g.innerHTML = `<circle cx="${a.x}" cy="${a.y}" r="20"></circle>
      <text x="${a.x}" y="${a.y + 5}" text-anchor="middle">${a.v}</text>
      <text class="ordre" x="${a.x + 20}" y="${a.y - 18}" text-anchor="middle"></text>`;
    svg.appendChild(g);
    noeuds.set(a, g);
    dessinerNoeuds(a.g);
    dessinerNoeuds(a.d);
  })(racine);
  zone.appendChild(svg);

  // Les trois parcours, écrits exactement comme en Python
  const PARCOURS = {
    prefixe(a, acc) { if (!a) return; acc.push(a); this.prefixe(a.g, acc); this.prefixe(a.d, acc); },
    infixe(a, acc) { if (!a) return; this.infixe(a.g, acc); acc.push(a); this.infixe(a.d, acc); },
    suffixe(a, acc) { if (!a) return; this.suffixe(a.g, acc); this.suffixe(a.d, acc); acc.push(a); },
  };
  const NOMS = { prefixe: "Préfixe (racine, gauche, droit)", infixe: "Infixe (gauche, racine, droit)",
    suffixe: "Suffixe (gauche, droit, racine)" };

  let minuterie = null;
  const boutons = document.querySelectorAll("#widget-parcours [data-parcours]");
  boutons.forEach(b => b.addEventListener("click", () => {
    clearInterval(minuterie);
    boutons.forEach(x => x.classList.toggle("actif", x === b));
    noeuds.forEach(g => { g.classList.remove("visite"); g.querySelector(".ordre").textContent = ""; });
    const ordre = [];
    PARCOURS[b.dataset.parcours](racine, ordre);
    let i = 0;
    sortie.innerHTML = `<strong>${NOMS[b.dataset.parcours]} :</strong> `;
    minuterie = setInterval(() => {
      const a = ordre[i];
      const g = noeuds.get(a);
      g.classList.add("visite");
      g.querySelector(".ordre").textContent = i + 1;
      sortie.innerHTML += a.v + " ";
      i++;
      if (i === ordre.length) clearInterval(minuterie);
    }, 650);
  }));
  sortie.textContent = "Choisissez un parcours.";
})();

/* ---------- Diagramme du tri fusion ---------- */
(function () {
  const zone = document.getElementById("fusion-diagramme");
  if (!zone) return;
  const bouton = document.getElementById("fusion-nouveau");
  const choixTaille = document.getElementById("fusion-taille");

  function fusion(A, B) {
    const res = [];
    let i = 0, j = 0;
    while (i < A.length && j < B.length) res.push(A[i] <= B[j] ? A[i++] : B[j++]);
    return res.concat(A.slice(i), B.slice(j));
  }

  /* Construit l'arbre des appels de tri_fusion en notant chaque segment
     à sa profondeur : niveaux de division (descente) et de fusion (remontée). */
  function analyser(T) {
    const division = [], resultat = [];
    let profMax = 0;
    function tri(L, prof) {
      (division[prof] = division[prof] || []).push(L);
      profMax = Math.max(profMax, prof);
      if (L.length <= 1) {
        (resultat[prof] = resultat[prof] || []).push(L);
        return L;
      }
      const m = Math.floor(L.length / 2);
      const r = fusion(tri(L.slice(0, m), prof + 1), tri(L.slice(m), prof + 1));
      (resultat[prof] = resultat[prof] || []).push(r);
      return r;
    }
    tri(T, 0);
    return { division, resultat, profMax };
  }

  function ligne(groupes, classe, nom) {
    const div = document.createElement("div");
    div.className = "fusion-ligne";
    div.innerHTML = `<div class="etape-nom">${nom}</div>` + groupes.map(g =>
      `<div class="fusion-groupe ${classe}">${g.map(v => `<span>${v}</span>`).join("")}</div>`).join("");
    return div;
  }

  function dessiner(T) {
    const { division, resultat, profMax } = analyser(T);
    zone.innerHTML = "";
    for (let p = 0; p <= profMax; p++) {
      const nom = p === 0 ? "Tableau initial" : `Division — profondeur ${p}`;
      zone.appendChild(ligne(division[p], "", nom));
    }
    const sep = document.createElement("div");
    sep.className = "fusion-separateur";
    sep.textContent = "▼ cas de base atteints : on remonte en fusionnant ▼";
    zone.appendChild(sep);
    for (let p = profMax - 1; p >= 0; p--) {
      const nom = p === 0 ? "Résultat : tableau trié" : `Fusion — retour à la profondeur ${p}`;
      zone.appendChild(ligne(resultat[p], "fusion", nom));
    }
  }

  function aleatoire() {
    const n = Number(choixTaille.value);
    const T = [];
    for (let i = 0; i < n; i++) T.push(Math.floor(Math.random() * 99) + 1);
    return T;
  }

  bouton.addEventListener("click", () => dessiner(aleatoire()));
  choixTaille.addEventListener("change", () => dessiner(aleatoire()));
  dessiner([38, 27, 43, 3, 9, 82, 10, 5]);
})();
