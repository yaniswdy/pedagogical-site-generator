/* Réservé aux tests : écrans du prototype et contenu d'exemple « Les piles en C », repris de l'export.
   Sert à vérifier que le socle reproduit le design validé. Ne fait pas partie du socle. */
(function () {
  'use strict';
  var P = window.Socle.Pages;
  var el = P.el, esc = P.esc, $ = P.$, $$ = P.$$, wait = P.wait, RM = P.RM, icon = P.icon, highlightC = P.highlightC, codeBlock = P.codeBlock, callout = P.callout, themeSwitch = P.themeSwitch, header = P.header, toast = P.toast, StackView = P.StackView, Editor = P.Editor, ICONS = P.ICONS;

  var CHAPTERS = [
    { n: '01', title: 'Introduction', kind: 'Cours', min: 10, state: 'done', score: '10/10',
      text: "Ce qu'est une pile, où on la croise (annuler, historique, appels de fonctions) et pourquoi elle est si simple à raisonner.",
      points: ['Le vocabulaire : sommet, base, taille', 'Trois usages concrets', 'Ce que vous saurez coder à la fin'] },
    { n: '02', title: 'Principe LIFO', kind: 'Cours', min: 12, state: 'done', score: '9/10',
      text: 'Dernier entré, premier sorti : la règle unique qui définit une pile, et ce qu\u2019elle interdit.',
      points: ['LIFO face à FIFO', 'Accès limité au sommet', 'Tracer une suite d\u2019opérations'] },
    { n: '03', title: 'Représentation en mémoire', kind: 'Cours', min: 15, state: 'done', score: '8/10',
      text: 'Tableau contigu ou liste chaînée : comment la pile vit réellement en mémoire, octet par octet.',
      points: ['Pile sur tableau statique', 'Pile chaînée et pointeurs', 'Coût mémoire de chaque choix'] },
    { n: '04', title: 'Empiler et dépiler', kind: 'Cours + exercices', min: 20, state: 'current', progress: 2, of: 4,
      text: 'Les opérations push et pop pas à pas, avec l\u2019état de la mémoire à chaque étape.',
      points: ['push : vérifier, écrire, avancer', 'pop : lire, reculer, rendre', 'Consulter le sommet sans dépiler'] },
    { n: '05', title: 'Implémentation en C', kind: 'Cours', min: 25, state: 'available',
      text: 'Écrire le module complet : structure, prototypes, gestion des erreurs et tests.',
      points: ['struct Pile et invariants', 'pile.h / pile.c', 'Tests unitaires minimaux'] },
    { n: '06', title: 'Laboratoire interactif', kind: 'Laboratoire', min: 30, state: 'locked',
      text: 'Manipuler une pile en direct et observer la mémoire réagir à chaque instruction.',
      points: ['Pas à pas visuel', 'Scénarios à reproduire', 'Mode libre'] },
    { n: '07', title: 'Complexité et erreurs fréquentes', kind: 'Cours', min: 15, state: 'locked',
      text: 'Pourquoi push et pop sont en O(1), et les pièges classiques : débordement, pile vide, fuite mémoire.',
      points: ['Analyse de complexité', 'Débordement et sous-dépassement', 'Libérer proprement'] },
    { n: '08', title: 'Défi final', kind: 'Défi', min: 40, state: 'locked',
      text: 'Un problème complet à résoudre avec une pile : vérifier le parenthésage d\u2019une expression.',
      points: ['Énoncé en autonomie', 'Validation automatique', 'Badge de fin de parcours'] }
  ];

  /* ------------------------------------------------------------------ content of the example chapter */
  var COURSE = 'Les piles en C', CHAPTER = 'Empiler et dépiler', LEVEL = '04';
  var SECTIONS = [
    { id: 's1', t: 'Le modèle de la pile', state: 'done', min: 4 },
    { id: 's2', t: 'Empiler un élément', state: 'current', min: 6 },
    { id: 's3', t: 'Dépiler un élément', state: 'todo', min: 6 },
    { id: 's4', t: 'Consulter le sommet', state: 'todo', min: 4 }
  ];

  /* ================================================================== SCREEN 1 · course page */
  function mountCourse(host, opts) {
    opts = opts || {};
    var root = el('div', 'lx lx-page'); host.appendChild(root);
    root.appendChild(header(root, { course: COURSE, chapter: CHAPTER, level: LEVEL, step: 'cours', pct: 18, theme: opts.theme || 'clair', locked: ['defi'] }));
    var main = el('div', 'lx-course'); root.appendChild(main);

    /* chapter section navigation (this chapter only — the map stays the navigation between chapters) */
    var nav = el('nav', 'lx-toc', null, { 'aria-label': 'Sections du chapitre' });
    nav.innerHTML = '<p class="lx-toc-title">Dans ce chapitre</p><ol>' + SECTIONS.map(function (s, i) {
      return '<li class="is-' + s.state + '"><a href="#' + s.id + '"' + (s.state === 'current' ? ' aria-current="true"' : '') + '><i aria-hidden="true">' + (s.state === 'done' ? icon('check', 9) : (i + 1)) + '</i><span>' + s.t + '</span><em>' + s.min + '\u00a0min</em></a></li>';
    }).join('') + '</ol><p class="lx-toc-title">Ensuite</p><ol class="lx-toc-next">' +
      '<li><a href="#"><i aria-hidden="true">' + icon('flask', 10) + '</i><span>Laboratoire</span></a></li>' +
      '<li><a href="#"><i aria-hidden="true">' + icon('code', 11) + '</i><span>Code pas à pas</span></a></li>' +
      '<li class="is-locked"><a href="#" aria-disabled="true"><i aria-hidden="true">' + icon('lock', 9) + '</i><span>Défi du chapitre</span></a></li></ol>';
    main.appendChild(nav);
    $$(nav, 'a').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); toast(root, 'Les autres sections suivent le même gabarit (prototype).'); }); });

    var art = el('article', 'lx-article'); main.appendChild(art);
    art.innerHTML =
      '<p class="lx-eyebrow">Section 2 sur 4 \u00b7 6\u00a0min de lecture</p>' +
      '<h1 class="lx-h1" id="s2">Empiler un élément</h1>' +
      '<p class="lx-lead">Empiler, c\u2019est ajouter un élément <strong>au sommet</strong> de la pile. Avec notre représentation sur tableau, l\u2019opération tient en trois gestes : vérifier qu\u2019il reste de la place, écrire la valeur dans la première case libre, puis avancer le sommet.</p>' +
      '<h2 class="lx-h2">Le modèle utilisé</h2>' +
      '<p>Une pile de capacité fixe est une structure qui regroupe un tableau et un entier. Cet entier, <code>sommet</code>, compte les éléments présents. C\u2019est aussi l\u2019indice de la prochaine case libre.</p>';
    art.appendChild(codeBlock('#define CAPACITE 6\n\ntypedef struct {\n    int donnees[CAPACITE];\n    int sommet;   /* nombre d\u2019éléments = indice de la prochaine case libre */\n} Pile;', { file: 'pile.h' }));
    art.appendChild(callout('key', '<p>Le sommet logique est <code>donnees[sommet - 1]</code>, la prochaine case libre est <code>donnees[sommet]</code>. Une pile vide a <code>sommet == 0</code>, une pile pleine a <code>sommet == CAPACITE</code>.</p>'));

    art.appendChild(el('h2', 'lx-h2', 'Les trois gestes, pas à pas'));
    art.appendChild(el('p', null, 'Partons d\u2019une pile qui contient déjà 10 et 20, et exécutons <code>empiler(&amp;p, 30)</code>.'));
    var fig = el('figure', 'lx-figure'); art.appendChild(fig);
    var row = el('div', 'lx-steps-fig'); fig.appendChild(row);
    [['Avant', 'sommet = 2 : deux éléments', [10, 20], null],
     ['<b class="lx-n">1</b> Vérifier', '2 < CAPACITE : il reste de la place', [10, 20], 'check'],
     ['<b class="lx-n">2</b> Écrire', 'donnees[2] = 30', [10, 20, 30], 'write'],
     ['<b class="lx-n">3</b> Avancer', 'sommet passe de 2 à 3', [10, 20, 30], 'after']].forEach(function (s, i) {
      var col = el('div', 'lx-step-fig'); row.appendChild(col);
      col.appendChild(el('p', 'lx-step-fig-t', s[0]));
      var sv = StackView(col, { cap: 4, values: s[2], compact: true, memory: false });
      if (s[3] === 'write') { sv.set([10, 20], [10, 20, 30]); sv.el.classList.add('is-writing'); }
      if (s[3] === 'check') sv.el.classList.add('is-checking');
      col.appendChild(el('p', 'lx-step-fig-c', s[1]));
      if (i < 3) row.appendChild(el('span', 'lx-step-arrow', icon('next', 12), { 'aria-hidden': 'true' }));
    });
    fig.appendChild(el('figcaption', null, 'Figure 1. À l\u2019étape 2, la valeur est écrite mais le sommet n\u2019a pas encore bougé : 30 ne fait partie de la pile qu\u2019après l\u2019étape 3. Capacité réduite à 4 pour la lisibilité.'));

    art.appendChild(el('h2', 'lx-h2', 'La fonction <code>empiler</code>'));
    art.appendChild(el('p', null, 'Elle reçoit l\u2019adresse de la pile, pour pouvoir la modifier, et la valeur à ajouter. Elle renvoie 1 si l\u2019opération a réussi, 0 si la pile était pleine : l\u2019appelant reste ainsi responsable de la suite.'));
    var duo = el('div', 'lx-annotated'); art.appendChild(duo);
    duo.appendChild(codeBlock('/* Empile valeur au sommet de *p.\n   Renvoie 1 en cas de succès, 0 si la pile est pleine. */\nint empiler(Pile *p, int valeur)\n{\n    if (p->sommet == CAPACITE) {     /* ① */\n        return 0;                    /* pile pleine : on refuse */\n    }\n    p->donnees[p->sommet] = valeur;  /* ② */\n    p->sommet++;                     /* ③ */\n    return 1;\n}', { file: 'pile.c' }));
    duo.appendChild(el('ol', 'lx-notes',
      '<li><b class="lx-n">1</b><span>On teste <em>avant</em> d\u2019écrire. Comparer à <code>CAPACITE</code> suffit, puisque <code>sommet</code> compte les éléments.</span></li>' +
      '<li><b class="lx-n">2</b><span><code>p->sommet</code> désigne la première case libre : on y écrit directement, sans calcul.</span></li>' +
      '<li><b class="lx-n">3</b><span>On incrémente en dernier. L\u2019invariant « <code>sommet</code> = nombre d\u2019éléments » est à nouveau vrai.</span></li>'));

    art.appendChild(callout('error',
      '<p><strong>Écrire sans vérifier.</strong> La version compacte ci-dessous est tentante, mais si la pile est pleine elle écrit en dehors du tableau. En C, c\u2019est un <em>comportement indéfini</em> : aucun message d\u2019erreur, et d\u2019autres variables peuvent être écrasées en silence.</p>'));
    var cmp = el('div', 'lx-compare'); art.lastChild.querySelector('.lx-callout-body').appendChild(cmp);
    cmp.appendChild(codeBlock('void empiler(Pile *p, int valeur)\n{\n    p->donnees[p->sommet++] = valeur;\n}', { file: 'à éviter', bad: true }));
    cmp.appendChild(codeBlock('if (p->sommet == CAPACITE) {\n    return 0;\n}\np->donnees[p->sommet++] = valeur;', { file: 'correct', good: true }));
    art.appendChild(callout('info', '<p>Empiler ne parcourt jamais le tableau : une comparaison, une écriture, une incrémentation. Le coût est le même pour 1 ou 1\u00a0000 éléments. On dit que l\u2019opération est en <strong>temps constant</strong>, noté O(1).</p>'));

    /* quick self-check */
    var q = el('section', 'lx-check', null, { 'aria-labelledby': 'lx-q1' }); art.appendChild(q);
    q.innerHTML = '<p class="lx-check-t" id="lx-q1">' + icon('hint', 12) + 'Vérifiez votre compréhension</p>' +
      '<p>Une pile contient 4 éléments. Après <code>empiler(&amp;p, 7)</code>, que vaut <code>p->sommet</code> ?</p>' +
      '<div class="lx-options" role="radiogroup" aria-labelledby="lx-q1">' +
      ['3', '4', '5'].map(function (v) { return '<button type="button" role="radio" aria-checked="false" data-v="' + v + '">' + v + '</button>'; }).join('') + '</div><p class="lx-check-fb" aria-live="polite"></p>';
    $$(q, '[role=radio]').forEach(function (b) {
      b.addEventListener('click', function () {
        $$(q, '[role=radio]').forEach(function (x) { x.setAttribute('aria-checked', x === b); x.classList.remove('is-right', 'is-wrong'); });
        var ok = b.getAttribute('data-v') === '5';
        b.classList.add(ok ? 'is-right' : 'is-wrong');
        $(q, '.lx-check-fb').innerHTML = ok ? icon('check', 11) + ' Exact : <code>sommet</code> valait 4, il est incrémenté une fois après l\u2019écriture dans <code>donnees[4]</code>.' :
          icon('warn', 11) + ' Pas tout à fait. <code>sommet</code> compte les éléments : il valait 4, et <code>empiler</code> l\u2019augmente de 1.';
        $(q, '.lx-check-fb').className = 'lx-check-fb ' + (ok ? 'is-right' : 'is-wrong');
      });
    });

    /* section pager + transition to the lab */
    var pager = el('nav', 'lx-pager', null, { 'aria-label': 'Sections' }); art.appendChild(pager);
    pager.innerHTML = '<a href="#" class="lx-pager-prev">' + icon('back', 11) + '<span><em>Section précédente</em>1. Le modèle de la pile</span></a>' +
      '<a href="#" class="lx-pager-next"><span><em>Section suivante</em>3. Dépiler un élément</span>' + icon('next', 11) + '</a>';
    var lab = el('aside', 'lx-bridge'); art.appendChild(lab);
    lab.innerHTML = '<div class="lx-bridge-art" aria-hidden="true"><i></i><i></i><i></i><b></b></div>' +
      '<div><p class="lx-eyebrow">Après les 4 sections</p><p class="lx-bridge-t">Le laboratoire</p>' +
      '<p>Empilez, dépilez, consultez le sommet, et regardez le tableau réagir case par case, y compris quand la pile est vide ou pleine.</p></div>' +
      '<a href="#" class="lx-btn lx-btn--ghost">' + icon('flask', 12) + 'Aperçu du laboratoire</a>';
    $$(art, '.lx-pager a, .lx-bridge a').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); toast(root, 'Prototype : chaque écran du chapitre est présenté séparément dans le Design System.'); }); });
    return root;
  }

  /* ================================================================== SCREEN 2 · interactive lab */
  function mountLab(host, opts) {
    opts = opts || {};
    var root = el('div', 'lx lx-page'); host.appendChild(root);
    root.appendChild(header(root, { course: COURSE, chapter: CHAPTER, level: LEVEL, step: 'labo', pct: 52, theme: opts.theme || 'sombre', done: ['cours'], locked: ['defi'] }));
    var g = el('div', 'lx-lab'); root.appendChild(g);
    g.innerHTML =
      '<section class="lx-panel lx-lab-ctrl" aria-labelledby="lab-t">' +
      '<p class="lx-eyebrow">Laboratoire</p><h1 class="lx-h1 lx-h1--s" id="lab-t">Manipuler une pile</h1>' +
      '<p class="lx-small">Chaque bouton appelle la fonction C correspondante sur une pile <code>p</code> de capacité 6.</p>' +
      '<label class="lx-field"><span>Valeur à empiler <em>(entier)</em></span><input type="number" inputmode="numeric" value="42" step="1" min="-9999" max="9999" aria-describedby="lab-help"></label>' +
      '<p class="lx-help" id="lab-help">Entrée empile la valeur.</p>' +
      '<div class="lx-ops">' +
      '<button type="button" class="lx-btn lx-btn--primary" data-op="push">' + icon('down', 12) + '<span>Empiler<code>empiler(&amp;p, v)</code></span></button>' +
      '<button type="button" class="lx-btn" data-op="pop">' + icon('up', 12) + '<span>Dépiler<code>depiler(&amp;p)</code></span></button>' +
      '<button type="button" class="lx-btn" data-op="peek">' + icon('eye', 12) + '<span>Consulter le sommet<code>sommet(&amp;p)</code></span></button>' +
      '<button type="button" class="lx-btn lx-btn--quiet" data-op="reset">' + icon('reset', 12) + '<span>Réinitialiser<code>initialiser(&amp;p)</code></span></button></div>' +
      '<dl class="lx-state"><div><dt>Taille</dt><dd data-k="size"></dd></div><div><dt>Sommet</dt><dd data-k="top"></dd></div><div><dt>État</dt><dd data-k="state"></dd></div></dl>' +
      '</section>' +
      '<section class="lx-lab-viz" aria-label="Visualisation de la pile"><div class="lx-viz-host"></div>' +
      '<div class="lx-feedback" role="status" aria-live="polite"></div></section>' +
      '<section class="lx-panel lx-lab-log" aria-labelledby="log-t"><p class="lx-eyebrow" id="log-t">Journal des opérations</p><ol class="lx-log"></ol>' +
      '<p class="lx-small lx-log-empty">Les appels apparaîtront ici, avec leur effet.</p></section>';
    var sv = StackView($(g, '.lx-viz-host'), { cap: 6, values: [10, 20, 30] });
    var input = $(g, 'input'), fb = $(g, '.lx-feedback'), log = $(g, '.lx-log');
    function state() {
      var n = sv.size();
      $(g, '[data-k=size]').innerHTML = n + '<span> / ' + sv.cap + '</span>';
      $(g, '[data-k=top]').innerHTML = n ? '<code>donnees[' + (n - 1) + ']</code> = ' + sv.top() : '<span class="lx-muted">aucun</span>';
      var s = n === 0 ? ['vide', 'Vide'] : n === sv.cap ? ['full', 'Pleine'] : ['ok', 'Partielle'];
      $(g, '[data-k=state]').innerHTML = '<span class="lx-pill lx-pill--' + s[0] + '">' + s[1] + '</span>';
      $(g, '[data-op=pop]').setAttribute('aria-describedby', n ? '' : 'lab-empty');
    }
    function feedback(kind, title, html) {
      fb.className = 'lx-feedback is-' + kind;
      fb.innerHTML = '<p class="lx-feedback-t">' + icon(kind === 'error' ? 'warn' : kind === 'ok' ? 'check' : 'info', 12) + title + '</p><p>' + html + '</p>';
    }
    function addLog(callHtml, res, kind) {
      $(g, '.lx-log-empty').hidden = true;
      var li = el('li', 'is-' + kind, '<code>' + callHtml + '</code><span>' + res + '</span>');
      log.insertBefore(li, log.firstChild);
      while (log.children.length > 9) log.removeChild(log.lastChild);
    }
    function op(name) {
      var n = sv.size();
      if (name === 'push') {
        var raw = input.value.trim(), v = Number(raw);
        if (raw === '' || !Number.isInteger(v)) { feedback('error', 'Valeur invalide', 'La pile stocke des <code>int</code> : saisissez un entier, par exemple 42.'); input.focus(); return; }
        var r = sv.push(v);
        if (r.ok) { feedback('ok', 'Empilé', '<code>' + v + '</code> est écrit dans <code>donnees[' + n + ']</code>, puis <code>sommet</code> passe de ' + n + ' à ' + (n + 1) + '. Les autres cases ne bougent pas.'); addLog('empiler(&amp;p, ' + v + ')', '→ 1', 'ok'); }
        else { feedback('error', 'Pile pleine', '<code>sommet</code> vaut ' + n + ', égal à <code>CAPACITE</code> : il n\u2019y a plus de case libre. <code>empiler</code> refuse et renvoie <code>0</code>. Sans ce test, l\u2019écriture déborderait du tableau (comportement indéfini).'); addLog('empiler(&amp;p, ' + v + ')', '→ 0, pile pleine', 'error'); }
        input.value = String(Math.min(9999, v + 1));
      } else if (name === 'pop') {
        var p = sv.pop();
        if (p.ok) { feedback('ok', 'Dépilé : ' + p.value, '<code>sommet</code> recule de ' + n + ' à ' + (n - 1) + ', et la fonction renvoie <code>donnees[' + (n - 1) + '] = ' + p.value + '</code>. La valeur reste dans le tableau, mais elle est <em>hors de la pile</em> : elle sera écrasée au prochain empilement.'); addLog('depiler(&amp;p)', '→ ' + p.value, 'ok'); }
        else { feedback('error', 'Pile vide', 'Il n\u2019y a rien à dépiler : <code>sommet</code> vaut 0. Appelez <code>est_vide(&amp;p)</code> avant <code>depiler</code>. Sinon, la fonction lirait <code>donnees[-1]</code>, une case qui n\u2019existe pas.'); addLog('depiler(&amp;p)', 'refusé : pile vide', 'error'); }
      } else if (name === 'peek') {
        var k = sv.peek();
        if (k.ok) { feedback('info', 'Sommet : ' + k.value, '<code>sommet(&amp;p)</code> lit <code>donnees[' + (n - 1) + ']</code> sans rien modifier : la taille reste ' + n + '.'); addLog('sommet(&amp;p)', '→ ' + k.value, 'info'); }
        else { feedback('error', 'Pile vide', 'Une pile vide n\u2019a pas de sommet. Vérifiez <code>est_vide(&amp;p)</code> avant de consulter.'); addLog('sommet(&amp;p)', 'refusé : pile vide', 'error'); }
      } else if (name === 'reset') {
        sv.reset([], true);
        feedback('info', 'Pile réinitialisée', '<code>initialiser</code> remet seulement <code>sommet</code> à 0. Les anciennes valeurs restent en mémoire, grisées : aucune n\u2019appartient plus à la pile.');
        addLog('initialiser(&amp;p)', 'sommet = 0', 'info');
      }
      state();
    }
    $$(g, '[data-op]').forEach(function (b) { b.addEventListener('click', function () { op(b.getAttribute('data-op')); }); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); op('push'); } });
    state();
    feedback('info', 'Prêt', 'La pile contient 10, 20 et 30. Le pointeur doré <code>sommet</code> désigne la prochaine case libre, pas le dernier élément.');
    return root;
  }

  /* ================================================================== SCREEN 3 · code editor + synchronised simulation */
  var DEMO_CODE = [
    '#include <stdio.h>',
    '#include "pile.h"   /* Pile, initialiser, empiler, depiler, sommet */',
    '',
    'int main(void)',
    '{',
    '    Pile p;',
    '    initialiser(&p);           /* sommet = 0 */',
    '',
    '    empiler(&p, 10);',
    '    empiler(&p, 20);',
    '    empiler(&p, 30);',
    '',
    '    int x = depiler(&p);       /* x reçoit 30 */',
    '    printf("dépilé : %d\\n", x);',
    '',
    '    empiler(&p, x + 5);',
    '    printf("sommet : %d\\n", sommet(&p));',
    '    return 0;',
    '}'
  ].join('\n');

  function Simulator() {
    var CAP = 6;
    function strip(line) { return line.replace(/\/\*.*?\*\//g, '').replace(/\/\/.*$/, '').trim(); }
    function parse(src) {
      var lines = src.split('\n'), steps = [], errors = [], start = -1, depth = 0, i;
      for (i = 0; i < lines.length; i++) if (/\bint\s+main\s*\(/.test(lines[i])) { start = i; break; }
      if (start < 0) return { steps: [], errors: [{ line: 0, msg: 'Fonction main introuvable : la simulation exécute le corps de main.' }] };
      for (i = start; i < lines.length; i++) {
        var s = strip(lines[i]);
        if (s.indexOf('{') >= 0) { depth += (s.match(/\{/g) || []).length; if (i === start || s === '{') continue; }
        if (s.indexOf('}') >= 0) { depth -= (s.match(/\}/g) || []).length; if (depth <= 0) break; continue; }
        if (!s || i === start) continue;
        if (!/;$/.test(s)) { errors.push({ line: i, msg: '« ; » attendu en fin d\u2019instruction.' }); continue; }
        steps.push({ line: i, code: s.slice(0, -1).trim() });
      }
      return { steps: steps, errors: errors };
    }
    /* expressions: integers, variables, p.sommet, sommet(&p), + - * / % and parentheses */
    function evalExpr(src, env) {
      var toks = src.match(/\d+|[A-Za-z_]\w*(?:\.\w+)?(?:\s*\(\s*&\s*p\s*\))?|[-+*/%()]/g) || [], k = 0;
      if (toks.join('').replace(/\s/g, '') !== src.replace(/\s/g, '')) throw new Error('Expression non prise en charge par la simulation : ' + src);
      function atom() {
        var t = toks[k++];
        if (t === undefined) throw new Error('Expression incomplète : ' + src);
        if (t === '(') { var v = add(); if (toks[k++] !== ')') throw new Error('Parenthèse fermante attendue.'); return v; }
        if (t === '-') return -atom();
        if (/^\d+$/.test(t)) return +t;
        var c = t.replace(/\s/g, '');
        if (c === 'sommet(&p)') return env.call('sommet');
        if (c === 'p.sommet') { env.needInit(); return env.size(); }
        if (/^[A-Za-z_]\w*$/.test(c)) { if (!(c in env.vars)) throw new Error('Variable « ' + c + ' » non déclarée.'); return env.vars[c]; }
        throw new Error('Appel non pris en charge : ' + t);
      }
      function mul() { var v = atom(); while (/^[*/%]$/.test(toks[k] || '')) { var o = toks[k++], r = atom(); if ((o === '/' || o === '%') && r === 0) throw new Error('Division par zéro.'); v = o === '*' ? v * r : o === '/' ? Math.trunc(v / r) : v % r; } return v; }
      function add() { var v = mul(); while (/^[-+]$/.test(toks[k] || '')) { var o = toks[k++], r = mul(); v = o === '+' ? v + r : v - r; } return v; }
      var v = add(); if (k < toks.length) throw new Error('Expression non prise en charge : ' + src); return v;
    }
    function fmt(f, args) { var i = 0; return f.replace(/%d/g, function () { return args[i++]; }).replace(/\\n/g, '\n'); }
    /* one statement → effect description */
    function exec(st, env) {
      var c = st.code, m;
      if (/^Pile\s+p$/.test(c)) { env.declared = true; return { kind: 'decl', explain: '<code>Pile p;</code> réserve la structure. Ses champs ne sont pas initialisés : <code>sommet</code> contient une valeur indéterminée.' }; }
      if (/^initialiser\(\s*&\s*p\s*\)$/.test(c)) { env.need(); env.init = true; env.n = 0; return { kind: 'init', explain: '<code>initialiser(&amp;p)</code> met <code>p.sommet</code> à 0 : la pile est vide.' }; }
      if ((m = /^empiler\(\s*&\s*p\s*,\s*(.+)\)$/.exec(c))) {
        env.needInit(); var v = evalExpr(m[1], env), n = env.n;
        if (n === CAP) return { kind: 'full', value: v, ret: 0, explain: '<code>sommet</code> vaut ' + n + ' = <code>CAPACITE</code> : la pile est pleine, <code>empiler</code> renvoie 0 sans écrire.' };
        env.mem[n] = v; env.n++; return { kind: 'push', value: v, at: n, explain: 'Écrit <code>' + v + '</code> dans <code>p.donnees[' + n + ']</code>, puis <code>p.sommet</code> passe de ' + n + ' à ' + (n + 1) + '.' };
      }
      if ((m = /^(?:int\s+([A-Za-z_]\w*)\s*=\s*)?depiler\(\s*&\s*p\s*\)$/.exec(c))) {
        env.needInit();
        if (env.n === 0) throw { sim: true, msg: '<code>depiler</code> sur une pile vide : la précondition <code>!est_vide(&amp;p)</code> n\u2019est pas respectée. En C, la fonction lirait <code>donnees[-1]</code> : comportement indéfini.' };
        var val = env.mem[env.n - 1]; env.n--;
        if (m[1]) env.vars[m[1]] = val;
        return { kind: 'pop', value: val, explain: '<code>p.sommet</code> recule de ' + (env.n + 1) + ' à ' + env.n + ' ; la fonction renvoie <code>p.donnees[' + env.n + '] = ' + val + '</code>' + (m[1] ? ', stocké dans <code>' + m[1] + '</code>.' : ' (valeur ignorée).') };
      }
      if ((m = /^int\s+([A-Za-z_]\w*)\s*=\s*(.+)$/.exec(c))) { var e = evalExpr(m[2], env); env.vars[m[1]] = e; return { kind: 'var', explain: '<code>' + m[1] + '</code> reçoit ' + e + '.' }; }
      if ((m = /^([A-Za-z_]\w*)\s*=\s*(.+)$/.exec(c))) { if (!(m[1] in env.vars)) throw new Error('Variable « ' + m[1] + ' » non déclarée.'); env.vars[m[1]] = evalExpr(m[2], env); return { kind: 'var', explain: '<code>' + m[1] + '</code> vaut maintenant ' + env.vars[m[1]] + '.' }; }
      if ((m = /^printf\(\s*"((?:[^"\\]|\\.)*)"\s*((?:,\s*[^,]+)*)\)$/.exec(c))) {
        var args = m[2] ? m[2].split(',').slice(1).map(function (a) { return evalExpr(a.trim(), env); }) : [];
        if ((m[1].match(/%d/g) || []).length !== args.length) throw new Error('Le nombre de %d ne correspond pas au nombre d\u2019arguments de printf.');
        return { kind: 'out', out: fmt(m[1], args), explain: '<code>printf</code> affiche le texte dans la console.' };
      }
      if (/^return\s+0$/.test(c)) return { kind: 'end', explain: '<code>main</code> se termine et renvoie 0 : le programme s\u2019est bien déroulé.' };
      throw new Error('Instruction non reconnue par la simulation : « ' + c + ' ». Le simulateur ne couvre que les appels de pile.h, les déclarations <code>int</code>, les affectations et <code>printf</code> avec <code>%d</code>.');
    }
    function env() {
      var e = { vars: {}, mem: new Array(CAP), n: 0, init: false, declared: false };
      e.need = function () { if (!e.declared) throw new Error('La variable « p » n\u2019est pas déclarée (ajoutez « Pile p; »).'); };
      e.needInit = function () { e.need(); if (!e.init) throw { sim: true, msg: '<code>p</code> est utilisée avant <code>initialiser(&amp;p)</code> : <code>p.sommet</code> a une valeur indéterminée en C.' }; };
      e.size = function () { return e.n; };
      e.call = function (f) { e.needInit(); if (f === 'sommet') { if (!e.n) throw { sim: true, msg: '<code>sommet</code> sur une pile vide : il n\u2019y a aucune valeur à lire.' }; return e.mem[e.n - 1]; } };
      return e;
    }
    return { parse: parse, exec: exec, env: env, CAP: CAP };
  }

  function mountEditor(host, opts) {
    opts = opts || {};
    var root = el('div', 'lx lx-page'); host.appendChild(root);
    root.appendChild(header(root, { course: COURSE, chapter: CHAPTER, level: LEVEL, step: 'code', pct: 74, theme: opts.theme || 'sombre', done: ['cours', 'labo'], locked: ['defi'] }));
    var w = el('div', 'lx-ws'); root.appendChild(w);
    w.innerHTML =
      '<div class="lx-sim-banner" role="note">' + icon('info', 12) + '<p><strong>Simulation pédagogique.</strong> Ce code n\u2019est pas compilé : un interpréteur rejoue, ligne par ligne, un sous-ensemble du C limité aux appels de <code>pile.h</code>, aux variables <code>int</code> et à <code>printf</code>. Un vrai compilateur pourrait signaler d\u2019autres erreurs.</p>' +
      '<details><summary>Ce qui est pris en charge</summary><ul><li><code>Pile p;</code> et <code>initialiser(&amp;p);</code></li><li><code>empiler(&amp;p, expr);</code>, <code>depiler(&amp;p);</code>, <code>int x = depiler(&amp;p);</code></li><li><code>sommet(&amp;p)</code> et <code>p.sommet</code> dans une expression</li><li><code>int a = expr;</code>, <code>a = expr;</code> avec + − * / % et parenthèses</li><li><code>printf("… %d …", expr);</code> et <code>return 0;</code></li></ul></details></div>' +
      '<section class="lx-ws-code" aria-label="Éditeur"><div class="lx-toolbar" role="toolbar" aria-label="Exécution">' +
      '<button type="button" class="lx-btn lx-btn--primary" data-c="run">' + icon('play', 11) + 'Exécuter</button>' +
      '<button type="button" class="lx-btn" data-c="step">' + icon('step', 11) + 'Pas à pas</button>' +
      '<button type="button" class="lx-btn" data-c="pause" disabled>' + icon('pause', 11) + 'Pause</button>' +
      '<button type="button" class="lx-btn lx-btn--quiet" data-c="reset">' + icon('reset', 11) + 'Réinitialiser</button>' +
      '<label class="lx-speed"><span>Vitesse</span><input type="range" min="0.5" max="3" step="0.5" value="1" aria-valuetext="1×"><output>1×</output></label>' +
      '<span class="lx-status" role="status"></span></div>' +
      '<div class="lx-file">' + icon('code', 12) + '<span>main.c</span><em id="ed-help">Échap puis Tab pour quitter l\u2019éditeur</em></div><div class="lx-ed-host"></div></section>' +
      '<section class="lx-ws-viz" aria-label="État du programme"><div class="lx-ws-stack"><p class="lx-eyebrow">Pile <code>p</code></p><div class="lx-viz-host"></div></div>' +
      '<div class="lx-vars"><p class="lx-eyebrow">Variables</p><table><thead><tr><th scope="col">Nom</th><th scope="col">Type</th><th scope="col">Valeur</th></tr></thead><tbody></tbody></table></div></section>' +
      '<section class="lx-ws-explain" aria-live="polite"><p class="lx-eyebrow">Opération en cours</p><div class="lx-explain"></div></section>' +
      '<section class="lx-ws-console" aria-label="Console"><p class="lx-eyebrow">Console <span>sortie simulée</span></p><pre class="lx-console" tabindex="0"></pre></section>';
    var ed = Editor($(w, '.lx-ed-host'), opts.code || DEMO_CODE);
    var sv = StackView($(w, '.lx-viz-host'), { cap: 6, compact: true, memTitle: 'p.donnees' });
    var sim = Simulator(), prog = null, E = null, pc = 0, timer = 0, mode = 'idle', speed = 1;
    var cons = $(w, '.lx-console'), explain = $(w, '.lx-explain'), status = $(w, '.lx-status'), tbody = $(w, '.lx-vars tbody');
    function btn(n) { return $(w, '[data-c=' + n + ']'); }
    function setMode(m) {
      mode = m;
      var lab = { idle: 'Prêt', running: 'Exécution…', paused: 'En pause', done: 'Terminé', error: 'Arrêt sur erreur' }[m];
      status.className = 'lx-status is-' + m; status.textContent = lab;
      btn('pause').disabled = m !== 'running';
      btn('run').disabled = m === 'running' || m === 'done' || m === 'error';
      btn('step').disabled = m === 'running' || m === 'done' || m === 'error';
    }
    function print(txt, cls) { var s = el('span', cls || '', null); s.textContent = txt; cons.appendChild(s); cons.scrollTop = cons.scrollHeight; }
    function vars(changed) {
      var rows = [];
      rows.push(['p.sommet', 'int', E && E.init ? E.n : (E && E.declared ? '?' : '\u2014'), changed === 'sommet']);
      if (E) Object.keys(E.vars).forEach(function (k) { rows.push([k, 'int', E.vars[k], changed === k]); });
      tbody.innerHTML = rows.map(function (r) { return '<tr' + (r[3] ? ' class="is-changed"' : '') + '><th scope="row"><code>' + r[0] + '</code></th><td>' + r[1] + '</td><td><code>' + r[2] + '</code></td></tr>'; }).join('');
    }
    function reset() {
      clearTimeout(timer); prog = null; E = null; pc = 0; cons.innerHTML = ''; sv.reset([], false); ed.setActive(-1); ed.setError(-1);
      explain.innerHTML = '<p class="lx-muted">Lancez <b>Exécuter</b> ou avancez <b>Pas à pas</b> : chaque instruction est surlignée dans l\u2019éditeur et expliquée ici.</p>';
      vars(); setMode('idle');
    }
    function compile() {
      prog = sim.parse(ed.value()); E = sim.env(); pc = 0; cons.innerHTML = ''; sv.reset([], false);
      print('$ simulation de main.c (non compilé)', 'is-info');
      if (prog.errors.length) {
        prog.errors.forEach(function (er) { print('ligne ' + (er.line + 1) + ' : ' + er.msg, 'is-error'); });
        ed.setError(prog.errors[0].line); explain.innerHTML = '<p class="lx-explain-err">' + icon('warn', 11) + ' Corrigez la ligne ' + (prog.errors[0].line + 1) + ' : ' + esc(prog.errors[0].msg) + '</p>';
        setMode('error'); return false;
      }
      return true;
    }
    function step() {
      if (!prog && !compile()) return false;
      if (pc >= prog.steps.length) { finish(); return false; }
      var st = prog.steps[pc++]; ed.setActive(st.line);
      var before = E.n, r;
      try { r = sim.exec(st, E); }
      catch (err) {
        var msg = err.sim ? err.msg : esc(err.message).replace(/&lt;(\/?code)&gt;/g, '<$1>');
        print('ligne ' + (st.line + 1) + ' : ' + (err.sim ? 'erreur d\u2019exécution (simulée)' : 'non pris en charge'), 'is-error');
        explain.innerHTML = '<p class="lx-explain-line"><code>' + esc(st.code) + ';</code></p><p class="lx-explain-err">' + icon('warn', 11) + ' ' + msg + '</p>';
        ed.setError(st.line); if (err.sim) sv.pop(); setMode('error'); return false;
      }
      if (r.kind === 'push') sv.push(r.value);
      else if (r.kind === 'pop') sv.pop();
      else if (r.kind === 'full') sv.push(r.value);
      else if (r.kind === 'init') sv.reset([], false);
      if (r.kind === 'out') print(r.out.replace(/\n$/, ''), 'is-out');
      if (r.kind === 'full') print('ligne ' + (st.line + 1) + ' : empiler a renvoyé 0 (pile pleine)', 'is-warn');
      explain.innerHTML = '<p class="lx-explain-line"><span>ligne ' + (st.line + 1) + '</span><code>' + esc(st.code) + ';</code></p><p>' + r.explain + '</p>';
      vars(E.n !== before ? 'sommet' : (r.kind === 'var' || (r.kind === 'pop' && /^int/.test(st.code)) ? (st.code.match(/^int\s+(\w+)|^(\w+)\s*=/) || [])[1] || (st.code.match(/^(\w+)\s*=/) || [])[1] : null));
      if (r.kind === 'end') { finish(); return false; }
      return true;
    }
    function finish() { clearTimeout(timer); print('programme terminé (code de retour 0)', 'is-info'); setMode('done'); }
    function loop() { if (mode !== 'running') return; if (step()) timer = setTimeout(loop, (RM() ? 600 : 1000) / speed); }
    btn('run').addEventListener('click', function () { if (mode === 'idle' && !compile()) return; setMode('running'); loop(); });
    btn('step').addEventListener('click', function () { if (mode === 'idle' && !compile()) return; setMode('paused'); step(); });
    btn('pause').addEventListener('click', function () { clearTimeout(timer); setMode('paused'); });
    btn('reset').addEventListener('click', reset);
    var rng = $(w, '.lx-speed input');
    rng.addEventListener('input', function () { speed = +rng.value; $(w, '.lx-speed output').textContent = speed + '×'; rng.setAttribute('aria-valuetext', speed + '×'); });
    ed.onChange(function () { if (mode !== 'idle') reset(); });
    reset();
    if (opts.autostep) { for (var i = 0; i < opts.autostep; i++) { if (i === 0) { compile(); setMode('paused'); } step(); } }
    return root;
  }

  /* ================================================================== SCREEN 4 · mini-challenge + chapter success */
  function mountChallenge(host, opts) {
    opts = opts || {};
    var root = el('div', 'lx lx-page'); host.appendChild(root);
    root.appendChild(header(root, { course: COURSE, chapter: CHAPTER, level: LEVEL, step: 'defi', pct: 90, theme: opts.theme || 'clair', done: ['cours', 'labo', 'code'] }));
    var START = [10, 20, 30, 40], MAX = 4;
    var c = el('div', 'lx-chal'); root.appendChild(c);
    c.innerHTML =
      '<section class="lx-chal-brief"><p class="lx-eyebrow">Défi du chapitre</p><h1 class="lx-h1 lx-h1--s">Trois éléments, 50 au sommet</h1>' +
      '<div class="lx-goal"><p class="lx-goal-t">' + icon('flag', 12) + 'Objectif</p><p>À partir de la pile ci-contre, écrivez une suite d\u2019appels qui produit une pile contenant <strong>exactement 3 éléments</strong>, avec la valeur <strong>50 au sommet</strong>.</p>' +
      '<ul class="lx-rules"><li>Au plus <b>' + MAX + '</b> appels.</li><li>Seuls <code>empiler</code> et <code>depiler</code> sont autorisés.</li><li>Les éléments sous le sommet peuvent être quelconques.</li></ul></div>' +
      '<div class="lx-builder"><p class="lx-eyebrow">Votre programme</p>' +
      '<ol class="lx-prog" aria-label="Appels du programme"></ol>' +
      '<div class="lx-add"><button type="button" class="lx-btn" data-a="pop">' + icon('plus', 9) + '<code>depiler(&amp;p);</code></button>' +
      '<span class="lx-add-push"><button type="button" class="lx-btn" data-a="push">' + icon('plus', 9) + '<code>empiler(&amp;p,</code></button><input type="number" value="50" aria-label="Valeur à empiler" step="1"><code>);</code></span></div>' +
      '<div class="lx-chal-actions"><button type="button" class="lx-btn lx-btn--primary" data-a="check">' + icon('check', 11) + 'Valider</button><button type="button" class="lx-btn lx-btn--quiet" data-a="clear">' + icon('reset', 11) + 'Effacer</button>' +
      '<button type="button" class="lx-btn lx-btn--quiet lx-hint-btn" data-a="hint" aria-expanded="false">' + icon('hint', 12) + 'Indice <span>(0/3)</span></button></div>' +
      '<div class="lx-hints" aria-live="polite"></div></div>' +
      '<div class="lx-verdict" role="status" aria-live="polite"></div></section>' +
      '<section class="lx-chal-viz" aria-label="Pile du défi"><p class="lx-eyebrow lx-viz-label">Pile <code>p</code> \u00b7 état de départ</p><div class="lx-viz-host"></div>' +
      '<p class="lx-small lx-target"><span>Cible</span><code>taille == 3</code><code>sommet(&amp;p) == 50</code></p></section>';
    var sv = StackView($(c, '.lx-viz-host'), { cap: 6, values: START, memory: false });
    var prog = [], hints = 0, running = false;
    var HINTS = [
      'Comptez : la pile part de 4 éléments et doit finir à 3. Il faudra en retirer plus qu\u2019en ajouter.',
      'Le 50 doit être le dernier élément ajouté : <code>empiler(&amp;p, 50)</code> sera votre dernier appel.',
      'Juste avant ce dernier appel, la pile doit contenir 2 éléments : dépilez deux fois (40, puis 30).'
    ];
    var list = $(c, '.lx-prog');
    function renderProg() {
      list.innerHTML = prog.length ? prog.map(function (p, i) {
        return '<li><span class="lx-ln">' + (i + 1) + '</span><code>' + (p.op === 'pop' ? 'depiler(&amp;p);' : 'empiler(&amp;p, ' + p.v + ');') + '</code><button type="button" class="lx-x" data-i="' + i + '" aria-label="Retirer l\u2019appel ' + (i + 1) + '">' + icon('trash', 10) + '</button></li>';
      }).join('') : '<li class="lx-prog-empty">Ajoutez des appels avec les boutons ci-dessous.</li>';
      $$(list, '.lx-x').forEach(function (b) { b.addEventListener('click', function () { prog.splice(+b.getAttribute('data-i'), 1); renderProg(); }); });
      $$(c, '[data-a=pop],[data-a=push]').forEach(function (b) { b.disabled = prog.length >= MAX || running; });
      $(c, '[data-a=check]').disabled = !prog.length || running;
    }
    function verdict(kind, title, html) { var v = $(c, '.lx-verdict'); v.className = 'lx-verdict is-' + kind; v.innerHTML = '<p class="lx-verdict-t">' + icon(kind === 'ok' ? 'check' : 'warn', 12) + title + '</p>' + html; }
    $(c, '[data-a=pop]').addEventListener('click', function () { prog.push({ op: 'pop' }); renderProg(); });
    $(c, '[data-a=push]').addEventListener('click', function () {
      var v = Number($(c, '.lx-add-push input').value);
      if (!Number.isInteger(v)) { verdict('error', 'Valeur invalide', '<p>Saisissez un entier.</p>'); return; }
      prog.push({ op: 'push', v: v }); renderProg();
    });
    $(c, '[data-a=clear]').addEventListener('click', function () { prog = []; sv.reset(START); $(c, '.lx-verdict').className = 'lx-verdict'; $(c, '.lx-verdict').innerHTML = ''; renderProg(); });
    $(c, '[data-a=hint]').addEventListener('click', function () {
      if (hints >= HINTS.length) return;
      hints++; var hb = $(c, '[data-a=hint]');
      $(c, '.lx-hints').insertAdjacentHTML('beforeend', '<p><b>Indice ' + hints + '</b> ' + HINTS[hints - 1] + '</p>');
      $(hb, 'span').textContent = '(' + hints + '/3)'; hb.setAttribute('aria-expanded', 'true');
      if (hints === HINTS.length) hb.disabled = true;
    });
    $(c, '[data-a=check]').addEventListener('click', function () {
      if (running) return; running = true; renderProg(); sv.reset(START);
      $(c, '.lx-viz-label').innerHTML = 'Pile <code>p</code> \u00b7 exécution';
      var lines = $$(list, 'li');
      (function run(i) {
        lines.forEach(function (li, j) { li.classList.toggle('is-active', j === i); });
        if (i >= prog.length) { running = false; renderProg(); $(c, '.lx-viz-label').innerHTML = 'Pile <code>p</code> \u00b7 résultat'; judge(); return; }
        var p = prog[i], r = p.op === 'pop' ? sv.pop() : sv.push(p.v);
        if (!r.ok) {
          running = false; renderProg(); lines[i].classList.add('is-error');
          verdict('error', 'L\u2019appel ' + (i + 1) + ' échoue', r.reason === 'empty' ? '<p>La pile est vide à ce moment : <code>depiler</code> n\u2019a rien à retirer. Comptez les éléments restants avant chaque appel.</p>' : '<p>La pile est pleine (6 éléments) : <code>empiler</code> renverrait 0.</p>');
          return;
        }
        wait(650).then(function () { run(i + 1); });
      })(0);
    });
    function judge() {
      var vals = sv.values(), n = vals.length, top = vals[n - 1];
      if (n === 3 && top === 50) return success();
      var why = [];
      if (n !== 3) why.push('La pile contient <b>' + n + '</b> élément' + (n > 1 ? 's' : '') + ' au lieu de 3 : ' + (n > 3 ? 'il faut dépiler davantage.' : 'vous avez trop dépilé.'));
      if (top !== 50) why.push(n ? 'Le sommet vaut <b>' + top + '</b>, pas 50. Le sommet est toujours <em>le dernier élément empilé</em>.' : 'La pile est vide : elle n\u2019a pas de sommet.');
      verdict('error', 'Pas encore', '<p>Pile obtenue, de la base au sommet : <code>[' + vals.join(', ') + ']</code>.</p><ul>' + why.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul><p class="lx-small">Modifiez votre programme et validez à nouveau.' + (hints < 3 ? ' Un indice est disponible.' : '') + '</p>');
    }
    function success() {
      sv.glow();
      var stp = $(root, '.lx-steps .is-current'); if (stp) { stp.className = 'is-done'; $(stp, 'i').innerHTML = icon('check', 9); }
      var mt = $(root, '.lx-meter'); if (mt) { mt.setAttribute('aria-valuenow', 100); $(mt, 'span').textContent = '100\u00a0%'; $(mt, 'b').style.width = '100%'; }
      verdict('ok', 'Pile conforme', '<p><code>[' + sv.values().join(', ') + ']</code> : trois éléments, 50 au sommet, en ' + prog.length + ' appel' + (prog.length > 1 ? 's' : '') + '.</p>');
      wait(900).then(function () {
        c.classList.add('is-won');
        var w = el('section', 'lx-win', null, { 'aria-labelledby': 'win-t', tabindex: '-1' });
        w.innerHTML =
          '<div class="lx-win-seal" aria-hidden="true"><span class="lx-badge lx-badge--flip">04</span></div>' +
          '<p class="lx-eyebrow">Niveau 04 accompli</p><h2 class="lx-win-t" id="win-t">Empiler et dépiler</h2>' +
          '<p class="lx-win-sub">' + (hints ? hints + ' indice' + (hints > 1 ? 's' : '') + ' utilisé' + (hints > 1 ? 's' : '') + ' \u00b7 ' : 'Sans indice \u00b7 ') + prog.length + ' appels \u00b7 score retenu 9/10</p>' +
          '<div class="lx-recap"><p class="lx-eyebrow">Ce que vous savez faire</p><ul>' +
          ['Écrire <code>empiler</code> avec le test de capacité avant l\u2019écriture', 'Écrire <code>depiler</code> et refuser une pile vide', 'Lire le sommet sans modifier la pile : <code>donnees[sommet - 1]</code>', 'Expliquer pourquoi ces opérations sont en O(1)']
            .map(function (s) { return '<li>' + icon('check', 10) + '<span>' + s + '</span></li>'; }).join('') + '</ul></div>' +
          '<div class="lx-unlock"><span class="lx-badge lx-badge--locked" aria-hidden="true">05</span><p><b>Niveau 05 débloqué</b> \u00b7 Implémentation en C<br><span class="lx-muted">Écrire le module complet pile.h / pile.c</span></p></div>' +
          '<div class="lx-win-actions"><a href="#" class="lx-btn lx-btn--primary lx-btn--lg">' + icon('map', 12) + 'Retour à la carte</a><a href="#" class="lx-btn lx-btn--quiet">Revoir le chapitre</a></div>';
        $(c, '.lx-chal-brief').appendChild(w);
        $$(w, 'a').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); toast(root, a.textContent.indexOf('carte') > 0 ? 'Sur la carte : fanion planté sur 04, la tête rejoint 05, puis 06 se déverrouille.' : 'Retour au début du chapitre (prototype).'); }); });
        w.focus({ preventScroll: false });
        wait(500).then(function () { var u = $(w, '.lx-unlock .lx-badge'); if (u) u.classList.add('is-open'); });
      });
    }
    renderProg();
    if (opts.solved) { prog = [{ op: 'pop' }, { op: 'pop' }, { op: 'push', v: 50 }]; renderProg(); $(c, '[data-a=check]').click(); }
    if (opts.wrong) { prog = [{ op: 'pop' }, { op: 'push', v: 50 }]; renderProg(); $(c, '[data-a=check]').click(); }
    return root;
  }

  /* ------------------------------------------------------------------ kit specimen */
  function mountKit(host, opts) {
    var root = el('div', 'lx lx-kit'); host.appendChild(root);
    root.setAttribute('data-theme', (opts && opts.theme) === 'sombre' ? 'archipel' : 'archipel-clair');
    var top = el('div', 'lx-kit-row'); root.appendChild(top);
    top.appendChild(themeSwitch(root, (opts && opts.theme) === 'sombre' ? 'sombre' : 'clair'));
    var ic = el('p', 'lx-kit-icons'); ic.innerHTML = Object.keys(ICONS).map(function (k) { return '<span title="' + k + '">' + icon(k, 16) + '<em>' + k + '</em></span>'; }).join(''); root.appendChild(ic);
    var b = el('div', 'lx-kit-row'); root.appendChild(b);
    b.innerHTML = '<button class="lx-btn lx-btn--primary">' + icon('play', 11) + 'Principal</button><button class="lx-btn">Secondaire</button><button class="lx-btn lx-btn--quiet">Discret</button><button class="lx-btn" disabled>Désactivé</button>' +
      '<span class="lx-pill lx-pill--vide">Vide</span><span class="lx-pill lx-pill--ok">Partielle</span><span class="lx-pill lx-pill--full">Pleine</span>';
    var cl = el('div', 'lx-kit-callouts'); root.appendChild(cl);
    cl.appendChild(callout('key', '<p>Une phrase à mémoriser, avec un terme <code>technique</code>.</p>'));
    cl.appendChild(callout('error', '<p>Le piège classique, et sa conséquence concrète.</p>'));
    cl.appendChild(callout('info', '<p>Un complément qui éclaire sans interrompre.</p>'));
    return root;
  }

  window.Demo = { CHAPTERS: CHAPTERS, mountCourse: mountCourse, mountLab: mountLab, mountEditor: mountEditor, mountChallenge: mountChallenge, mountKit: mountKit };
})();
