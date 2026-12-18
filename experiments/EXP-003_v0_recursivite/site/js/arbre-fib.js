/* Arbre des appels de fib(n), avec ou sans mémoïsation (chapitre 5). */
(function () {
  const zone = document.getElementById("fib-svg");
  if (!zone) return;
  const entreeN = document.getElementById("fib-n");
  const sortieN = document.getElementById("fib-n-val");
  const caseMemo = document.getElementById("fib-memo");
  const stat = document.getElementById("fib-stat");
  const compteurs = document.getElementById("fib-compteurs");
  const NS = "http://www.w3.org/2000/svg";

  const RAYON = 18, ECART_X = 44, ECART_Y = 64, MARGE = 26;

  /* Reproduit fidèlement l'ordre des appels de fib_memo du cours :
     cas de base d'abord, puis consultation du cache. */
  function construire(n, memo) {
    const deja = new Set();
    let ordre = 0;
    function appel(k, profondeur) {
      const noeud = { k, profondeur, enfants: [], cache: false, ordre: ++ordre };
      if (k < 2) return noeud;                       // cas de base
      if (memo && deja.has(k)) { noeud.cache = true; return noeud; }
      noeud.enfants.push(appel(k - 1, profondeur + 1));
      noeud.enfants.push(appel(k - 2, profondeur + 1));
      if (memo) deja.add(k);
      return noeud;
    }
    return appel(n, 0);
  }

  /* Placement : les feuilles sont réparties de gauche à droite,
     chaque nœud interne est centré au-dessus de ses enfants. */
  function placer(racine) {
    let feuille = 0, profMax = 0;
    (function visite(nd) {
      profMax = Math.max(profMax, nd.profondeur);
      if (nd.enfants.length === 0) {
        nd.x = MARGE + RAYON + feuille * ECART_X;
        feuille++;
      } else {
        nd.enfants.forEach(visite);
        nd.x = (nd.enfants[0].x + nd.enfants[nd.enfants.length - 1].x) / 2;
      }
      nd.y = MARGE + RAYON + nd.profondeur * ECART_Y;
    })(racine);
    return {
      largeur: 2 * MARGE + 2 * RAYON + (feuille - 1) * ECART_X,
      hauteur: 2 * MARGE + 2 * RAYON + profMax * ECART_Y,
    };
  }

  function couleur(k) {
    const teinte = (k * 47 + 200) % 360;
    return { fond: `hsl(${teinte}, 75%, 88%)`, bord: `hsl(${teinte}, 55%, 38%)` };
  }

  function element(nom, attributs) {
    const e = document.createElementNS(NS, nom);
    for (const [a, v] of Object.entries(attributs)) e.setAttribute(a, v);
    return e;
  }

  function dessiner() {
    const n = Number(entreeN.value);
    const memo = caseMemo.checked;
    sortieN.textContent = n;
    const racine = construire(n, memo);
    const dim = placer(racine);

    const svg = element("svg", {
      width: dim.largeur, height: dim.hauteur, viewBox: `0 0 ${dim.largeur} ${dim.hauteur}`,
      role: "img", "aria-label": `Arbre des appels de fib(${n})`,
    });
    const gAretes = element("g", {});
    const gNoeuds = element("g", {});
    svg.append(gAretes, gNoeuds);

    const parK = {};
    let total = 0, lecturesCache = 0;

    (function visite(nd) {
      total++;
      if (nd.cache) lecturesCache++;
      else parK[nd.k] = (parK[nd.k] || 0) + 1;
      nd.enfants.forEach(enf => {
        gAretes.appendChild(element("line", {
          x1: nd.x, y1: nd.y, x2: enf.x, y2: enf.y, class: "arete", "data-k": enf.k,
        }));
        visite(enf);
      });
      const g = element("g", { class: "noeud-fib" + (nd.cache ? " cache" : ""), "data-k": nd.k });
      const c = couleur(nd.k);
      g.appendChild(element("circle", {
        cx: nd.x, cy: nd.y, r: RAYON,
        fill: nd.cache ? "#e9ecef" : c.fond, stroke: nd.cache ? "#868e96" : c.bord,
      }));
      const t = element("text", { x: nd.x, y: nd.y + 4, "text-anchor": "middle", fill: "#1f2328" });
      t.textContent = `f(${nd.k})`;
      g.appendChild(t);
      const titre = element("title", {});
      titre.textContent = nd.cache
        ? `fib(${nd.k}) : déjà dans le cache, aucun nouvel appel (appel n° ${nd.ordre})`
        : `fib(${nd.k}) — appel n° ${nd.ordre}`;
      g.appendChild(titre);
      gNoeuds.appendChild(g);
    })(racine);

    // Survol : on met en évidence tous les appels de même argument
    gNoeuds.querySelectorAll(".noeud-fib").forEach(g => {
      g.addEventListener("mouseenter", () => {
        svg.classList.add("arbre-attenue");
        svg.querySelectorAll(`.noeud-fib[data-k="${g.dataset.k}"]`).forEach(x => x.classList.add("surligne"));
      });
      g.addEventListener("mouseleave", () => {
        svg.classList.remove("arbre-attenue");
        svg.querySelectorAll(".surligne").forEach(x => x.classList.remove("surligne"));
      });
    });

    zone.innerHTML = "";
    zone.appendChild(svg);

    const valeurs = [0, 1];
    for (let i = 2; i <= n; i++) valeurs.push(valeurs[i - 1] + valeurs[i - 2]);
    stat.innerHTML = memo
      ? `<code>fib(${n}) = ${valeurs[n]}</code> — <strong>${total}</strong> appels au total, dont ` +
        `<strong>${lecturesCache}</strong> simples lectures dans le cache (nœuds gris en pointillés). ` +
        `Chaque valeur n'est calculée qu'une fois : le nombre d'appels est linéaire (2n − 1).`
      : `<code>fib(${n}) = ${valeurs[n]}</code> — <strong>${total}</strong> appels au total ` +
        `(= 2F<sub>${n + 1}</sub> − 1). Nombre de fois où chaque valeur est recalculée :`;
    compteurs.innerHTML = memo ? "" : Object.keys(parK).sort((a, b) => b - a)
      .map(k => `<span>fib(${k}) × ${parK[k]}</span>`).join("");
  }

  entreeN.addEventListener("input", dessiner);
  caseMemo.addEventListener("change", dessiner);
  dessiner();
})();
