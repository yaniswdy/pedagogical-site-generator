/* =========================================================
   arbre.js — analyse et dessin d'arbres binaires en SVG
   ---------------------------------------------------------
   Notation textuelle utilisée dans les pages :
     8(3(1,6(4,7)),10(,14(13,)))
   - une clé (nombre ou identifiant) ;
   - éventuellement suivie de (gauche,droit) ; un fils vide s'écrit
     en laissant la place vide : 10(,14) ;
   - une clé préfixée par ^ représente un sous-arbre quelconque
     (dessiné par un triangle) : y(x(^A,^B),^C).
   ========================================================= */
const ABR = (function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- Analyse de la notation textuelle ---------- */
  function parse(src) {
    const s = String(src).replace(/\s+/g, '');
    if (s === '' || s === '.') return null;
    let i = 0;

    function node() {
      if (i >= s.length || s[i] === ',' || s[i] === ')') return null;
      const m = /^\^?[A-Za-z0-9_]+/.exec(s.slice(i));
      if (!m) throw new Error('Arbre mal formé près de « ' + s.slice(i) + ' »');
      i += m[0].length;
      const tok = m[0];
      const n = { key: tok, left: null, right: null };
      if (tok[0] === '^') {
        n.key = tok.slice(1);
        n.sub = true;
      } else if (/^\d+$/.test(tok)) {
        n.key = Number(tok);
      }
      if (s[i] === '(') {
        i++;
        n.left = node();
        if (s[i] === ',') { i++; n.right = node(); }
        if (s[i] !== ')') throw new Error('« ) » attendue en position ' + i);
        i++;
      }
      return n;
    }

    const root = node();
    if (i !== s.length) throw new Error('Caractères en trop : « ' + s.slice(i) + ' »');
    return root;
  }

  /* ---------- Outils ---------- */
  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function inorderKeys(root) {
    const out = [];
    (function go(n) {
      if (!n) return;
      go(n.left);
      out.push(n.key);
      go(n.right);
    })(root);
    return out;
  }

  /* ---------- Placement ----------
     Abscisse : rang dans le parcours infixe (ce qui, pour un ABR,
     revient à placer les clés dans l'ordre croissant de gauche à droite).
     Ordonnée : profondeur. */
  function layout(root, withNil, dx, dy, pad) {
    function wrap(n, d) {
      if (n === null) return withNil ? { nil: true, d: d, left: null, right: null } : null;
      const w = { node: n, d: d, left: null, right: null };
      if (!n.sub) {
        w.left = wrap(n.left, d + 1);
        w.right = wrap(n.right, d + 1);
      }
      return w;
    }
    const W = wrap(root, 0);
    const list = [];
    let cursor = pad, maxD = 0;
    (function ino(w) {
      if (!w) return;
      ino(w.left);
      const slot = w.nil ? dx * 0.55 : (w.node.sub ? dx * 1.15 : dx);
      w.x = cursor + slot / 2;
      cursor += slot;
      w.y = pad + w.d * dy;
      maxD = Math.max(maxD, w.d);
      list.push(w);
      ino(w.right);
    })(W);
    return { root: W, list: list, width: cursor + pad, maxD: maxD };
  }

  /* ---------- Rendu SVG ----------
     options :
       marks  : { clé: 'path' | 'found' | 'new' | 'bad' | 'del' | 'succ' | 'hl' }
       order  : tableau de clés -> pastilles numérotées (ordre de visite)
       nil    : true pour dessiner les fils vides (petits carrés)
       dx, dy, r : dimensions
       label  : texte alternatif
       empty  : texte affiché pour l'arbre vide */
  function render(root, opts) {
    opts = opts || {};
    const r = opts.r || 17;
    const dx = opts.dx || 46;
    const dy = opts.dy || 62;
    const pad = r + 10;
    const marks = opts.marks || {};
    const markOf = (k) => marks[String(k)];
    const orderIdx = {};
    (opts.order || []).forEach((k, i) => { orderIdx[String(k)] = i + 1; });

    if (!root) {
      const svg = el('svg', { viewBox: '0 0 220 70', width: 220, height: 70, role: 'img', 'aria-label': 'Arbre vide' });
      const t = el('text', { x: 110, y: 40, class: 't-empty' }, svg);
      t.textContent = opts.empty || 'arbre vide';
      return svg;
    }

    const L = layout(root, !!opts.nil, dx, dy, pad);
    const subExtra = L.list.some(w => w.node && w.node.sub) ? r * 1.4 : 0;
    const width = Math.max(L.width, 2 * pad);
    const height = pad * 2 + L.maxD * dy + subExtra;

    const svg = el('svg', {
      viewBox: '0 0 ' + width + ' ' + height,
      width: width,
      height: height,
      role: 'img',
      'aria-label': opts.label || ('Arbre binaire ; parcours infixe : ' + inorderKeys(root).join(', '))
    });

    const onTypes = { path: 1, found: 1, succ: 1, new: 1 };
    const gEdges = el('g', {}, svg);
    const gNodes = el('g', {}, svg);

    // Arêtes
    L.list.forEach(function (w) {
      if (w.nil || w.node.sub) return;
      [w.left, w.right].forEach(function (c) {
        if (!c) return;
        const y2 = c.nil ? c.y - 5 : (c.node.sub ? c.y - r * 0.9 : c.y);
        const on = !c.nil && onTypes[markOf(w.node.key)] && onTypes[markOf(c.node.key)];
        el('line', { x1: w.x, y1: w.y, x2: c.x, y2: y2, class: 't-edge' + (on ? ' on' : '') }, gEdges);
      });
    });

    // Nœuds
    L.list.forEach(function (w) {
      if (w.nil) {
        const g = el('g', { class: 't-nil' }, gNodes);
        el('rect', { x: w.x - 5, y: w.y - 5, width: 10, height: 10, rx: 2 }, g);
        return;
      }
      const n = w.node;
      if (n.sub) {
        const g = el('g', { class: 't-sub' }, gNodes);
        const top = w.y - r * 0.9, base = w.y + r * 1.5, half = r * 1.2;
        el('polygon', { points: [w.x, top, w.x - half, base, w.x + half, base].join(' ') }, g);
        const t = el('text', { x: w.x, y: w.y + r * 0.6 }, g);
        t.textContent = n.key;
        return;
      }
      const m = markOf(n.key);
      const g = el('g', { class: 't-node' + (m ? ' m-' + m : ''), 'data-key': n.key }, gNodes);
      el('circle', { cx: w.x, cy: w.y, r: r }, g);
      const t = el('text', { x: w.x, y: w.y }, g);
      t.textContent = n.key;
      if (String(n.key).length > 2) t.style.fontSize = '12px';

      const o = orderIdx[String(n.key)];
      if (o) {
        const b = el('g', { class: 't-order' }, gNodes);
        el('circle', { cx: w.x + r * 0.85, cy: w.y - r * 0.85, r: 8.5 }, b);
        const bt = el('text', { x: w.x + r * 0.85, y: w.y - r * 0.85 }, b);
        bt.textContent = o;
      }
    });

    return svg;
  }

  /* ---------- Montage automatique depuis les attributs data-* ---------- */
  function splitKeys(v) {
    return v ? v.split(',').map(s => s.trim()).filter(Boolean) : [];
  }

  function mount(container) {
    const d = container.dataset;
    let root;
    try {
      root = parse(d.tree);
    } catch (e) {
      container.textContent = 'Erreur : ' + e.message;
      return;
    }
    const marks = {};
    ['path', 'found', 'new', 'bad', 'del', 'succ', 'hl'].forEach(function (type) {
      splitKeys(d[type]).forEach(k => { marks[k] = type; });
    });
    const svg = render(root, {
      marks: marks,
      order: splitKeys(d.order),
      nil: d.nil === 'true',
      dx: d.dx ? Number(d.dx) : undefined,
      dy: d.dy ? Number(d.dy) : undefined,
      label: d.label
    });
    container.innerHTML = '';
    container.appendChild(svg);
  }

  function mountAll(scope) {
    (scope || document).querySelectorAll('[data-tree]').forEach(mount);
  }

  return { parse: parse, render: render, mount: mount, mountAll: mountAll, inorderKeys: inorderKeys };
})();
