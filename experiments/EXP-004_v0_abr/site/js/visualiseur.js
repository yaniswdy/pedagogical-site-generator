/* =========================================================
   visualiseur.js — ABR interactif avec animations pas à pas
   Les algorithmes sont ceux du cours (suppression par successeur).
   ========================================================= */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const stage = $('stage');
  const logBox = $('log');
  const input = $('cle');
  const speed = $('vitesse');
  const seqOut = $('sequence');
  let root = null;
  let busy = false;

  /* ---------- Structure de données ---------- */
  function node(key) { return { key: key, left: null, right: null }; }

  function insert(a, x) {
    if (a === null) return node(x);
    if (x < a.key) a.left = insert(a.left, x);
    else if (x > a.key) a.right = insert(a.right, x);
    return a;
  }
  function minNode(a) { while (a.left) a = a.left; return a; }
  function remove(a, x) {
    if (a === null) return null;
    if (x < a.key) a.left = remove(a.left, x);
    else if (x > a.key) a.right = remove(a.right, x);
    else {
      if (a.left === null) return a.right;
      if (a.right === null) return a.left;
      const s = minNode(a.right);
      a.key = s.key;
      a.right = remove(a.right, s.key);
    }
    return a;
  }
  function height(a) { return a === null ? -1 : 1 + Math.max(height(a.left), height(a.right)); }
  function size(a) { return a === null ? 0 : 1 + size(a.left) + size(a.right); }

  /* ---------- Affichage ---------- */
  function draw(marks, order) {
    stage.innerHTML = '';
    stage.appendChild(ABR.render(root, {
      marks: marks || {},
      order: order || [],
      empty: 'Arbre vide — insérez une clé'
    }));
    $('st-taille').textContent = size(root);
    $('st-hauteur').textContent = height(root);
    const n = size(root);
    $('st-hmin').textContent = n === 0 ? '−1' : Math.floor(Math.log2(n));
    $('st-infixe').textContent = ABR.inorderKeys(root).join(' ') || '—';
  }

  function log(html, cls) {
    const p = document.createElement('p');
    if (cls) p.className = cls;
    p.innerHTML = html;
    logBox.appendChild(p);
    logBox.scrollTop = logBox.scrollHeight;
  }

  const delay = () => new Promise(r => setTimeout(r, Number(speed.value)));

  function setBusy(b) {
    busy = b;
    document.querySelectorAll('.panel button').forEach(btn => { btn.disabled = b; });
  }

  function readKey() {
    const v = input.value.trim();
    if (!/^-?\d+$/.test(v)) {
      log('Veuillez saisir un entier.', 'ko');
      input.focus();
      return null;
    }
    const x = Number(v);
    if (x < 0 || x > 999) {
      log('Les clés doivent être comprises entre 0 et 999.', 'ko');
      return null;
    }
    return x;
  }

  /* Anime la descente vers x ; renvoie le chemin (liste des clés comparées). */
  async function descend(x, verb) {
    const path = [];
    let a = root;
    const marks = {};
    while (a) {
      path.push(a.key);
      marks[a.key] = 'path';
      draw(marks);
      if (x === a.key) {
        log(x + ' = ' + a.key + ' : trouvé.');
        return { path: path, found: a };
      }
      if (x < a.key) log(x + ' &lt; ' + a.key + ' : on descend à gauche.');
      else log(x + ' &gt; ' + a.key + ' : on descend à droite.');
      await delay();
      a = x < a.key ? a.left : a.right;
    }
    log('Sous-arbre vide : ' + x + ' est absente' + (verb ? ' — ' + verb : '') + '.');
    return { path: path, found: null };
  }

  /* ---------- Opérations ---------- */
  async function opInsert() {
    const x = readKey();
    if (x === null) return;
    setBusy(true);
    log('Insertion de ' + x, 'op');
    const r = await descend(x, 'on crée une feuille ici');
    if (r.found) {
      log('Clé déjà présente, rien à faire.', 'ko');
      const m = {}; r.path.forEach(k => { m[k] = 'path'; }); m[x] = 'found';
      draw(m);
    } else {
      root = insert(root, x);
      const m = {}; r.path.forEach(k => { m[k] = 'path'; }); m[x] = 'new';
      draw(m);
      log('Insertion terminée (' + (r.path.length) + ' comparaison' + (r.path.length > 1 ? 's' : '') + ').', 'ok');
    }
    setBusy(false);
    input.select();
  }

  async function opSearch() {
    const x = readKey();
    if (x === null) return;
    setBusy(true);
    log('Recherche de ' + x, 'op');
    const r = await descend(x);
    const m = {}; r.path.forEach(k => { m[k] = 'path'; });
    if (r.found) { m[x] = 'found'; log('Trouvée en ' + r.path.length + ' comparaison(s).', 'ok'); }
    else log('Absente (' + r.path.length + ' comparaison(s)).', 'ko');
    draw(m);
    setBusy(false);
  }

  async function opDelete() {
    const x = readKey();
    if (x === null) return;
    setBusy(true);
    log('Suppression de ' + x, 'op');
    const r = await descend(x, 'rien à supprimer');
    if (!r.found) {
      draw({});
      setBusy(false);
      return;
    }
    const z = r.found;
    const m = {}; r.path.forEach(k => { m[k] = 'path'; }); m[x] = 'del';
    draw(m);
    await delay();
    if (!z.left && !z.right) {
      log('Cas 1 : ' + x + ' est une feuille, on la retire.');
    } else if (!z.left || !z.right) {
      const c = (z.left || z.right).key;
      log('Cas 2 : ' + x + ' a un seul fils (' + c + '), qui prend sa place.');
      m[c] = 'hl';
      draw(m);
      await delay();
    } else {
      log('Cas 3 : ' + x + ' a deux fils. On cherche son successeur (minimum du sous-arbre droit).');
      let s = z.right;
      m[s.key] = 'path';
      draw(m);
      await delay();
      while (s.left) {
        s = s.left;
        m[s.key] = 'path';
        draw(m);
        await delay();
      }
      m[s.key] = 'succ';
      draw(m);
      log('Successeur : ' + s.key + '. On copie ' + s.key + ' à la place de ' + x +
        ', puis on supprime l\'ancien nœud ' + s.key + ' (' + (s.right ? 'cas 2' : 'cas 1') + ').');
      await delay();
      root = remove(root, x);
      const m2 = {}; m2[s.key] = 'succ';
      draw(m2);
      log('Suppression terminée.', 'ok');
      setBusy(false);
      return;
    }
    root = remove(root, x);
    draw({});
    log('Suppression terminée.', 'ok');
    setBusy(false);
  }

  function traversal(kind) {
    const out = [];
    function go(a) {
      if (!a) return;
      if (kind === 'prefixe') out.push(a.key);
      go(a.left);
      if (kind === 'infixe') out.push(a.key);
      go(a.right);
      if (kind === 'postfixe') out.push(a.key);
    }
    if (kind === 'largeur') {
      const file = root ? [root] : [];
      while (file.length) {
        const a = file.shift();
        out.push(a.key);
        if (a.left) file.push(a.left);
        if (a.right) file.push(a.right);
      }
    } else {
      go(root);
    }
    return out;
  }

  const NAMES = { prefixe: 'préfixe', infixe: 'infixe', postfixe: 'postfixe', largeur: 'en largeur' };
  async function opTraverse(kind) {
    if (!root) { log('L\'arbre est vide.', 'ko'); return; }
    setBusy(true);
    log('Parcours ' + NAMES[kind], 'op');
    const seq = traversal(kind);
    const visited = [];
    for (const k of seq) {
      visited.push(k);
      const m = {}; m[k] = 'hl';
      draw(m, visited);
      seqOut.textContent = visited.join(' ');
      await delay();
    }
    draw({}, visited);
    log(NAMES[kind] + ' : ' + seq.join(' '), 'ok');
    setBusy(false);
  }

  function opRandom() {
    root = null;
    const keys = new Set();
    while (keys.size < 10) keys.add(1 + Math.floor(Math.random() * 99));
    const arr = Array.from(keys);
    arr.forEach(k => { root = insert(root, k); });
    log('Nouvel arbre aléatoire', 'op');
    log('Ordre d\'insertion : ' + arr.join(', '));
    seqOut.textContent = '';
    draw({});
  }

  function opSorted() {
    root = null;
    for (let k = 1; k <= 10; k++) root = insert(root, k);
    log('Insertion de 1, 2, …, 10 dans l\'ordre', 'op');
    log('Arbre filiforme : hauteur ' + height(root) + ' au lieu de ' + Math.floor(Math.log2(10)) + ' au mieux.', 'ko');
    seqOut.textContent = '';
    draw({});
  }

  function opSequence() {
    const txt = $('liste').value;
    const keys = txt.split(/[\s,;]+/).filter(Boolean).map(Number);
    if (keys.length === 0 || keys.some(k => !Number.isInteger(k) || k < 0 || k > 999)) {
      log('Saisissez une liste d\'entiers entre 0 et 999 séparés par des virgules ou des espaces.', 'ko');
      return;
    }
    keys.forEach(k => { root = insert(root, k); });
    log('Insertion de la suite ' + keys.join(', '), 'op');
    draw({});
  }

  function opClear() {
    root = null;
    seqOut.textContent = '';
    log('Arbre vidé', 'op');
    draw({});
  }

  /* ---------- Branchements ---------- */
  $('btn-inserer').addEventListener('click', opInsert);
  $('btn-chercher').addEventListener('click', opSearch);
  $('btn-supprimer').addEventListener('click', opDelete);
  $('btn-aleatoire').addEventListener('click', opRandom);
  $('btn-trie').addEventListener('click', opSorted);
  $('btn-vider').addEventListener('click', opClear);
  $('btn-suite').addEventListener('click', opSequence);
  document.querySelectorAll('[data-parcours]').forEach(b => {
    b.addEventListener('click', () => opTraverse(b.dataset.parcours));
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !busy) { e.preventDefault(); opInsert(); }
  });

  // Arbre de départ : celui du cours
  [8, 3, 10, 1, 6, 14, 4, 7, 13].forEach(k => { root = insert(root, k); });
  log('Arbre de départ : celui du cours (insertions 8, 3, 10, 1, 6, 14, 4, 7, 13).', 'op');
  draw({});
})();
