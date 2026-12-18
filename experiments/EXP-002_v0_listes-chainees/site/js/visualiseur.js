/* ==========================================================
   Visualiseur interactif de liste chaînée
   Utilise LC.renderList (main.js) pour dessiner chaque état.
   ========================================================== */

(function () {
  "use strict";

  const MAX = 9;
  let values = [3, 7, 12];
  let kind = "simple";
  let busy = false;

  const $ = (id) => document.getElementById(id);
  const canvas = () => $("viz-canvas");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms * speed()));
  const speed = () => Number($("viz-speed").value);

  function spec(extra) {
    return Object.assign({ kind, values: values.slice(), ptrs: [{ name: "tete", to: values.length ? "n0" : null, x: 0 }] }, extra || {});
  }

  function draw(extra) {
    const s = spec(extra);
    if (s.values.length === 0 && !(s.nodes && s.nodes.length)) {
      s.ptrs = [{ name: "tete", to: null, x: 0 }];
    }
    canvas().innerHTML = window.LC.renderList(s);
  }

  function log(code, cost) {
    const div = document.createElement("div");
    div.innerHTML = escape(code) + (cost ? ` <span class="cost">// ${escape(cost)}</span>` : "");
    const box = $("viz-log");
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function escape(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function readValue() {
    const v = parseInt($("viz-value").value, 10);
    if (Number.isNaN(v)) {
      alert("Entrez une valeur entière.");
      return null;
    }
    return v;
  }

  function lock(b) {
    busy = b;
    document.querySelectorAll(".viz-controls button, .viz-controls select:not(#viz-speed), .viz-controls input").forEach((el) => (el.disabled = b));
  }

  async function run(fn) {
    if (busy) return;
    lock(true);
    try { await fn(); } finally { lock(false); draw(); }
  }

  function full() {
    if (values.length >= MAX) {
      alert(`Le visualiseur est limité à ${MAX} maillons.`);
      return true;
    }
    return false;
  }

  const fnPrefix = () => (kind === "double" ? "_d" : kind === "circular" ? "_c" : "");

  /* ---------- Opérations ---------- */

  async function ajouterTete() {
    const v = readValue();
    if (v === null || full()) return;
    const hasHead = values.length > 0;
    draw({ minX: -0.6, nodes: [{ id: "m", v, x: -0.6, y: 1, cls: "new" }], links: [["m", null]], ptrs: [{ name: "tete", to: hasHead ? "n0" : null, x: 0 }, { name: "m", to: "m" }] });
    await sleep(700);
    if (hasHead) {
      draw({ minX: -0.6, nodes: [{ id: "m", v, x: -0.6, y: 1, cls: "new" }], links: [["m", "n0", "new"]], ptrs: [{ name: "tete", to: "n0" }, { name: "m", to: "m" }] });
      await sleep(900);
    }
    values.unshift(v);
    draw({ cls: { n0: "new" } });
    log(`ajouter_tete${fnPrefix()}(&l, ${v});`, "O(1) : aucun parcours");
    await sleep(600);
  }

  async function ajouterQueue() {
    const v = readValue();
    if (v === null || full()) return;
    let visited = 0;
    if (kind === "simple" && values.length > 0) {
      for (let i = 0; i < values.length; i++) {
        draw({ cls: { ["n" + i]: "hl" }, ptrs: [{ name: "tete", to: "n0" }, { name: "p", to: "n" + i }] });
        visited++;
        await sleep(500);
      }
    }
    values.push(v);
    const last = "n" + (values.length - 1);
    draw({ cls: { [last]: "new" } });
    if (kind === "simple") log(`ajouter_queue(&l, ${v});`, `O(n) : ${visited} maillon(s) parcouru(s) pour trouver le dernier`);
    else log(`ajouter_queue${fnPrefix()}(&l, ${v});`, "O(1) grâce au pointeur de queue");
    await sleep(600);
  }

  async function insererPosition() {
    const v = readValue();
    const pos = parseInt($("viz-pos").value, 10);
    if (v === null || full()) return;
    if (Number.isNaN(pos) || pos < 0 || pos > values.length) {
      log(`inserer_position(&l, ${$("viz-pos").value}, ${v});`, `refusé : position invalide (0..${values.length})`);
      return;
    }
    if (pos === 0) return ajouterTete();
    for (let i = 0; i < pos; i++) {
      draw({ cls: { ["n" + i]: "hl" }, ptrs: [{ name: "tete", to: "n0" }, { name: "p", to: "n" + i }] });
      await sleep(500);
    }
    const p = "n" + (pos - 1);
    const nextId = pos < values.length ? "n" + pos : null;
    const base = { cls: { [p]: "hl" }, nodes: [{ id: "m", v, x: pos - 0.5 + 0.25, y: 1, cls: "new" }] };
    const ptrs = [{ name: "tete", to: "n0" }, { name: "p", to: p }, { name: "m", to: "m" }];
    if (kind === "circular" && nextId === null) {
      // en fin de liste circulaire, le suivant du nouveau maillon est la tête
      draw(Object.assign({}, base, { links: [["m", "n0", "new"]], ptrs }));
    } else {
      draw(Object.assign({}, base, { links: [["m", nextId, "new"]], ptrs }));
    }
    await sleep(900);
    draw(Object.assign({}, base, { cut: [p], links: [[p, "m", "new"], ["m", nextId === null && kind === "circular" ? "n0" : nextId, "new"]], ptrs }));
    await sleep(900);
    values.splice(pos, 0, v);
    draw({ cls: { ["n" + pos]: "new" } });
    log(`inserer_position(&l, ${pos}, ${v});`, `O(k) : ${pos} maillon(s) parcouru(s), puis 2 pointeurs modifiés`);
    await sleep(600);
  }

  async function supprimerTete() {
    if (values.length === 0) {
      log("supprimer_tete(&l, &v);", "liste vide : renvoie false");
      return;
    }
    draw({ cls: { n0: "del" }, ptrs: [{ name: "tete", to: "n0" }, { name: "a_suppr", to: "n0" }] });
    await sleep(800);
    if (values.length > 1) {
      draw({ cls: { n0: "del" }, ptrs: [{ name: "a_suppr", to: "n0" }, { name: "tete", to: "n1" }] });
      await sleep(800);
    }
    const v = values.shift();
    log("supprimer_tete(&l, &v);", `O(1) : v = ${v}, maillon libéré`);
  }

  async function supprimerValeur() {
    const v = readValue();
    if (v === null) return;
    let i = 0;
    for (; i < values.length; i++) {
      draw({ cls: { ["n" + i]: values[i] === v ? "del" : "hl" }, ptrs: [{ name: "tete", to: "n0" }, { name: "p", to: "n" + i }] });
      await sleep(500);
      if (values[i] === v) break;
    }
    if (i === values.length) {
      if (values.length) draw({ ptrs: [{ name: "tete", to: "n0" }, { name: "p", to: null, x: values.length - 0.03, shared: kind !== "circular" }] });
      log(`supprimer_valeur(&l, ${v});`, `${v} absent : ${i} maillon(s) parcouru(s), renvoie false`);
      await sleep(700);
      return;
    }
    if (i > 0 && i < values.length - 1 && kind !== "circular") {
      draw({ cls: { ["n" + (i - 1)]: "hl", ["n" + i]: "del" }, cut: ["n" + (i - 1)], links: [["n" + (i - 1), "n" + (i + 1), "new", "loop"]], ptrs: [{ name: "tete", to: "n0" }, { name: "prec", to: "n" + (i - 1) }] });
      await sleep(1000);
    }
    values.splice(i, 1);
    log(`supprimer_valeur(&l, ${v});`, `${i + 1} maillon(s) examiné(s) ; court-circuit puis free`);
  }

  async function rechercher() {
    const v = readValue();
    if (v === null) return;
    for (let i = 0; i < values.length; i++) {
      draw({ cls: { ["n" + i]: values[i] === v ? "new" : "hl" }, ptrs: [{ name: "tete", to: "n0" }, { name: "p", to: "n" + i }] });
      await sleep(550);
      if (values[i] === v) {
        log(`rechercher(l, ${v});`, `trouvé à l'indice ${i} après ${i + 1} comparaison(s)`);
        await sleep(700);
        return;
      }
    }
    if (values.length) {
      draw({ ptrs: [{ name: "tete", to: "n0" }, { name: "p", to: null, x: values.length - 0.03, shared: kind !== "circular" }] });
      await sleep(700);
    }
    log(`rechercher(l, ${v});`, `absent : renvoie NULL après ${values.length} comparaison(s)`);
  }

  async function inverser() {
    if (kind !== "simple") {
      log("// l'animation d'inversion n'est proposée que pour la liste simple", "");
      return;
    }
    const n = values.length;
    if (n < 2) {
      log("l = inverser(l);", "0 ou 1 élément : rien à faire");
      return;
    }
    const dx = 150;
    // état k : les k premiers maillons sont inversés
    for (let k = 0; k <= n; k++) {
      const cut = [];
      const links = [];
      for (let j = 0; j < k; j++) {
        cut.push("n" + j);
        links.push(["n" + j, j === 0 ? null : "n" + (j - 1), j === k - 1 ? "new" : ""]);
      }
      const ptrs = [];
      ptrs.push(k === 0 ? { name: "prec", to: null, x: -0.7 } : { name: "prec", to: "n" + (k - 1) });
      ptrs.push(k < n ? { name: "cour", to: "n" + k } : { name: "cour", to: null, x: n - 0.1 });
      canvas().innerHTML = window.LC.renderList({ dx, minX: -0.8, values: values.slice(), cut, links, ptrs });
      await sleep(900);
    }
    values.reverse();
    log("l = inverser(l);", `O(n) : ${n} flèches retournées, aucune allocation`);
  }

  async function aleatoire() {
    const n = 3 + Math.floor(Math.random() * 4);
    values = Array.from({ length: n }, () => Math.floor(Math.random() * 50));
    log(`/* nouvelle liste aléatoire de ${n} éléments */`, "");
  }

  async function vider() {
    for (let i = 0; i < values.length; i++) {
      draw({ cls: Object.fromEntries(values.map((_, j) => ["n" + j, j <= i ? "del" : ""])), ptrs: [{ name: "tete", to: "n0" }, { name: "p", to: "n" + i }] });
      await sleep(350);
    }
    const n = values.length;
    values = [];
    log("liberer(&l);", `${n} appel(s) à free, puis l = NULL`);
  }

  /* ---------- Initialisation ---------- */

  document.addEventListener("DOMContentLoaded", () => {
    if (!$("viz-canvas")) return;
    const bind = (id, fn) => $(id).addEventListener("click", () => run(fn));
    bind("btn-tete", ajouterTete);
    bind("btn-queue", ajouterQueue);
    bind("btn-pos", insererPosition);
    bind("btn-suppr-tete", supprimerTete);
    bind("btn-suppr-val", supprimerValeur);
    bind("btn-rech", rechercher);
    bind("btn-inv", inverser);
    bind("btn-alea", aleatoire);
    bind("btn-vider", vider);
    $("viz-kind").addEventListener("change", (e) => {
      kind = e.target.value;
      log(`/* représentation : ${e.target.selectedOptions[0].textContent} */`, "");
      draw();
    });
    $("viz-clear-log").addEventListener("click", () => ($("viz-log").innerHTML = ""));
    log("Liste l = NULL; ajouter_queue(&l, 3); ajouter_queue(&l, 7); ajouter_queue(&l, 12);", "état initial");
    draw();
  });
})();
