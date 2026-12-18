/* =========================================================
   main.js — comportements communes à toutes les pages
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Lien actif dans la navigation ---------- */
  const page = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.site-nav a').forEach(function (a) {
    if (a.getAttribute('href') === page) a.setAttribute('aria-current', 'page');
  });

  /* ---------- Arbres ---------- */
  if (window.ABR) ABR.mountAll();

  /* ---------- Coloration syntaxique minimale (Python, C) ---------- */
  const KW = {
    python: new Set(('def return if elif else while for in not and or is None True False class ' +
      'pass import from lambda yield break continue raise assert global nonlocal with as try except').split(' ')),
    c: new Set(('int void return if else while for struct typedef NULL sizeof bool true false ' +
      'char const static unsigned long double float do break continue switch case default').split(' '))
  };
  const RE = {
    python: /(#[^\n]*)|("""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(@\w+)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g,
    c: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t]*#[^\n]*)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/gm
  };
  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function highlight(code, lang) {
    const re = RE[lang], kw = KW[lang];
    if (!re) return esc(code);
    re.lastIndex = 0;
    let out = '', last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      const t = m[0];
      let cls = null;
      if (m[1]) cls = 'com';
      else if (m[2]) cls = 'str';
      else if (m[3]) cls = (lang === 'c' ? 'pre' : 'dec');
      else if (m[4]) cls = 'num';
      else if (m[5]) {
        if (kw.has(t)) cls = 'kw';
        else if (code[re.lastIndex] === '(') cls = 'fn';
      }
      out += cls ? '<span class="tok-' + cls + '">' + esc(t) + '</span>' : esc(t);
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }

  document.querySelectorAll('pre[data-lang] > code').forEach(function (code) {
    const lang = code.parentElement.dataset.lang;
    // on retire le premier saut de ligne éventuel (confort d'écriture du HTML)
    const src = code.textContent.replace(/^\n/, '').replace(/\s+$/, '');
    code.innerHTML = highlight(src, lang);
  });

  /* ---------- Bouton « copier » ---------- */
  document.querySelectorAll('pre > code').forEach(function (code) {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'Copier';
    btn.addEventListener('click', function () {
      const done = () => { btn.textContent = 'Copié ✓'; setTimeout(() => { btn.textContent = 'Copier'; }, 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).then(done, () => {});
    });
    code.parentElement.appendChild(btn);
  });

  /* ---------- Onglets de langage (Python / C) ----------
     Le choix est mémorisé et appliqué à tous les blocs du site. */
  const LANG_NAMES = { python: 'Python', c: 'C' };
  const KEY = 'abr-lang';
  let pref = null;
  try { pref = localStorage.getItem(KEY); } catch (e) { /* stockage indisponible */ }
  const groups = [];

  function select(lang) {
    groups.forEach(function (g) {
      if (!g.langs.includes(lang)) return;
      g.pres.forEach(p => { p.hidden = p.dataset.lang !== lang; });
      g.buttons.forEach(b => b.setAttribute('aria-selected', String(b.dataset.lang === lang)));
    });
  }

  document.querySelectorAll('.code-tabs').forEach(function (box) {
    const pres = Array.from(box.querySelectorAll(':scope > pre[data-lang]'));
    const bar = document.createElement('div');
    bar.className = 'tab-bar';
    bar.setAttribute('role', 'tablist');
    const g = { pres: pres, buttons: [], langs: pres.map(p => p.dataset.lang) };
    pres.forEach(function (p) {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.dataset.lang = p.dataset.lang;
      b.textContent = LANG_NAMES[p.dataset.lang] || p.dataset.lang;
      b.addEventListener('click', function () {
        try { localStorage.setItem(KEY, b.dataset.lang); } catch (e) { /* ignore */ }
        select(b.dataset.lang);
      });
      bar.appendChild(b);
      g.buttons.push(b);
    });
    box.insertBefore(bar, box.firstChild);
    groups.push(g);
    const initial = g.langs.includes(pref) ? pref : g.langs[0];
    pres.forEach(p => { p.hidden = p.dataset.lang !== initial; });
    g.buttons.forEach(b => b.setAttribute('aria-selected', String(b.dataset.lang === initial)));
  });

  /* ---------- QCM ----------
     <div class="qcm"><p class="q">…</p><div class="choices">
       <button data-ok>bonne réponse</button><button>…</button>
     </div><p class="fb">explication</p></div> */
  document.querySelectorAll('.qcm').forEach(function (q) {
    const buttons = q.querySelectorAll('.choices button');
    buttons.forEach(function (b) {
      b.type = 'button';
      b.addEventListener('click', function () {
        buttons.forEach(function (x) {
          x.disabled = true;
          if (x.hasAttribute('data-ok')) x.classList.add('right');
        });
        if (!b.hasAttribute('data-ok')) b.classList.add('wrong');
        const fb = q.querySelector('.fb');
        if (fb) {
          fb.insertAdjacentHTML('afterbegin', b.hasAttribute('data-ok')
            ? '<strong class="verdict ok">Bonne réponse ! </strong>'
            : '<strong class="verdict ko">Pas tout à fait. </strong>');
        }
        q.classList.add('answered');
      });
    });
  });

  /* ---------- Filtre des exercices par niveau ---------- */
  const filters = document.querySelector('.filters');
  if (filters) {
    filters.addEventListener('click', function (ev) {
      const b = ev.target.closest('button');
      if (!b) return;
      filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const lvl = b.dataset.level;
      document.querySelectorAll('.exercise').forEach(function (ex) {
        ex.hidden = lvl !== 'all' && ex.dataset.level !== lvl;
      });
    });
  }
})();
