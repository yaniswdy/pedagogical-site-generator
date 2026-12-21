/* Navigation et progression : relie la carte (index.html) aux pages de chapitre.
   Décrit par window.Site = { id, course: { subject, title }, levels: [{ id, page, title, kind, min, text, points }] }.
   À charger en dernier. Sans ce script, la page reste une suite de sections lisibles. */
(function () {
  'use strict';
  var PM = window.Socle, Site = window.Site, N = Site.levels.length;

  /* ------------------------------------------------------------------ données
     Une clé par site : identifiant et dossier. Deux sites publiés sous la même adresse ne se mélangent donc pas. */
  var racine = new URL(document.body.getAttribute('data-racine') || './', location.href);
  var local = location.protocol === 'file:';
  var CLE = 'socle:' + Site.id + '@' + (local ? racine.pathname.toLowerCase() : racine.pathname);
  var store = null, d = vide();
  try { store = window.localStorage; store.setItem(CLE + '?', '1'); store.removeItem(CLE + '?'); } catch (e) { store = null; }

  function vide() { return { r: 0, t: 0, libre: false, theme: 'clair', ch: {} }; }
  /* ce qui vient du stockage ou de l'adresse n'est pas sûr : on ne garde que les formes attendues */
  function nettoyer(texte) {
    var o = null, out = vide();
    try { o = JSON.parse(texte); } catch (e) { /* données illisibles : on repart de zéro */ }
    if (!o || typeof o !== 'object') return out;
    out.r = +o.r || 0; out.t = +o.t || 0; out.libre = o.libre === true; out.theme = o.theme === 'sombre' ? 'sombre' : 'clair';
    Site.levels.forEach(function (l) {
      var c = o.ch && o.ch[l.id]; if (!c || typeof c !== 'object') return;
      out.ch[l.id] = {
        vus: Array.isArray(c.vus) ? c.vus.filter(function (v) { return typeof v === 'string'; }) : [],
        n: Math.max(0, Math.floor(+c.n) || 0), ok: c.ok === true, fanion: c.fanion === true,
        score: /^\d{1,3}\/\d{1,3}$/.test(c.score) ? c.score : ''
      };
    });
    return out;
  }
  /* r : date de la dernière réinitialisation, la plus récente l'emporte ; à égalité on additionne les acquis */
  function fusion(a, b) {
    if (a.r !== b.r) return a.r > b.r ? a : b;
    var out = a.t >= b.t ? a : b, autre = out === a ? b : a;
    Object.keys(autre.ch).forEach(function (id) {
      var x = out.ch[id], y = autre.ch[id];
      if (!x) { out.ch[id] = y; return; }
      y.vus.forEach(function (v) { if (x.vus.indexOf(v) < 0) x.vus.push(v); });
      x.n = x.n || y.n; x.ok = x.ok || y.ok; x.fanion = x.fanion || y.fanion; x.score = x.score || y.score;
    });
    return out;
  }
  function charger() { try { if (store) d = fusion(d, nettoyer(store.getItem(CLE))); } catch (e) { store = null; } }
  function ecrire(modifier) {
    charger(); modifier(); d.t = Date.now();
    try { if (store) store.setItem(CLE, JSON.stringify(d)); } catch (e) { store = null; }
    if (!store) adresse(lien(location.href)); /* au moins, recharger la page ne perd rien */
  }
  function adresse(url) { try { history.replaceState(null, '', url); } catch (e) { /* refusé : sans conséquence immédiate */ } }

  /* En fichiers locaux, certains navigateurs donnent un stockage différent à chaque page, et le stockage peut être bloqué :
     dans ces deux cas, la progression voyage aussi dans les liens entre les pages (?p=…). */
  function transporte() { return local || !store; }
  function lien(url) {
    var u = new URL(url, location.href);
    if (transporte()) u.searchParams.set('p', JSON.stringify(d));
    return u.href;
  }
  ['click', 'auxclick'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (a && transporte() && a.href.indexOf(racine.href) === 0 && a.pathname !== location.pathname) a.href = lien(a.href);
    }, true);
  });

  charger();
  var recu = new URL(location.href), p = recu.searchParams.get('p');
  if (p) {
    if (transporte()) d = fusion(d, nettoyer(p));
    if (store) {
      ecrire(function () { });
      recu.searchParams.delete('p'); adresse(recu.href);
    }
  }

  /* ------------------------------------------------------------------ états des niveaux
     Niveau en cours : le premier non terminé. Réussir un défi débloque le niveau qui suit, rien de plus.
     « Disponible » ne sert donc qu'après un niveau réussi en révision libre. Le défi final attend tous les autres.
     champ : 'ok' (réel) ou 'fanion' (déjà montré sur la carte). */
  function niveaux(champ) {
    var fini = Site.levels.map(function (l) { return !!(d.ch[l.id] && d.ch[l.id][champ]); }), cur = fini.indexOf(false);
    return Site.levels.map(function (l, i) {
      var c = d.ch[l.id] || {};
      var s = fini[i] ? 'done' : i === cur ? 'current' : i < N - 1 && fini[i - 1] ? 'available' : 'locked';
      if (s === 'locked' && d.libre) s = 'available';
      return Object.assign({}, l, { n: num(i), state: s, score: c.score }, c.n ? { progress: c.vus.length, of: c.n } : null);
    });
  }
  function num(i) { return ('0' + (i + 1)).slice(-2); }

  /* ------------------------------------------------------------------ carte */
  function carte(root) {
    var el = document.createElement('div'); el.className = 'ar-tools';
    el.innerHTML = '<button type="button" class="ar-tool" data-a="libre">Révision libre</button><button type="button" class="ar-tool" data-a="zero">Réinitialiser</button>' +
      (store ? '' : '<p class="ar-notice" role="status">Enregistrement bloqué par le navigateur : la progression sera perdue à la fermeture.</p>');
    var libre = el.firstChild;
    function peindre() { libre.setAttribute('aria-pressed', d.libre); }
    var app = PM.Archipel.mount(root, {
      course: Site.course, levels: niveaux('fanion'), tools: el, ready: actualiser,
      open: function (l) { location.href = lien(new URL(l.page, racine)); }
    });
    /* montre l'état réel, en animant les niveaux terminés depuis la dernière visite de la carte */
    function actualiser() {
      peindre();
      var neufs = Site.levels.filter(function (l) { var c = d.ch[l.id]; return c && c.ok && !c.fanion; });
      if (!neufs.length) { app.set(niveaux('ok')); return; }
      app.set(niveaux('fanion'));
      if (app.advance(niveaux('ok'))) ecrire(function () { neufs.forEach(function (l) { d.ch[l.id].fanion = true; }); });
    }
    libre.addEventListener('click', function () { ecrire(function () { d.libre = !d.libre; }); actualiser(); });
    el.querySelector('[data-a=zero]').addEventListener('click', function () {
      if (!window.confirm('Effacer toute la progression de ce cours ? Cette action est définitive.')) return;
      ecrire(function () { d = Object.assign(vide(), { r: Math.max(Date.now(), d.r + 1), theme: d.theme }); });
      peindre(); app.set(niveaux('ok'), 0);
    });
    window.addEventListener('storage', function (e) { if (e.key === CLE) { charger(); actualiser(); } });
    peindre();
    var liste = document.getElementById('sommaire'); if (liste) liste.hidden = true;
  }

  /* ------------------------------------------------------------------ page de chapitre */
  var valider = function () { throw new Error('Aucun défi sur cette page.'); };
  function chapitre(page) {
    var P = PM.Pages, $ = P.$, $$ = P.$$, el = P.el, icon = P.icon, id = page.getAttribute('data-chapitre');
    var k = Site.levels.map(function (l) { return l.id; }).indexOf(id), main = $(page, 'main');
    var secs = $$(main, '[data-etape]'), defi = secs.filter(function (s) { return etape(s) === 'defi'; })[0];
    if (k < 0) throw new Error('Chapitre « ' + id + ' » absent de site.js.');
    if (!defi) throw new Error('Le chapitre « ' + id + ' » n\u2019a pas de défi : il ne pourrait jamais être terminé.');
    var lectures = secs.filter(function (s) { return s !== defi; }), cours = lectures.filter(function (s) { return etape(s) === 'cours'; });
    var ids = lectures.map(function (s) { return s.id; }), N2 = ids.length + 1, courant = null;
    var carteUrl = new URL('index.html', racine).href;
    function etape(s) { return s.getAttribute('data-etape'); }
    function titre(s) { return P.esc(s.getAttribute('data-titre')); }
    function c() { return d.ch[id] || (d.ch[id] = { vus: [], n: N2, ok: false, fanion: false, score: '' }); }
    function vu(s) { return c().vus.indexOf(s.id) >= 0; }
    function ouvert() { return d.libre || c().ok || lectures.every(vu); }

    var toc = el('nav', 'lx-toc', null, { 'aria-label': 'Sections du chapitre' }); main.insertBefore(toc, main.firstChild);
    var pager = el('nav', 'lx-pager', null, { 'aria-label': 'Sections' });

    function entete() {
      var href = { map: carteUrl }, done = [];
      secs.forEach(function (s) { if (!href[etape(s)]) href[etape(s)] = '#' + s.id; });
      Object.keys(href).forEach(function (e) {
        if (e !== 'map' && secs.every(function (s) { return etape(s) !== e || (s === defi ? c().ok : vu(s)); })) done.push(e);
      });
      var h = P.header(page, {
        course: Site.course.title, chapter: Site.levels[k].title, level: num(k), step: etape(courant), href: href, done: done,
        pct: Math.round((c().vus.length + (c().ok ? 1 : 0)) / N2 * 100), theme: d.theme, locked: ouvert() ? [] : ['defi']
      });
      $(page, '.lx-head').replaceWith(h);
    }
    function sommaire() {
      toc.hidden = etape(courant) !== 'cours';
      toc.innerHTML = '<p class="lx-toc-title">Dans ce chapitre</p><ol>' + cours.map(function (s, i) {
        var st = s === courant ? 'current' : vu(s) ? 'done' : 'todo', min = s.getAttribute('data-min');
        return '<li class="is-' + st + '"><a href="#' + s.id + '"' + (st === 'current' ? ' aria-current="true"' : '') + '><i aria-hidden="true">' + (st === 'done' ? icon('check', 9) : i + 1) +
          '</i><span>' + titre(s) + (st === 'done' ? '<span class="lx-sr"> (lu)</span>' : '') + '</span>' + (min ? '<em>' + min + '\u00a0min</em>' : '') + '</a></li>';
      }).join('') + '</ol><p class="lx-toc-title">Ensuite</p><ol class="lx-toc-next">' + secs.filter(function (s) { return cours.indexOf(s) < 0; }).map(function (s) {
        var ferme = s === defi && !ouvert();
        return '<li' + (ferme ? ' class="is-locked"' : '') + '><a href="#' + s.id + '"><i aria-hidden="true">' + icon(ferme ? 'lock' : s === defi ? 'flag' : etape(s) === 'labo' ? 'flask' : 'code', 10) +
          '</i><span>' + titre(s) + (ferme ? '<span class="lx-sr"> (verrouillé)</span>' : '') + '</span></a></li>';
      }).join('') + '</ol>';
    }
    function suite() {
      var i = secs.indexOf(courant), avant = secs[i - 1], apres = secs[i + 1], l = niveaux('ok')[k + 1];
      pager.innerHTML = (avant ? '<a href="#' + avant.id + '" class="lx-pager-prev">' + icon('back', 11) + '<span><em>Précédent</em>' + titre(avant) + '</span></a>' : '') +
        (apres ? '<a href="#' + apres.id + '" class="lx-pager-next"><span><em>Suivant</em>' + titre(apres) + '</span>' + icon('next', 11) + '</a>' :
          c().ok && l && l.state !== 'locked' ? '<a href="' + new URL(l.page, racine).href + '" class="lx-pager-next"><span><em>Niveau suivant</em>' + P.esc(l.title) + '</span>' + icon('next', 11) + '</a>' : '');
      (etape(courant) === 'cours' ? courant : main).appendChild(pager);
    }
    function rendre() { entete(); sommaire(); suite(); }

    /* affiche la section qui contient l'ancre demandée */
    function montrer(ancre, initial) {
      var cible = ancre && document.getElementById(ancre), s = cible && cible.closest('[data-etape]');
      if (ancre && !s && !initial) return;
      if (!s) { var vus = c().vus; s = (!c().ok && document.getElementById(vus[vus.length - 1])) || secs[0]; cible = s; }
      if (s === defi && !ouvert()) {
        s = lectures.filter(function (x) { return !vu(x); })[0]; cible = s; adresse('#' + s.id);
        P.toast(page, 'Le défi s\u2019ouvre quand toutes les sections sont lues. Voici la prochaine.');
      }
      courant = s;
      ecrire(function () {
        var x = c(); x.n = N2; x.vus = x.vus.filter(function (v) { return ids.indexOf(v) >= 0; });
        if (s !== defi && !vu(s)) x.vus.push(s.id);
      });
      secs.forEach(function (x) { x.hidden = x !== s; });
      main.classList.toggle('lx-course', etape(s) === 'cours');
      rendre();
      if (cible !== s) { cible.scrollIntoView(); return; }
      window.scrollTo(0, 0);
      var t = $(s, 'h1, h2'); if (t && !initial) { t.tabIndex = -1; t.focus({ preventScroll: true }); }
    }

    /* appelée par le défi de la page une fois la réponse vérifiée ; o.score ('9/10') et o.acquis (phrases HTML) facultatifs */
    valider = function (o) {
      o = o || {};
      var avant = niveaux('ok');
      ecrire(function () { var x = c(); x.ok = true; if (o.score) x.score = o.score; });
      var apres = niveaux('ok'), fini = apres.every(function (l) { return l.state === 'done'; });
      var neuf = apres.filter(function (l, i) { return avant[i].state === 'locked' && l.state !== 'locked'; })[0];
      var suivant = neuf || apres.filter(function (l) { return l.state === 'current'; })[0];
      var w = el('section', 'lx-win', null, { 'aria-labelledby': 'win-t', tabindex: '-1' });
      w.innerHTML = '<div class="lx-win-seal" aria-hidden="true"><span class="lx-badge lx-badge--flip">' + num(k) + '</span></div>' +
        '<p class="lx-eyebrow">' + (k === N - 1 ? 'Défi final accompli' : 'Niveau ' + num(k) + ' accompli') + '</p><h2 class="lx-win-t" id="win-t">' + Site.levels[k].title + '</h2>' +
        (o.score ? '<p class="lx-win-sub">Score retenu ' + P.esc(o.score) + '</p>' : '') +
        (o.acquis ? '<div class="lx-recap"><p class="lx-eyebrow">Ce que vous savez faire</p><ul>' + o.acquis.map(function (a) { return '<li>' + icon('check', 10) + '<span>' + a + '</span></li>'; }).join('') + '</ul></div>' : '') +
        '<div class="lx-unlock">' + (fini ? '<p><b>Cours terminé</b> \u00b7 ' + N + ' niveaux sur ' + N + '</p>' :
          '<span class="lx-badge lx-badge--locked" aria-hidden="true">' + suivant.n + '</span><p><b>' + (neuf ? 'Niveau ' + neuf.n + ' débloqué' : 'À suivre : niveau ' + suivant.n) + '</b> \u00b7 ' + suivant.title + '</p>') + '</div>' +
        (store ? '' : '<p class="lx-win-sub">Enregistrement bloqué par le navigateur : la progression sera perdue à la fermeture.</p>') +
        '<div class="lx-win-actions"><a href="' + carteUrl + '" class="lx-btn lx-btn--primary lx-btn--lg">' + icon('map', 12) + 'Retour à la carte</a><a href="#' + secs[0].id + '" class="lx-btn lx-btn--quiet">Revoir le chapitre</a></div>';
      var ancien = $(defi, '.lx-win'); if (ancien) ancien.remove();
      ($(defi, '.lx-chal-brief') || defi).appendChild(w); defi.classList.add('is-won');
      rendre(); w.focus();
      P.wait(500).then(function () { var b = $(w, '.lx-unlock .lx-badge'); if (b) b.classList.add('is-open'); });
    };

    main.classList.add('is-parcours');
    $$(main, 'pre[data-fichier]').forEach(function (x) { x.replaceWith(P.codeBlock(x.textContent, { file: x.getAttribute('data-fichier') })); });
    page.addEventListener('lx-theme', function () { ecrire(function () { d.theme = page.getAttribute('data-theme') === 'archipel' ? 'sombre' : 'clair'; }); });
    window.addEventListener('hashchange', function () { montrer(location.hash.slice(1)); });
    window.addEventListener('storage', function (e) { if (e.key === CLE) { charger(); rendre(); } });
    montrer(location.hash.slice(1), true);
    var statique = $(page, '.lx-toc-statique'); if (statique) statique.remove(); /* F1 : version sans JavaScript, remplacée par le sommaire construit ci-dessus */
  }

  /* retour arrière du navigateur : la page ressort de la mémoire avec un état ancien */
  window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });

  PM.Parcours = { valider: function (o) { valider(o); }, niveaux: function () { return niveaux('ok'); }, cle: CLE };
  var page = document.querySelector('[data-chapitre]'), racineCarte = document.getElementById('carte');
  if (page) chapitre(page); else if (racineCarte) carte(racineCarte);
})();
