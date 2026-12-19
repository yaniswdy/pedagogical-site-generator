/* Espace « code modifiable et simulation » : éditeur, commandes, variables, vue de la notion, explication et console.
   Toute la simulation vient de moteur.js ; ici, on ne fait qu'afficher l'état reçu après chaque étape. */
(function () {
  'use strict';
  var PM = window.Socle, P = PM.Pages, el = P.el, $ = P.$, esc = P.esc, icon = P.icon;
  var GENRES = { syntaxe: 'erreur de syntaxe', 'non-pris-en-charge': 'non pris en charge par la simulation', invalide: 'erreur dans le programme', execution: 'opération invalide', limite: 'limite de la simulation' };
  function riche(t) { return esc(t).replace(/`([^`]+)`/g, '<code>$1</code>'); }
  function brut(t) { return t.replace(/`/g, ''); }
  function valeur(v) { return v === undefined ? '?' : v === null ? 'NULL' : v.vers === undefined ? String(v) : (v.perdu ? '\u2192 (perdu)' : '\u2192 ' + (typeof v.vers === 'number' ? 'n° ' + v.vers : v.vers)); }

  /* o : { code, fichier, notion, reglages }. notion.vue(hote, Pages) renvoie { afficher(etape) } ; etape vaut null au repos. */
  function mount(hote, o) {
    var N = o.notion, w = el('div', 'lx-ws'), moteur = null, minuterie = 0, mode, vitesse = 1, lu = 0;
    w.innerHTML =
      '<div class="lx-sim-banner" role="note">' + icon('info', 12) + '<p><strong>Simulation pédagogique.</strong> Ce code n\u2019est pas compilé : un moteur rejoue, étape par étape, un petit sous-ensemble du C. Un vrai compilateur accepterait plus d\u2019instructions et pourrait signaler d\u2019autres erreurs.</p>' +
      '<details><summary>Ce qui est pris en charge</summary><ul>' + PM.Moteur.capacites(N).map(function (c) { return '<li>' + riche(c) + '</li>'; }).join('') + '</ul></details></div>' +
      '<section class="lx-ws-code" aria-label="Éditeur"><div class="lx-toolbar" role="toolbar" aria-label="Exécution">' +
      '<button type="button" class="lx-btn lx-btn--primary" data-c="run">' + icon('play', 11) + 'Exécuter</button>' +
      '<button type="button" class="lx-btn" data-c="step">' + icon('step', 11) + 'Pas à pas</button>' +
      '<button type="button" class="lx-btn" data-c="pause">' + icon('pause', 11) + 'Pause</button>' +
      '<button type="button" class="lx-btn lx-btn--quiet" data-c="reset">' + icon('reset', 11) + 'Réinitialiser</button>' +
      '<label class="lx-speed"><span>Vitesse</span><input type="range" min="0.5" max="3" step="0.5" value="1" aria-valuetext="1×"><output>1×</output></label>' +
      '<span class="lx-status" role="status"></span></div>' +
      '<div class="lx-file">' + icon('code', 12) + '<span>' + esc(o.fichier || 'main.c') + '</span><em id="ed-help">Échap puis Tab pour quitter l\u2019éditeur</em></div><div class="lx-ed-host"></div></section>' +
      '<section class="lx-ws-viz" aria-label="État du programme"><div class="lx-ws-stack"></div>' +
      '<div class="lx-vars"><p class="lx-eyebrow">Variables</p><table><thead><tr><th scope="col">Nom</th><th scope="col">Type</th><th scope="col">Valeur</th></tr></thead><tbody></tbody></table></div></section>' +
      '<section class="lx-ws-explain" aria-live="polite"><p class="lx-eyebrow">Opération en cours</p><div class="lx-explain"></div></section>' +
      '<section class="lx-ws-console" aria-label="Console"><p class="lx-eyebrow">Console <span>sortie simulée</span></p><pre class="lx-console" tabindex="0"></pre></section>';
    hote.appendChild(w);
    var ed = P.Editor($(w, '.lx-ed-host'), o.code), vue = N.vue ? N.vue($(w, '.lx-ws-stack'), P) : null;
    var cons = $(w, '.lx-console'), expl = $(w, '.lx-explain'), statut = $(w, '.lx-status'), corps = $(w, '.lx-vars tbody');
    function btn(n) { return $(w, '[data-c=' + n + ']'); }
    function passer(m) {
      mode = m; statut.className = 'lx-status is-' + m;
      statut.textContent = { idle: 'Prêt', running: 'Exécution…', paused: 'En pause', done: 'Terminé', error: 'Arrêt sur erreur' }[m];
      btn('pause').disabled = m !== 'running';
      btn('run').disabled = btn('step').disabled = m === 'running' || m === 'done' || m === 'error';
    }
    function ecrire(t, cls) { var s = el('span', cls || ''); s.textContent = t; cons.appendChild(s); cons.scrollTop = cons.scrollHeight; return s; }
    /* la sortie du programme reste dans un même bloc tant qu'aucun message ne s'y intercale : un printf sans \n se prolonge */
    function sortie(t) {
      if (t.length === lu) return;
      var d = cons.lastElementChild, s = d && d.classList.contains('is-out') ? d : ecrire('', 'is-out');
      s.textContent += t.slice(lu); lu = t.length; cons.scrollTop = cons.scrollHeight;
    }
    function variables(e) {
      var l = [];
      if (e) e.appels.forEach(function (f, i) {
        if (e.appels.length > 1) l.push('<tr class="lx-cadre"><th scope="rowgroup" colspan="3"><code>' + esc(i ? f.titre : 'main') + '</code></th></tr>');
        f.variables.forEach(function (v) {
          (v.champs ? Object.keys(v.champs).filter(function (c) { return !Array.isArray(v.champs[c]); }).map(function (c) { return [v.nom + '.' + c, N.types[v.type][c], v.champs[c]]; }) : [[v.nom, v.type, v.valeur]]).forEach(function (r) {
            l.push('<tr' + (e.changements.indexOf(i + '/' + r[0]) >= 0 ? ' class="is-changed"' : '') + '><th scope="row"><code>' + esc(r[0]) + '</code></th><td>' + esc(r[1].replace(/\s*\*/, ' *')) + '</td><td><code>' + esc(valeur(r[2])) + '</code></td></tr>');
          });
        });
      });
      corps.innerHTML = l.join('') || '<tr><td colspan="3">Aucune variable pour l\u2019instant.</td></tr>';
    }
    function erreur(er) {
      ecrire((er.ligne ? 'ligne ' + er.ligne + ' : ' : '') + GENRES[er.genre], 'is-error');
      expl.innerHTML = '<p class="lx-explain-err">' + icon('warn', 11) + ' ' + (er.ligne ? 'Ligne ' + er.ligne + '. ' : '') + riche(er.message) + '</p>';
      ed.setActive(-1); ed.setError(er.ligne ? er.ligne - 1 : -1); passer('error');
    }
    function reinitialiser() {
      clearTimeout(minuterie); moteur = null; lu = 0; cons.textContent = ''; ed.setActive(-1); ed.setError(-1); variables(null); if (vue) vue.afficher(null);
      expl.innerHTML = '<p class="lx-muted">Lancez <b>Exécuter</b> ou avancez <b>Pas à pas</b> : chaque instruction est surlignée dans l\u2019éditeur et expliquée ici.</p>';
      passer('idle');
    }
    function preparer() {
      if (moteur) return true;
      moteur = PM.Moteur.creer(ed.value(), N, o.reglages);
      ecrire('simulation de ' + (o.fichier || 'main.c') + ' (non compilé)', 'is-info');
      if (moteur.erreur) { erreur(moteur.erreur); return false; }
      return true;
    }
    function pas() {
      var e = moteur.pas(); if (!e) return false;
      sortie(e.sortie); variables(e); if (vue) vue.afficher(e);
      if (e.erreur) { erreur(e.erreur); return false; }
      ed.setActive(e.ligne - 1);
      expl.innerHTML = '<p class="lx-explain-line"><span>ligne ' + e.ligne + '</span><code>' + esc(ed.value().split('\n')[e.ligne - 1].trim()) + '</code></p><p>' + riche(e.explication) + '</p>';
      if (!e.fini) return true;
      if (e.fuites) ecrire(e.fuites + (e.fuites > 1 ? ' zones allouées ne sont pas libérées' : ' zone allouée n\u2019est pas libérée') + ' (free)', 'is-warn');
      ecrire(brut(e.explication), 'is-info'); passer('done'); return false;
    }
    function boucle() { if (mode === 'running' && pas()) minuterie = setTimeout(boucle, 1000 / vitesse); }
    btn('run').addEventListener('click', function () { if (preparer()) { passer('running'); boucle(); } });
    btn('step').addEventListener('click', function () { if (preparer()) { passer('paused'); pas(); } });
    btn('pause').addEventListener('click', function () { clearTimeout(minuterie); passer('paused'); });
    btn('reset').addEventListener('click', reinitialiser);
    var curseur = $(w, '.lx-speed input');
    curseur.addEventListener('input', function () { vitesse = +curseur.value; $(w, '.lx-speed output').textContent = vitesse + '×'; curseur.setAttribute('aria-valuetext', vitesse + '×'); });
    ed.onChange(function () { if (mode !== 'idle') reinitialiser(); }); /* le code a changé : l'état affiché ne lui correspond plus */
    reinitialiser();
    return { el: w, editeur: ed, reinitialiser: reinitialiser };
  }
  PM.Simulateur = { mount: mount };
})();
