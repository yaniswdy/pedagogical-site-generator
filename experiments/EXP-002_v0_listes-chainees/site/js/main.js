/* ==========================================================
   Listes chaînées — scripts communs à toutes les pages
   - menu latéral et navigation précédent / suivant
   - thème clair / sombre
   - coloration syntaxique (C, Python) et bouton « copier »
   - onglets de langages, pas-à-pas, quiz, filtres d'exercices
   - rendu des schémas de listes (SVG) décrits en JSON
   ========================================================== */

(function () {
  "use strict";

  /* ---------------- Plan du site ---------------- */

  const PAGES = [
    { file: "index.html", num: "", title: "Accueil" },
    { section: "Cours" },
    { file: "01-motivation.html", num: "1", title: "Pourquoi des listes chaînées ?" },
    { file: "02-structure.html", num: "2", title: "Maillons et pointeurs" },
    { file: "03-parcours.html", num: "3", title: "Parcourir une liste" },
    { file: "04-insertion.html", num: "4", title: "Insérer un élément" },
    { file: "05-suppression.html", num: "5", title: "Supprimer et libérer" },
    { file: "06-variantes.html", num: "6", title: "Variantes de listes" },
    { file: "07-complexite.html", num: "7", title: "Complexité et choix" },
    { section: "Pratique" },
    { file: "08-exercices.html", num: "8", title: "Exercices corrigés" },
    { file: "visualiseur.html", num: "▶", title: "Visualiseur interactif" },
    { file: "aide-memoire.html", num: "★", title: "Aide-mémoire" },
  ];

  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  function buildSidebar() {
    const aside = document.querySelector(".sidebar");
    if (!aside) return;
    let html =
      '<a class="brand" href="index.html"><span class="brand-logo"><span></span><i></i><span></span><i></i><span></span></span>Listes chaînées</a><nav><ol>';
    for (const p of PAGES) {
      if (p.section) {
        html += `<li class="nav-section">${p.section}</li>`;
        continue;
      }
      const active = p.file === current ? " active" : "";
      html += `<li><a class="${active.trim()}" href="${p.file}"><span class="num">${p.num}</span>${p.title}</a></li>`;
    }
    html += '</ol></nav><button class="theme-toggle" type="button">◐ Thème clair / sombre</button>';
    aside.innerHTML = html;

    aside.querySelector(".theme-toggle").addEventListener("click", () => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      setTheme(dark ? "light" : "dark");
    });

    const btn = document.createElement("button");
    btn.className = "menu-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", "Ouvrir le menu");
    btn.textContent = "☰";
    btn.addEventListener("click", () => aside.classList.toggle("open"));
    document.body.appendChild(btn);
  }

  function buildPageNav() {
    const nav = document.querySelector(".page-nav");
    if (!nav) return;
    const list = PAGES.filter((p) => p.file);
    const i = list.findIndex((p) => p.file === current);
    if (i < 0) return;
    let html = "";
    if (i > 0) {
      const p = list[i - 1];
      html += `<a href="${p.file}"><span class="dir">← Précédent</span>${p.title}</a>`;
    } else html += "<span></span>";
    if (i < list.length - 1) {
      const n = list[i + 1];
      html += `<a class="next" href="${n.file}"><span class="dir">Suivant →</span>${n.title}</a>`;
    }
    nav.innerHTML = html;
  }

  /* ---------------- Thème ---------------- */

  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("lc-theme", t); } catch (e) { /* stockage indisponible */ }
  }

  (function initTheme() {
    let t = null;
    try { t = localStorage.getItem("lc-theme"); } catch (e) { /* ignore */ }
    if (!t && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) t = "dark";
    if (t) document.documentElement.setAttribute("data-theme", t);
  })();

  /* ---------------- Coloration syntaxique ---------------- */

  const LANGS = {
    c: {
      label: "C",
      keywords: "if else while for do return break continue switch case default sizeof typedef struct union enum static const extern goto",
      types: "int char float double void long short unsigned signed bool size_t FILE Maillon Liste MaillonD ListeD File Pile",
      nulls: "NULL true false",
      lineComment: "//",
      blockComment: true,
      preproc: true,
    },
    python: {
      label: "Python",
      keywords: "def class return if elif else while for in not and or is pass break continue import from as with lambda yield raise try except finally del global nonlocal",
      types: "int str float list dict bool self Maillon Liste",
      nulls: "None True False",
      lineComment: "#",
      blockComment: false,
      preproc: false,
    },
    text: { label: "Sortie", keywords: "", types: "", nulls: "", lineComment: null },
  };

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlight(src, langName) {
    const lang = LANGS[langName];
    if (!lang || langName === "text") return escapeHtml(src);
    const kw = new Set(lang.keywords.split(" "));
    const ty = new Set(lang.types.split(" "));
    const nu = new Set(lang.nulls.split(" "));
    let out = "";
    let i = 0;
    const n = src.length;
    const wrap = (cls, s) => `<span class="${cls}">${escapeHtml(s)}</span>`;
    let lineStart = true;

    while (i < n) {
      const c = src[i];
      const rest2 = src.substr(i, 2);

      // directive préprocesseur (C) : ligne commençant par #
      if (lang.preproc && c === "#" && lineStart) {
        let j = src.indexOf("\n", i);
        if (j < 0) j = n;
        out += wrap("tok-pre", src.slice(i, j));
        i = j;
        continue;
      }
      // commentaire ligne
      if (lang.lineComment && src.startsWith(lang.lineComment, i)) {
        let j = src.indexOf("\n", i);
        if (j < 0) j = n;
        out += wrap("tok-com", src.slice(i, j));
        i = j;
        continue;
      }
      // commentaire bloc
      if (lang.blockComment && rest2 === "/*") {
        let j = src.indexOf("*/", i + 2);
        j = j < 0 ? n : j + 2;
        out += wrap("tok-com", src.slice(i, j));
        i = j;
        continue;
      }
      // chaîne / caractère
      if (c === '"' || c === "'") {
        let j = i + 1;
        while (j < n && src[j] !== c && src[j] !== "\n") {
          if (src[j] === "\\") j++;
          j++;
        }
        j = Math.min(j + 1, n);
        out += wrap("tok-str", src.slice(i, j));
        i = j;
        lineStart = false;
        continue;
      }
      // nombre
      if (/[0-9]/.test(c) && !/[A-Za-z_0-9]/.test(src[i - 1] || "")) {
        const m = /^(0x[0-9a-fA-F]+|[0-9]+(\.[0-9]+)?)/.exec(src.slice(i));
        out += wrap("tok-num", m[0]);
        i += m[0].length;
        lineStart = false;
        continue;
      }
      // identifiant
      if (/[A-Za-z_]/.test(c)) {
        const m = /^[A-Za-z_][A-Za-z_0-9]*/.exec(src.slice(i));
        const w = m[0];
        const after = src.slice(i + w.length);
        let cls = null;
        if (kw.has(w)) cls = "tok-kw";
        else if (nu.has(w)) cls = "tok-null";
        else if (ty.has(w)) cls = "tok-type";
        else if (/^\s*\(/.test(after)) cls = "tok-fn";
        out += cls ? wrap(cls, w) : escapeHtml(w);
        i += w.length;
        lineStart = false;
        continue;
      }
      if (c === "\n") lineStart = true;
      else if (c !== " " && c !== "\t") lineStart = false;
      out += escapeHtml(c);
      i++;
    }
    return out;
  }

  function initCode() {
    document.querySelectorAll("pre > code").forEach((code) => {
      const pre = code.parentElement;
      const m = /lang-(\w+)/.exec(code.className);
      const lang = m ? m[1] : "c";
      // supprime l'éventuel saut de ligne initial / final
      const src = code.textContent.replace(/^\n/, "").replace(/\s+$/, "");
      code.innerHTML = highlight(src, lang);

      if (pre.parentElement.classList.contains("code")) return;
      const wrapper = document.createElement("div");
      wrapper.className = "code";
      const header = document.createElement("div");
      header.className = "code-header";
      const title = pre.dataset.title || (LANGS[lang] ? LANGS[lang].label : lang);
      header.innerHTML = `<span>${escapeHtml(title)}</span>`;
      if (lang !== "text") {
        const b = document.createElement("button");
        b.className = "copy-btn";
        b.type = "button";
        b.textContent = "Copier";
        b.addEventListener("click", () => {
          const done = () => {
            b.textContent = "Copié ✓";
            setTimeout(() => (b.textContent = "Copier"), 1400);
          };
          if (navigator.clipboard) navigator.clipboard.writeText(src).then(done, () => fallbackCopy(src, done));
          else fallbackCopy(src, done);
        });
        header.appendChild(b);
      }
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(header);
      wrapper.appendChild(pre);
    });
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
    ta.remove();
  }

  /* ---------------- Onglets de langages ---------------- */

  function initTabs() {
    let pref = null;
    try { pref = localStorage.getItem("lc-lang"); } catch (e) { /* ignore */ }
    const groups = document.querySelectorAll(".tabs");
    function select(label) {
      groups.forEach((g) => {
        const panels = g.querySelectorAll(":scope > .tab-panel");
        const has = [...panels].some((p) => p.dataset.label === label);
        if (!has) return;
        panels.forEach((p) => p.classList.toggle("active", p.dataset.label === label));
        g.querySelectorAll(".tab-buttons button").forEach((b) => b.classList.toggle("active", b.textContent === label));
      });
    }
    groups.forEach((g) => {
      const panels = g.querySelectorAll(":scope > .tab-panel");
      const bar = document.createElement("div");
      bar.className = "tab-buttons";
      panels.forEach((p, k) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = p.dataset.label;
        b.addEventListener("click", () => {
          select(p.dataset.label);
          try { localStorage.setItem("lc-lang", p.dataset.label); } catch (e) { /* ignore */ }
        });
        bar.appendChild(b);
        if (k === 0) { b.classList.add("active"); p.classList.add("active"); }
      });
      g.insertBefore(bar, g.firstChild);
    });
    if (pref) select(pref);
  }

  /* ---------------- Schémas de listes (SVG) ----------------
     Description JSON (attribut data-list) :
     {
       "values": [3, 7, 12],          // maillons n0, n1, n2 alignés et chaînés
       "kind": "simple" | "double" | "circular",
       "nodes": [{"id":"x","v":5,"x":1.5,"y":1,"cls":"new"}], // maillons supplémentaires
       "cls": {"n1":"hl"},            // classes : hl (surligné), new (nouveau), del (supprimé)
       "cut": ["n0"],                 // supprime le lien automatique sortant de ces maillons
       "links": [["x","n2","new"], ["n0","x","new"], ["n2",null]], // liens ajoutés
       "ptrs": [{"name":"tete","to":"n0"}, {"name":"p","to":null,"x":3}],
       "sub": {"n0":"@0x1a40"},       // texte sous un maillon
       "nullPtr": false               // false : pas de NULL final automatique
     }
  ----------------------------------------------------------- */

  let svgCounter = 0;

  function renderList(spec) {
    const kind = spec.kind || "simple";
    const dbl = kind === "double";
    const W = dbl ? 104 : 84;    // largeur d'un maillon
    const H = 40;                // hauteur d'un maillon
    const DX = spec.dx || (dbl ? 150 : 128); // espacement horizontal
    const DY = 105;              // espacement vertical
    const valW = dbl ? 52 : 54;
    const sideW = dbl ? 26 : 30;
    const ML = dbl ? 80 : 20;    // marge gauche
    const hasPtrs = (spec.ptrs || []).length > 0;
    const MT = hasPtrs ? 58 : 18; // marge haute (étiquettes de pointeurs)
    const uid = "m" + ++svgCounter;

    // --- maillons ---
    const nodes = [];
    const byId = {};
    (spec.values || []).forEach((v, k) => {
      const nd = { id: "n" + k, v, x: k, y: 0 };
      nodes.push(nd);
    });
    (spec.nodes || []).forEach((nd) => nodes.push(Object.assign({ y: 0 }, nd)));
    // décalage si des maillons ont une abscisse négative (ex. insertion en tête)
    // ("minX" permet d'imposer le même cadrage à toutes les étapes d'un pas-à-pas)
    const shift = Math.max(0, -(spec.minX || 0), ...nodes.map((nd) => -nd.x));
    nodes.forEach((nd) => {
      byId[nd.id] = nd;
      nd.cls = (spec.cls && spec.cls[nd.id]) || nd.cls || "";
      nd.px = ML + (nd.x + shift) * DX;
      nd.py = MT + nd.y * DY;
    });

    // --- liens ---
    const cut = new Set(spec.cut || []);
    const links = [];
    const chain = (spec.values || []).map((_, k) => "n" + k);
    chain.forEach((id, k) => {
      if (cut.has(id)) return;
      if (k < chain.length - 1) links.push({ from: id, to: chain[k + 1], cls: "" });
      else if (kind === "circular") links.push({ from: id, to: chain[0], cls: "", loop: true });
      else if (spec.nullPtr !== false) links.push({ from: id, to: null, cls: "" });
    });
    (spec.links || []).forEach((l) => links.push({ from: l[0], to: l[1], cls: l[2] || "", loop: l[3] === "loop" }));

    // liens « précédent » (listes doublement chaînées)
    const prevLinks = [];
    if (dbl) {
      const cutPrev = new Set(spec.cutPrev || []);
      chain.forEach((id, k) => {
        if (cutPrev.has(id)) return;
        prevLinks.push({ from: id, to: k > 0 ? chain[k - 1] : null, cls: "prev" });
      });
      (spec.prevLinks || []).forEach((l) => prevLinks.push({ from: l[0], to: l[1], cls: "prev " + (l[2] || "") }));
    }

    // --- dimensions ---
    let maxX = 0, maxY = 0;
    nodes.forEach((nd) => { maxX = Math.max(maxX, nd.px + W); maxY = Math.max(maxY, nd.py + H); });
    (spec.ptrs || []).forEach((p) => { if (p.to === null) maxX = Math.max(maxX, ML + (p.x + shift) * DX + 40); });
    const width = Math.max(maxX + 90, 200);
    const hasLowerPtr = (spec.ptrs || []).some((p) => p.to && byId[p.to] && byId[p.to].y > 0 && p.below !== false);
    const hasLoop = kind === "circular" || links.some((l) => l.loop);
    const height = maxY + (hasLoop ? 50 : 22) + (hasLowerPtr ? 50 : 0) + (spec.sub ? 18 : 0);

    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" role="img" aria-label="${escapeHtml(spec.aria || "Schéma d'une liste chaînée")}">`;
    s += "<defs>";
    const markers = { a: "var(--text)", n: "var(--green)", d: "var(--red)", p: "var(--accent)", v: "var(--purple)" };
    for (const k in markers) {
      s += `<marker id="${uid}${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:${markers[k]}"/></marker>`;
    }
    s += "</defs>";

    const markerFor = (cls) =>
      cls.includes("new") ? "n" : cls.includes("del") ? "d" : cls.includes("prev") ? "v" : "a";

    const nextDot = (nd) => ({ x: nd.px + W - sideW / 2, y: nd.py + H / 2 - (dbl ? 7 : 0) });
    const prevDot = (nd) => ({ x: nd.px + sideW / 2, y: nd.py + H / 2 + (dbl ? 7 : 0) });

    // --- dessin des liens « suivant » ---
    links.forEach((l) => {
      const a = byId[l.from];
      if (!a) return;
      const d = nextDot(a);
      const mk = `url(#${uid}${markerFor(l.cls)})`;
      s += `<circle class="svg-dot" cx="${d.x}" cy="${d.y}" r="3.5"/>`;
      if (l.to === null) {
        const x2 = d.x + sideW / 2 + 28;
        s += `<line class="svg-arrow ${l.cls}" x1="${d.x}" y1="${d.y}" x2="${x2}" y2="${d.y}" marker-end="${mk}"/>`;
        s += `<text class="svg-null" x="${x2 + 4}" y="${d.y + 4}">NULL</text>`;
        return;
      }
      const b = byId[l.to];
      if (!b) return;
      let path;
      if (l.loop && b.px > a.px && b.py === a.py) {
        // saut vers l'avant en passant sous la ligne (court-circuit d'un maillon)
        const yb = a.py + H + 24;
        const ty = b.py + H / 2 - (dbl ? 7 : 0);
        path = `M${d.x},${d.y} C${d.x + 25},${d.y} ${d.x + 5},${yb} ${d.x + 35},${yb} L${b.px - 35},${yb} C${b.px - 12},${yb} ${b.px - 25},${ty} ${b.px - 1},${ty}`;
      } else if (l.loop || (b.px <= a.px && b.py === a.py)) {
        // retour en arrière : on passe sous la ligne
        const yb = a.py + H + 26;
        path = `M${d.x},${d.y} C${d.x + 40},${d.y} ${d.x + 40},${yb} ${d.x},${yb} L${b.px + valW / 2 + 10},${yb} C${b.px + 8},${yb} ${b.px - 18},${b.py + H / 2} ${b.px - 1},${b.py + H / 2 - (dbl ? 7 : 0)}`;
      } else if (b.px > d.x + 10) {
        const ty = b.py + H / 2 - (dbl ? 7 : 0);
        if (Math.abs(ty - d.y) < 1) path = `M${d.x},${d.y} L${b.px - 1},${ty}`;
        else {
          const mx = (d.x + b.px) / 2;
          path = `M${d.x},${d.y} C${mx},${d.y} ${mx},${ty} ${b.px - 1},${ty}`;
        }
      } else if (b.py > a.py) {
        path = `M${d.x},${d.y} C${d.x + 30},${d.y} ${b.px + W / 2},${b.py - 30} ${b.px + W / 2},${b.py - 1}`;
      } else {
        path = `M${d.x},${d.y} C${d.x + 30},${d.y} ${b.px + W / 2},${b.py + H + 30} ${b.px + W / 2},${b.py + H + 1}`;
      }
      s += `<path class="svg-arrow ${l.cls}" d="${path}" marker-end="${mk}"/>`;
    });

    // --- dessin des liens « précédent » ---
    prevLinks.forEach((l) => {
      const a = byId[l.from];
      if (!a) return;
      const d = prevDot(a);
      const mk = `url(#${uid}${markerFor(l.cls)})`;
      s += `<circle class="svg-dot" cx="${d.x}" cy="${d.y}" r="3.5"/>`;
      if (l.to === null) {
        const x2 = d.x - sideW / 2 - 24;
        s += `<line class="svg-arrow ${l.cls}" x1="${d.x}" y1="${d.y}" x2="${x2}" y2="${d.y}" marker-end="${mk}"/>`;
        s += `<text class="svg-null" x="${x2 - 4}" y="${d.y + 4}" text-anchor="end">NULL</text>`;
        return;
      }
      const b = byId[l.to];
      if (!b) return;
      const tx = b.px + W + 1;
      const ty = b.py + H / 2 + 7;
      let path;
      if (Math.abs(ty - d.y) < 1) path = `M${d.x},${d.y} L${tx},${ty}`;
      else {
        const mx = (d.x + tx) / 2;
        path = `M${d.x},${d.y} C${mx},${d.y} ${mx},${ty} ${tx},${ty}`;
      }
      s += `<path class="svg-arrow ${l.cls}" d="${path}" marker-end="${mk}"/>`;
    });

    // --- maillons ---
    nodes.forEach((nd) => {
      s += `<g class="svg-node ${nd.cls}">`;
      if (dbl) {
        s += `<rect class="cell-prev" x="${nd.px}" y="${nd.py}" width="${sideW}" height="${H}" rx="3"/>`;
        s += `<rect class="cell-val" x="${nd.px + sideW}" y="${nd.py}" width="${valW}" height="${H}"/>`;
        s += `<rect class="cell-ptr" x="${nd.px + sideW + valW}" y="${nd.py}" width="${sideW}" height="${H}" rx="3"/>`;
        s += `<text class="val" x="${nd.px + sideW + valW / 2}" y="${nd.py + H / 2 + 6}" text-anchor="middle">${escapeHtml(String(nd.v))}</text>`;
      } else {
        s += `<rect class="cell-val" x="${nd.px}" y="${nd.py}" width="${valW}" height="${H}" rx="3"/>`;
        s += `<rect class="cell-ptr" x="${nd.px + valW}" y="${nd.py}" width="${sideW}" height="${H}" rx="3"/>`;
        s += `<text class="val" x="${nd.px + valW / 2}" y="${nd.py + H / 2 + 6}" text-anchor="middle">${escapeHtml(String(nd.v))}</text>`;
      }
      s += "</g>";
      // redessine les points au-dessus des rectangles
      if (links.some((l) => l.from === nd.id)) {
        const d = nextDot(nd);
        s += `<circle class="svg-dot" cx="${d.x}" cy="${d.y}" r="3.5"/>`;
      }
      if (prevLinks.some((l) => l.from === nd.id)) {
        const d = prevDot(nd);
        s += `<circle class="svg-dot" cx="${d.x}" cy="${d.y}" r="3.5"/>`;
      }
      if (spec.sub && spec.sub[nd.id]) {
        s += `<text class="svg-cap" x="${nd.px + W / 2}" y="${nd.py + H + 16}" text-anchor="middle">${escapeHtml(spec.sub[nd.id])}</text>`;
      }
    });

    // --- pointeurs externes (tete, p, courant...) ---
    const stack = {};
    (spec.ptrs || []).forEach((p) => {
      const key = p.to === null ? "null" + p.x : p.to;
      const k = (stack[key] = (stack[key] || 0) + 1) - 1;
      const mk = `url(#${uid}p)`;
      if (p.to === null) {
        const x = ML + (p.x + shift) * DX + 10;
        const y = MT + (p.y || 0) * DY;
        s += `<text class="svg-ptr-label" x="${x}" y="${y - 30}" text-anchor="middle">${escapeHtml(p.name)}</text>`;
        s += `<line class="svg-ptr-arrow" x1="${x}" y1="${y - 24}" x2="${x}" y2="${y + 6}" marker-end="${mk}"/>`;
        // "shared": true → le pointeur désigne le NULL déjà dessiné au bout de la liste
        if (!p.shared) s += `<text class="svg-null" x="${x}" y="${y + 22}" text-anchor="middle">NULL</text>`;
        return;
      }
      const nd = byId[p.to];
      if (!nd) return;
      const cx = nd.px + (dbl ? sideW + valW / 2 : valW / 2);
      // plusieurs pointeurs vers le même maillon : étiquettes décalées alternativement
      const labelX = cx + (k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 46);
      const below = nd.y > 0 && p.below !== false;
      if (below) {
        const y0 = nd.py + H;
        s += `<line class="svg-ptr-arrow" x1="${labelX}" y1="${y0 + 30}" x2="${cx}" y2="${y0 + 2}" marker-end="${mk}"/>`;
        s += `<text class="svg-ptr-label" x="${labelX}" y="${y0 + 46}" text-anchor="middle">${escapeHtml(p.name)}</text>`;
      } else {
        const y0 = nd.py;
        s += `<text class="svg-ptr-label" x="${labelX}" y="${y0 - 34}" text-anchor="middle">${escapeHtml(p.name)}</text>`;
        s += `<line class="svg-ptr-arrow" x1="${labelX}" y1="${y0 - 28}" x2="${cx}" y2="${y0 - 2}" marker-end="${mk}"/>`;
      }
    });

    s += "</svg>";
    return s;
  }

  function initDiagrams() {
    document.querySelectorAll("[data-list]").forEach((el) => {
      let spec;
      try {
        spec = JSON.parse(el.dataset.list);
      } catch (e) {
        el.textContent = "Schéma invalide : " + e.message;
        return;
      }
      const cap = el.querySelector("figcaption");
      el.innerHTML = renderList(spec);
      if (cap) el.appendChild(cap);
    });
  }

  /* ---------------- Pas-à-pas ---------------- */

  function initSteppers() {
    document.querySelectorAll(".stepper").forEach((st) => {
      const steps = st.querySelectorAll(".step");
      if (!steps.length) return;
      let i = 0;
      const ctr = document.createElement("div");
      ctr.className = "stepper-controls";
      ctr.innerHTML =
        '<button type="button" data-act="prev">← Étape précédente</button><span class="counter"></span><button type="button" data-act="next">Étape suivante →</button>';
      st.appendChild(ctr);
      const [bPrev, counter, bNext] = ctr.children;
      function show() {
        steps.forEach((s, k) => s.classList.toggle("active", k === i));
        counter.textContent = `Étape ${i + 1} / ${steps.length}`;
        bPrev.disabled = i === 0;
        bNext.disabled = i === steps.length - 1;
      }
      bPrev.addEventListener("click", () => { if (i > 0) { i--; show(); } });
      bNext.addEventListener("click", () => { if (i < steps.length - 1) { i++; show(); } });
      show();
    });
  }

  /* ---------------- Quiz ---------------- */

  function initQuiz() {
    document.querySelectorAll(".quiz").forEach((q) => {
      const answer = q.dataset.answer;
      const fb = q.querySelector(".feedback");
      q.querySelectorAll("input[type=radio]").forEach((inp) => {
        inp.addEventListener("change", () => {
          q.querySelectorAll("label").forEach((l) => l.classList.remove("correct", "wrong"));
          const lab = inp.closest("label");
          const ok = inp.value === answer;
          lab.classList.add(ok ? "correct" : "wrong");
          if (!ok) {
            const good = q.querySelector(`input[value="${answer}"]`);
            if (good) good.closest("label").classList.add("correct");
          }
          if (fb) {
            fb.classList.add("show");
            const head = ok ? "✔ Bonne réponse. " : "✘ Ce n'est pas la bonne réponse. ";
            if (!fb.dataset.orig) fb.dataset.orig = fb.innerHTML;
            fb.innerHTML = "<strong>" + head + "</strong>" + fb.dataset.orig;
          }
        });
      });
    });
  }

  /* ---------------- Filtres d'exercices ---------------- */

  function initFilters() {
    const bar = document.querySelector(".filter-bar");
    if (!bar) return;
    const exos = document.querySelectorAll(".exercise[data-level]");
    bar.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        bar.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        const f = b.dataset.filter;
        exos.forEach((e) => {
          e.style.display = f === "all" || e.dataset.level === f ? "" : "none";
        });
      });
    });
    const toggle = document.getElementById("toggle-all");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const all = document.querySelectorAll("details.solution");
        const open = [...all].some((d) => !d.open);
        all.forEach((d) => (d.open = open));
        toggle.textContent = open ? "Masquer toutes les corrections" : "Afficher toutes les corrections";
      });
    }
  }

  /* ---------------- Initialisation ---------------- */

  window.LC = { renderList, highlight };

  document.addEventListener("DOMContentLoaded", () => {
    buildSidebar();
    buildPageNav();
    initDiagrams();
    initCode();
    initTabs();
    initSteppers();
    initQuiz();
    initFilters();
  });
})();
