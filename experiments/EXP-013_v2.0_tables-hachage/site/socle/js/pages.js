/* ===================================================================== Pages pédagogiques — kit partagé
   Conventions (identiques partout) : une pile sur tableau, `sommet` = nombre d'éléments = indice de la prochaine
   case libre ; l'élément au sommet est donnees[sommet - 1].                                                     */
(function () {
  'use strict';
  var PM = window.Socle || (window.Socle = {});
  var RM = function () { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); };

  /* ------------------------------------------------------------------ helpers */
  function el(tag, cls, html, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function $(root, sel) { return root.querySelector(sel); }
  function $$(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, RM() ? Math.min(ms, 30) : ms); }); }

  /* ------------------------------------------------------------------ pixel icons (one grid, currentColor) */
  var ICONS = {
    back: ['...#.....', '..##.....', '.########', '#########', '.########', '..##.....', '...#.....'],
    next: ['.....#...', '.....##..', '########.', '#########', '########.', '.....##..', '.....#...'],
    check: ['........#', '.......##', '#.....##.', '##...##..', '.##.##...', '..###....', '...#.....'],
    key: ['...#...', '..###..', '.#####.', '#######', '.#####.', '..###..', '...#...'],
    warn: ['....#....', '...###...', '...#.#...', '..##.##..', '..##.##..', '.#######.', '.###.###.', '#########'],
    info: ['.#####.', '##.#.##', '#.....#', '#..#..#', '#..#..#', '#..#..#', '##...##', '.#####.'],
    hint: ['..###..', '.#...#.', '#.....#', '#.....#', '.#...#.', '..#.#..', '..###..', '..###..', '...#...'],
    play: ['#......', '###....', '#####..', '#######', '#####..', '###....', '#......'],
    step: ['#....##', '##...##', '###..##', '####.##', '###..##', '##...##', '#....##'],
    pause: ['##..##', '##..##', '##..##', '##..##', '##..##', '##..##', '##..##'],
    reset: ['..####..', '.#....#.', '#.......', '#...#...', '#..###..', '#.#####.', '.#......', '..####..'],
    sun: ['....#....', '.#.....#.', '...###...', '..#####..', '#.#####.#', '..#####..', '...###...', '.#.....#.', '....#....'],
    moon: ['..####.', '.##....', '##.....', '##.....', '##.....', '##.....', '.##....', '..####.'],
    lock: ['.#####.', '.#...#.', '.#...#.', '#######', '###.###', '###.###', '#######'],
    unlock: ['.#####.', '.#...#.', '.....#.', '#######', '###.###', '###.###', '#######'],
    copy: ['..######', '..#....#', '###....#', '#.#....#', '#.#....#', '#.######', '#....#..', '######..'],
    flask: ['..####..', '...##...', '...##...', '..#..#..', '.#....#.', '#.####.#', '#.####.#', '########'],
    code: ['..#.....#..', '.#.......#.', '#....#....#', '.#..#....#.', '..##.....#.'].map(function (r) { return r; }),
    flag: ['#######', '#.#####', '#.####.', '#.###..', '#......', '#......', '#......'],
    up: ['...#...', '..###..', '.#####.', '#######', '..###..', '..###..', '..###..'],
    down: ['..###..', '..###..', '..###..', '#######', '.#####.', '..###..', '...#...'],
    eye: ['..#####..', '.#.....#.', '#..###..#', '#..###..#', '.#.....#.', '..#####..'],
    plus: ['..#..', '..#..', '#####', '..#..', '..#..'],
    trash: ['.#####.', '#######', '.#.#.#.', '.#.#.#.', '.#.#.#.', '.#####.'],
    map: ['##.##.##', '#.#..#.#', '#.#..#.#', '#.#..#.#', '#.#..#.#', '##.##.##']
  };
  function icon(name, size) {
    var g = ICONS[name]; if (!g) return '';
    var h = g.length, w = g[0].length, r = '';
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (g[y][x] === '#') r += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    var s = size || 14;
    return '<svg class="lx-ico" viewBox="0 0 ' + w + ' ' + h + '" width="' + Math.round(s * w / Math.max(w, h)) + '" height="' + Math.round(s * h / Math.max(w, h)) + '" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + r + '</svg>';
  }

  /* ------------------------------------------------------------------ C syntax highlighting */
  var KW = /^(if|else|while|for|do|return|break|continue|switch|case|default|sizeof|typedef|struct|const|static|void|enum|union|goto)$/;
  var TY = /^(int|char|float|double|long|short|unsigned|signed|size_t|bool|FILE|[A-Z]\w*[a-z]\w*)$/;
  function highlightC(src) {
    var out = '', i = 0, n = src.length, m;
    var rules = [
      [/^\/\*[\s\S]*?(\*\/|$)/, 'com'], [/^\/\/[^\n]*/, 'com'], [/^#[^\n]*/, 'pre'],
      [/^"(?:[^"\\\n]|\\.)*"?/, 'str'], [/^'(?:[^'\\\n]|\\.)*'?/, 'str'],
      [/^\b\d+(?:\.\d+)?\b/, 'num'], [/^[A-Za-z_]\w*/, 'id'], [/^\s+/, 'ws'], [/^[\s\S]/, 'p']
    ];
    while (i < n) {
      var rest = src.slice(i);
      for (var k = 0; k < rules.length; k++) {
        m = rules[k][0].exec(rest);
        if (!m) continue;
        var t = m[0], cls = rules[k][1];
        if (cls === 'id') cls = KW.test(t) ? 'kw' : TY.test(t) ? 'ty' : (/^\s*\(/.test(src.slice(i + t.length)) ? 'fn' : null);
        if (cls === 'ws' || cls === 'p' || !cls) out += esc(t);
        else if (cls === 'com' && /[①②③④⑤]/.test(t)) out += '<span class="c-com">' + esc(t).replace(/([①②③④⑤])/g, function (ch) { return '<b class="lx-n">' + ('①②③④⑤'.indexOf(ch) + 1) + '</b>'; }) + '</span>';
        else out += '<span class="c-' + cls + '">' + esc(t) + '</span>';
        i += t.length; break;
      }
    }
    return out;
  }

  /* static code block: filename tab, line numbers, copy */
  function codeBlock(code, opts) {
    opts = opts || {};
    var lines = code.replace(/\n$/, '').split('\n');
    var wrap = el('figure', 'lx-code' + (opts.bad ? ' lx-code--bad' : '') + (opts.good ? ' lx-code--good' : ''));
    var head = el('figcaption', 'lx-code-head',
      (opts.bad ? icon('warn', 12) : opts.good ? icon('check', 12) : icon('code', 13)) + '<span>' + esc(opts.file || 'pile.c') + '</span>' +
      (opts.label ? '<em>' + esc(opts.label) + '</em>' : '') +
      '<button type="button" class="lx-copy">' + icon('copy', 12) + '<span>Copier</span></button>');
    var body = el('div', 'lx-code-body');
    body.innerHTML = '<ol class="lx-gutter" aria-hidden="true">' + lines.map(function (_, i) { return '<li>' + (i + 1 + (opts.start || 0)) + '</li>'; }).join('') + '</ol>' +
      '<pre tabindex="0"><code>' + highlightC(lines.join('\n')) + '</code></pre>';
    wrap.appendChild(head); wrap.appendChild(body);
    var btn = $(head, '.lx-copy');
    btn.addEventListener('click', function () {
      var done = function () { $(btn, 'span').textContent = 'Copié'; setTimeout(function () { $(btn, 'span').textContent = 'Copier'; }, 1500); };
      try { navigator.clipboard.writeText(code).then(done, done); } catch (e) { done(); }
    });
    return wrap;
  }

  /* ------------------------------------------------------------------ callouts (À retenir / Erreur fréquente / Bon à savoir) */
  var CALLOUT = { key: ['À retenir', 'key'], error: ['Erreur fréquente', 'warn'], info: ['Bon à savoir', 'info'] };
  function callout(kind, html) {
    var c = CALLOUT[kind];
    return el('aside', 'lx-callout lx-callout--' + kind, '<p class="lx-callout-title">' + icon(c[1], 13) + c[0] + '</p><div class="lx-callout-body">' + html + '</div>', { role: 'note' });
  }

  /* ------------------------------------------------------------------ theme switch (clair / sombre) */
  function themeSwitch(root, initial) {
    var b = el('button', 'lx-theme', null, { type: 'button' });
    function paint() {
      var dark = root.getAttribute('data-theme') === 'archipel';
      b.innerHTML = icon(dark ? 'sun' : 'moon', 14) + '<span>' + (dark ? 'Thème clair' : 'Thème sombre') + '</span>';
      b.setAttribute('aria-label', dark ? 'Passer au thème clair' : 'Passer au thème sombre');
    }
    root.setAttribute('data-theme', initial === 'clair' ? 'archipel-clair' : 'archipel');
    b.addEventListener('click', function () {
      root.setAttribute('data-theme', root.getAttribute('data-theme') === 'archipel' ? 'archipel-clair' : 'archipel');
      paint(); root.dispatchEvent(new CustomEvent('lx-theme'));
    });
    paint();
    return b;
  }

  /* ------------------------------------------------------------------ chapter header (shared by the 4 screens) */
  var STEPS = [['cours', 'Cours'], ['labo', 'Laboratoire'], ['code', 'Code'], ['defi', 'Défi']];
  function header(root, o) {
    var h = el('header', 'lx-head');
    var done = o.done || [];
    h.innerHTML =
      '<a class="lx-back" href="' + (o.href ? o.href.map : '#') + '" data-act="map">' + icon('back', 12) + '<span>Carte</span></a>' +
      '<div class="lx-ident">' +
      '<span class="lx-badge" aria-hidden="true">' + o.level + '</span>' +
      '<div><p class="lx-kicker">' + esc(o.course) + ' \u00b7 Niveau ' + o.level + '</p>' +
      '<p class="lx-chapter">' + esc(o.chapter) + '</p></div></div>' +
      '<nav class="lx-steps" aria-label="Étapes du chapitre"><ol>' + STEPS.filter(function (s) { return !o.href || o.href[s[0]]; }).map(function (s, i) {
        var st = s[0] === o.step ? 'current' : (done.indexOf(s[0]) >= 0 ? 'done' : (o.locked && o.locked.indexOf(s[0]) >= 0 ? 'locked' : 'todo'));
        return '<li class="is-' + st + '"><a href="' + (o.href ? o.href[s[0]] : '#') + '" data-step="' + s[0] + '"' + (st === 'current' ? ' aria-current="step"' : '') + '>' +
          '<i aria-hidden="true">' + (st === 'done' ? icon('check', 9) : st === 'locked' ? icon('lock', 9) : (i + 1)) + '</i>' + s[1] +
          (st === 'done' ? '<span class="lx-sr"> (terminé)</span>' : st === 'locked' ? '<span class="lx-sr"> (verrouillé)</span>' : '') + '</a></li>';
      }).join('') + '</ol></nav>' +
      '<div class="lx-head-end"><div class="lx-meter" role="progressbar" aria-label="Progression du chapitre" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + o.pct + '">' +
      '<span>' + o.pct + '\u00a0%</span><i><b style="width:' + o.pct + '%"></b></i></div></div>';
    $(h, '.lx-head-end').appendChild(themeSwitch(root, o.theme));
    $$(h, 'a[href="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        toast(root, a.getAttribute('data-act') === 'map' ? 'Retour à la carte : la tête rejoint l\u2019île du niveau ' + o.level + '.' : 'Navigation entre les écrans du chapitre (prototype).');
      });
    });
    return h;
  }
  function toast(root, msg) {
    var t = $(root, '.lx-toast') || root.appendChild(el('div', 'lx-toast', null, { role: 'status' }));
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('is-on'); }, 2600);
  }

  /* ------------------------------------------------------------------ the stack view: a pillar of blocks + memory strip */
  function StackView(host, o) {
    o = o || {};
    var cap = o.cap || 6, mem = new Array(cap), size = 0, self = {};
    (o.values || []).forEach(function (v, i) { mem[i] = v; size = i + 1; });
    var root = el('div', 'lx-stack' + (o.compact ? ' lx-stack--compact' : ''), null, { 'data-cap': cap });
    root.style.setProperty('--cap', cap);
    root.innerHTML =
      '<div class="lx-pillar" role="img" aria-label="">' +
      '<div class="lx-slots"><div class="lx-ptr" aria-hidden="true"><i></i><span></span></div><div class="lx-ghost" aria-hidden="true"></div></div>' +
      '<div class="lx-plinth" aria-hidden="true"><span>base \u00b7 donnees[0]</span></div></div>' +
      (o.memory === false ? '' : '<div class="lx-mem"><p class="lx-mem-title">' + (o.memTitle || 'Mémoire \u00b7 int donnees[' + cap + ']') + '</p><ol class="lx-mem-cells"></ol></div>');
    host.appendChild(root);
    var slots = $(root, '.lx-slots'), ptr = $(root, '.lx-ptr'), ghost = $(root, '.lx-ghost'), pillar = $(root, '.lx-pillar');
    for (var i = cap - 1; i >= 0; i--) {
      slots.appendChild(el('div', 'lx-slot', '<span class="lx-idx">[' + i + ']</span><div class="lx-cell"><b></b></div>', { 'data-i': i }));
    }
    var memCells = $(root, '.lx-mem-cells');
    if (memCells) for (i = 0; i < cap; i++) memCells.appendChild(el('li', null, '<span>[' + i + ']</span><b></b>'));

    function render(fresh) {
      $$(slots, '.lx-slot').forEach(function (s) {
        var i = +s.getAttribute('data-i'), on = i < size, c = $(s, '.lx-cell');
        s.classList.toggle('is-on', on); s.classList.toggle('is-top', on && i === size - 1);
        $(c, 'b').textContent = on ? mem[i] : '';
        if (fresh === i) { c.classList.remove('is-enter'); void c.offsetWidth; c.classList.add('is-enter'); }
      });
      ptr.style.setProperty('--at', size);
      $(ptr, 'span').innerHTML = esc(o.compteur || 'sommet') + ' = <b>' + size + '</b>'; /* nom du champ du code (EXP-007) */
      if (memCells) $$(memCells, 'li').forEach(function (li, i) {
        $(li, 'b').textContent = mem[i] === undefined ? '?' : mem[i];
        li.className = i < size ? 'is-on' : (mem[i] === undefined ? 'is-unset' : 'is-stale');
        if (i === size) li.classList.add('is-next');
        li.title = i < size ? 'dans la pile' : mem[i] === undefined ? 'jamais écrite : valeur indéterminée' : 'valeur résiduelle, hors de la pile';
      });
      root.classList.toggle('is-empty', size === 0); root.classList.toggle('is-full', size === cap);
      pillar.setAttribute('aria-label', size === 0 ? 'Pile vide, ' + (o.compteur || 'sommet') + ' = 0' : 'Pile de ' + size + ' élément' + (size > 1 ? 's' : '') + ' sur ' + cap + ', de la base au sommet : ' + mem.slice(0, size).join(', ') + '. ' + (o.compteur || 'sommet') + ' = ' + size + '.');
    }
    function pulse(cls, target) { var t = target || root; t.classList.remove(cls); void t.offsetWidth; t.classList.add(cls); setTimeout(function () { t.classList.remove(cls); }, 900); }
    self.size = function () { return size; };
    self.cap = cap;
    self.values = function () { return mem.slice(0, size); };
    self.top = function () { return size ? mem[size - 1] : undefined; };
    self.push = function (v) {
      if (size === cap) { ghost.textContent = v; pulse('is-reject', root); return { ok: false, reason: 'full' }; }
      mem[size] = v; size++; render(size - 1); return { ok: true };
    };
    self.pop = function () {
      if (size === 0) { pulse('is-shake', root); return { ok: false, reason: 'empty' }; }
      var v = mem[size - 1], cell = $(slots, '.lx-slot[data-i="' + (size - 1) + '"] .lx-cell');
      var fly = cell.cloneNode(true); fly.classList.add('lx-fly'); fly.classList.remove('is-enter');
      var r = cell.getBoundingClientRect(), pr = pillar.getBoundingClientRect();
      fly.style.left = (r.left - pr.left) + 'px'; fly.style.top = (r.top - pr.top) + 'px'; fly.style.width = r.width + 'px'; fly.style.height = r.height + 'px';
      if (!RM()) { pillar.appendChild(fly); setTimeout(function () { fly.remove(); }, 650); }
      size--; render(); return { ok: true, value: v };
    };
    self.peek = function () {
      if (size === 0) { pulse('is-shake', root); return { ok: false, reason: 'empty' }; }
      pulse('is-peek', $(slots, '.lx-slot[data-i="' + (size - 1) + '"]')); return { ok: true, value: mem[size - 1] };
    };
    self.reset = function (vals, keepMemory) {
      if (!keepMemory) mem = new Array(cap);
      size = 0; (vals || []).forEach(function (v, i) { mem[i] = v; size = i + 1; }); render();
    };
    self.set = function (vals, memory) { mem = memory ? memory.slice() : new Array(cap); size = 0; vals.forEach(function (v, i) { mem[i] = v; size = i + 1; }); render(); };
    self.mark = function (i, cls) { var s = $(slots, '.lx-slot[data-i="' + i + '"]'); if (s) pulse(cls || 'is-write', s); };
    self.glow = function () { root.classList.add('is-glow'); };
    self.el = root;
    render();
    return self;
  }

  /* ------------------------------------------------------------------ C editor: textarea over a highlighted layer */
  function Editor(host, code) {
    var box = el('div', 'lx-editor');
    box.innerHTML = '<div class="lx-ed-gutter" aria-hidden="true"></div><div class="lx-ed-main"><div class="lx-ed-band" aria-hidden="true"></div>' +
      '<pre class="lx-ed-hl" aria-hidden="true"><code></code></pre>' +
      '<textarea spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="Code C de main (modifiable). Échap puis Tab pour quitter l\u2019éditeur." aria-describedby="ed-help"></textarea></div>';
    host.appendChild(box);
    var ta = $(box, 'textarea'), hl = $(box, '.lx-ed-hl code'), gut = $(box, '.lx-ed-gutter'), band = $(box, '.lx-ed-band'), pre = $(box, '.lx-ed-hl');
    var LH = 22, active = -1, errLine = -1, escaped = false, listeners = [];
    ta.value = code;
    function paint() {
      hl.innerHTML = highlightC(ta.value) + '\n';
      var n = ta.value.split('\n').length, h = '';
      for (var i = 0; i < n; i++) h += '<span' + (i === active ? ' class="is-active"' : i === errLine ? ' class="is-error"' : '') + '>' + (i + 1) + '</span>';
      gut.innerHTML = h; sync();
    }
    function sync() { pre.style.transform = 'translate(' + (-ta.scrollLeft) + 'px,' + (-ta.scrollTop) + 'px)'; gut.style.transform = 'translateY(' + (-ta.scrollTop) + 'px)'; band.style.transform = 'translateY(' + (active * LH - ta.scrollTop) + 'px)'; band.style.opacity = active >= 0 ? 1 : 0; }
    ta.addEventListener('input', function () { errLine = -1; paint(); listeners.forEach(function (f) { f(); }); });
    ta.addEventListener('scroll', sync);
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { escaped = true; return; }
      if (e.key === 'Tab' && !escaped && !e.shiftKey) {
        e.preventDefault(); var s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input'));
      }
      if (e.key !== 'Tab') escaped = false;
    });
    paint();
    return {
      value: function () { return ta.value; },
      setActive: function (l) { active = l; paint(); if (l >= 0) { var y = l * LH; if (y < ta.scrollTop || y > ta.scrollTop + ta.clientHeight - LH * 2) ta.scrollTop = y - LH * 3; } },
      setError: function (l) { errLine = l; paint(); },
      onChange: function (f) { listeners.push(f); },
      set: function (v) { ta.value = v; paint(); },
      el: box
    };
  }
  PM.Pages = { el: el, esc: esc, $: $, $$: $$, wait: wait, RM: RM, icon: icon, highlightC: highlightC, codeBlock: codeBlock, callout: callout, themeSwitch: themeSwitch, header: header, toast: toast, StackView: StackView, Editor: Editor, ICONS: ICONS };
})();
