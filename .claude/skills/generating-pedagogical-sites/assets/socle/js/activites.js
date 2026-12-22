/* Laboratoires et défis. Tout ce qu'ils montrent ou corrigent vient d'un programme C rejoué par moteur.js :
   un bouton du laboratoire ajoute une instruction au programme, un défi juge l'état obtenu. Il n'y a donc qu'une seule vérité.
   À charger après vues.js et simulateur.js, et à monter avant parcours.js. */
(function () {
  'use strict';
  var PM = window.Socle, P = PM.Pages, V = PM.Vues, el = P.el, $ = P.$, $$ = P.$$, esc = P.esc, icon = P.icon, riche = V.riche;
  var FIN = '    return 0;\n}\n';

  /* rejoue tout le programme ; etapes contient chaque état, le dernier étant la fin ou l'erreur */
  function jouer(source, N, reglages) {
    var m = PM.Moteur.creer(source, N, reglages), l = [], e;
    if (m.erreur) return { etapes: l, erreur: m.erreur };
    while ((e = m.pas())) l.push(e);
    return { etapes: l, fin: e = l[l.length - 1], erreur: e.erreur };
  }
  function modele(source, N, reglages) {
    var r = jouer(source, N, reglages);
    if (r.erreur) throw new Error('Programme de départ incorrect, ligne ' + r.erreur.ligne + ' : ' + r.erreur.message);
    return r;
  }
  /* o.avant + instructions + o.apres. L'état montré est celui d'avant o.apres : la fin du programme (libération de la mémoire…)
     s'exécute et peut échouer, mais ne vide pas la vue (EXP-010, EXP-012). Si avant ne se suffit pas sans apres, tout est montré. */
  function rejouer(o, l) {
    var tout = jouer(o.avant + retrait(l) + (o.apres || FIN), o.notion, o.reglages), vu = o.apres ? jouer(o.avant + retrait(l) + FIN, o.notion, o.reglages) : tout;
    if (!vu.etapes.length || vu.erreur) return tout;
    vu.erreur = tout.erreur; return vu;
  }
  function retrait(l) { return l.map(function (c) { return c.replace(/^/gm, '    ') + '\n'; }).join(''); }
  function calme(e) { return Object.assign({}, e, { changements: [], signal: '' }); } /* un état montré sans animation de changement */
  function groupe(vues) { vues = vues.filter(Boolean); return { afficher: function (e) { vues.forEach(function (v) { v.afficher(e); }); }, reussir: function () { vues.forEach(function (v) { if (v.reussir) v.reussir(); }); } }; }
  /* champs numériques partagés par plusieurs boutons : {v} dans le code est remplacé par la valeur du champ v */
  function remplir(code, champs, lire) {
    var faux = null, t = code.replace(/\{(\w+)\}/g, function (tout, nom) {
      var c = champs.filter(function (x) { return x.nom === nom; })[0]; if (!c) throw new Error('Champ inconnu : ' + tout);
      var brut = lire(nom).trim(), min = c.min === undefined ? -9999 : c.min, max = c.max === undefined ? 9999 : c.max;
      if (!/^-?\d{1,9}$/.test(brut) || +brut < min || +brut > max) faux = faux || { nom: nom, message: 'Saisissez un entier entre ' + min + ' et ' + max + '.' };
      return String(+brut);
    });
    return { code: t, faux: faux };
  }

  /* ================================================================== laboratoire
     o : { notion, titre, intro, avant (programme jusqu'aux instructions), apres, champs: [{ nom, titre, valeur, min, max }],
           operations: [{ titre, code, icone, pas }], etat: function (etape) → [[nom, html]], variables, simulateur }
     pas : l'étudiant avance lui-même dans les étapes de l'opération. Le contenu fixe de hote est remplacé. */
  function labo(hote, o) {
    var N = o.notion, prog = [], bon, attente = null, minuterie = 0, id = 'labo-' + (hote.id || 't'), champs = o.champs || [];
    function source(l) { return o.avant + retrait(l) + (o.apres || FIN); }
    modele(source([]), N, o.reglages);
    var depart = rejouer(o, []), g = el('div', 'lx-lab');
    g.innerHTML = '<section class="lx-panel lx-lab-ctrl" aria-labelledby="' + id + '"><p class="lx-eyebrow">Laboratoire</p><h1 class="lx-h1 lx-h1--s" id="' + id + '">' + o.titre + '</h1>' +
      (o.intro ? '<p class="lx-small">' + o.intro + '</p>' : '') +
      champs.map(function (c) { return '<label class="lx-field"><span>' + c.titre + ' <em>(entier)</em></span><input type="number" inputmode="numeric" step="1" data-v="' + c.nom + '" value="' + c.valeur + '"></label>'; }).join('') +
      '<div class="lx-ops">' + o.operations.map(function (op, i) { return '<button type="button" class="lx-btn' + (i ? '' : ' lx-btn--primary') + '" data-op="' + i + '">' + icon(op.icone || 'play', 12) + '<span>' + op.titre + op.code.split('\n').map(function (c) { return '<code>' + esc(c.replace(/[{}]/g, '')) + '</code>'; }).join('') + '</span></button>'; }).join('') +
      '<button type="button" class="lx-btn lx-btn--quiet" data-op="zero">' + icon('reset', 12) + '<span>Réinitialiser</span></button></div>' + (o.etat ? '<dl class="lx-state"></dl>' : '') + '</section>' +
      '<section class="lx-lab-viz is-monte" aria-label="Visualisation"><div class="lx-viz-host"></div><div class="lx-feedback" role="status" aria-live="polite"></div>' +
      '<div class="lx-lab-pas" hidden><button type="button" class="lx-btn lx-btn--primary" data-p="suite">' + icon('step', 11) + 'Étape suivante</button><button type="button" class="lx-btn" data-p="fin">Aller à la fin</button></div></section>' +
      '<section class="lx-panel lx-lab-log"><p class="lx-eyebrow">Programme exécuté</p><ol class="lx-log" reversed></ol><p class="lx-small lx-log-empty">Chaque bouton ajoute une instruction C, rejouée par la simulation pédagogique (non compilée).</p>' +
      (o.simulateur ? '<button type="button" class="lx-btn" data-p="editeur">' + icon('code', 12) + 'Modifier ce programme</button>' : '') + '</section>';
    hote.textContent = ''; hote.appendChild(g);
    var vue = groupe([N.vue && V.notion($(g, '.lx-viz-host'), N, function () { return source(prog); }), o.variables && V.tableau($(g, '.lx-viz-host'), N)]), fb = $(g, '.lx-feedback'), log = $(g, '.lx-log'), barre = $(g, '.lx-lab-pas');
    function entree(nom) { return $(g, '[data-v="' + nom + '"]'); }
    function retour(genre, titre, html) { fb.className = 'lx-feedback is-' + genre; fb.innerHTML = '<p class="lx-feedback-t">' + icon(genre === 'error' ? 'warn' : genre === 'ok' ? 'check' : 'info', 12) + titre + '</p><p>' + html + '</p>'; }
    function montrer(e) { vue.afficher(e); if (!o.etat) return; var l = o.etat(e), d = $(g, '.lx-state'); d.style.gridTemplateColumns = 'repeat(' + l.length + ', 1fr)'; d.innerHTML = l.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join(''); }
    function noter(code, texte, genre) {
      $(g, '.lx-log-empty').hidden = true;
      log.insertBefore(el('li', 'is-' + genre, '<code>' + code.split('\n').map(esc).join('<br>') + '</code><span>' + esc(texte) + '</span>'), log.firstChild);
      while (log.children.length > 9) log.lastChild.remove();
    }
    /* « p.sommet = 4, affiche 30 » : lu dans l'état simulé, jamais écrit par la notion */
    function effet(etapes) {
      var fin = etapes[etapes.length - 1], vus = {}, l = [];
      etapes.forEach(function (e) { e.changements.forEach(function (c) { if (/^(0\/|#)/.test(c)) vus[c] = true; }); });
      Object.keys(vus).forEach(function (c) {
        var m = /^(?:0\/(\w+)|#(\d+))(?:\.(\w+))?(?:\[(\d+)\])?$/.exec(c), x = m[2] ? fin.tas.filter(function (t) { return t.id === +m[2]; })[0] : fin.appels[0].variables.filter(function (v) { return v.nom === m[1]; }).pop();
        if (m[2] && !m[3]) { l.push('n° ' + m[2] + (x.libere ? ' libéré' : ' créé')); return; }
        if (!x || x.libere) return;
        var v = m[3] ? x.champs[m[3]] : x.valeur; if (m[4]) v = v[+m[4]];
        l.push((m[2] ? 'n° ' + m[2] + '.' + m[3] : c.slice(2)) + ' = ' + V.valeur(v).replace('\u2192 ', ''));
      });
      var dit = fin.sortie.slice(bon.fin.sortie.length).trim();
      return l.concat(dit ? 'affiche ' + dit : []).join(', ') || 'aucun changement';
    }
    function occupe(oui, main) { $$(g, '.lx-ops [data-op]').forEach(function (b) { if (b.getAttribute('data-op') !== 'zero') b.disabled = oui; }); barre.hidden = !main; if ($(g, '[data-p=editeur]')) $(g, '[data-p=editeur]').disabled = oui; }
    function lancer(op) {
      var r = remplir(op.code, champs, function (n) { return entree(n).value; });
      if (r.faux) { retour('error', 'Valeur invalide', r.faux.message); entree(r.faux.nom).focus(); return; }
      var essai = rejouer(o, prog.concat(r.code)), neuf = essai.etapes.slice(bon.etapes.length - 1);
      if (essai.fin && !essai.fin.erreur) neuf.pop(); /* la fin de main n'est pas une étape de l'opération */
      attente = { op: op, code: r.code, essai: essai, neuf: neuf, i: 0 };
      clearTimeout(minuterie); montrer(calme(bon.fin)); occupe(true, op.pas && neuf.length > 1);
      if (op.pas && neuf.length > 1) $(barre, 'button').focus();
      avancer();
    }
    function avancer() {
      var t = attente, e = t.neuf[t.i++];
      if (e && !e.erreur) { montrer(e); retour(e.signal === 'refus' ? 'error' : 'ok', t.op.titre + (t.neuf.length > 1 ? ' \u00b7 étape ' + t.i + ' sur ' + t.neuf.length : ''), riche(e.explication)); }
      if (t.i >= t.neuf.length) return finir();
      if (!t.op.pas) minuterie = setTimeout(avancer, 850);
    }
    function finir() {
      var t = attente, er = t.essai.erreur; attente = null; occupe(false);
      if (er) {
        if (t.essai.fin) montrer(t.essai.fin);
        retour('error', 'Instruction refusée', riche(er.message) + (er.genre === 'limite' && prog.length > 50 ? ' Réinitialisez pour repartir d\u2019un programme court.' : '') + ' Elle n\u2019est pas gardée dans le programme.');
        noter(t.code, 'refusé, programme inchangé', 'error');
        minuterie = setTimeout(function () { montrer(calme(bon.fin)); }, 900);
      } else {
        noter(t.code, effet(t.neuf), t.neuf.some(function (e) { return e.signal === 'refus'; }) ? 'error' : 'ok');
        prog.push(t.code); bon = t.essai;
      }
    }
    function zero(muet) {
      clearTimeout(minuterie); attente = null; prog = []; bon = depart; occupe(false); log.textContent = ''; $(g, '.lx-log-empty').hidden = false; montrer(calme(bon.fin));
      retour('info', muet ? 'Prêt' : 'Réinitialisé', o.pret || 'Choisissez une opération : son effet s\u2019affiche ici.');
    }
    $$(g, '[data-op]').forEach(function (b) { var i = b.getAttribute('data-op'); b.addEventListener('click', function () { if (i === 'zero') zero(); else lancer(o.operations[+i]); }); });
    champs.forEach(function (c) { entree(c.nom).addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || attente) return; e.preventDefault();
      lancer(o.operations.filter(function (op) { return op.code.indexOf('{' + c.nom + '}') >= 0; })[0]);
    }); });
    $(barre, '[data-p=suite]').addEventListener('click', avancer);
    $(barre, '[data-p=fin]').addEventListener('click', function () { attente.i = attente.neuf.length - 1; avancer(); });
    if (o.simulateur) $(g, '[data-p=editeur]').addEventListener('click', function () { if (o.simulateur.charger(source(prog))) location.hash = o.simulateur.el.closest('[id]').id; });
    zero(true);
    return { el: g, source: function () { return source(prog); }, etat: function () { return bon.fin; } };
  }

  /* ================================================================== défi ou exercice
     L'énoncé (.lx-goal), les indices (details.lx-indice) et la correction (details.lx-correction) sont dans la page, lisibles sans JavaScript.
     o, selon l'activité :
       question : { reponse, retours: { '<réponse fausse>': html }, programme }           champs de formulaire nommés r
       appels   : { appels: [{ code }], champs, max, avant, apres, verifier(etape, appels) → [html] }
       code     : { cas: [{ nom, suite, sortie, verifier(etape) → [html], aide }] }          code de départ dans pre[data-depart]
     et pour tous : { notion, reglages, variables, cible: ['code'], explication, acquis: [html], reussi }.
     Dans une section data-etape="defi", la réussite valide le niveau. */
  /* Exigences de méthode d'un défi « code à écrire » (o.fonction, o.exigences), contrôlées sur la forme du programme (Moteur.forme).
     Elles disent comment la fonction est écrite, pas qu'elle est juste : les cas restent le seul contrôle du résultat. */
  var EXIGENCES = {
    recursive: 'la fonction `{f}` s\u2019appelle elle-même',
    terminale: 'chaque appel récursif de `{f}` est terminal (rien n\u2019est fait après son retour)',
    'sans-boucle': 'ni `while` ni `for`',
    'sans-allocation': 'aucun `malloc`',
    appelle: '`{f}` utilise `{x}`',
    'n-appelle-pas': '`{x}` n\u2019est pas utilisée'
  };
  function exigence(t, f) { var m = /^([a-z-]+)(?::(\w+))?$/.exec(t) || [], d = EXIGENCES[m[1]]; if (!d || (/\{x\}/.test(d) !== !!m[2])) throw new Error('Exigence de défi inconnue : ' + t); return { nom: m[1], x: m[2], texte: d.replace(/\{f\}/g, f).replace(/\{x\}/g, m[2]) }; }
  function exigences(o, programme, limite) {
    if (!o.exigences || !o.exigences.length) return [];
    var f = o.fonction, r = PM.Moteur.forme(programme, o.notion, f, limite), l = [];
    if (!r) return []; /* programme refusé par le moteur : les cas l'ont déjà signalé */
    function ou(x) { return 'Ligne ' + x.ligne + (x.fonction !== f ? ' (dans `' + x.fonction + '`)' : '') + ' : '; }
    o.exigences.forEach(function (t) {
      var e = exigence(t, f);
      if ((e.nom === 'recursive' || e.nom === 'terminale') && !r.appels.length) l.push('`' + f + '` ne s\u2019appelle pas elle-même : ce défi demande une solution récursive.');
      else if (e.nom === 'terminale') r.appels.filter(function (a) { return !a.terminal; }).forEach(function (a) { l.push('Ligne ' + a.ligne + ' : l\u2019appel à `' + f + '` n\u2019est pas terminal, car il reste un calcul ou une instruction après son retour. Le défi demande un appel terminal : `return ' + f + '(…);`.'); });
      else if (e.nom === 'sans-boucle') r.boucles.forEach(function (b) { l.push(ou(b) + 'boucle interdite dans ce défi.'); });
      else if (e.nom === 'sans-allocation') r.allocations.forEach(function (b) { l.push(ou(b) + '`malloc` interdit dans ce défi.'); });
      else if (e.nom === 'appelle' && r.appelees.indexOf(e.x) < 0) l.push('`' + f + '` doit utiliser `' + e.x + '`.');
      else if (e.nom === 'n-appelle-pas' && r.appelees.indexOf(e.x) >= 0) l.push('`' + e.x + '` ne doit pas être utilisée dans ce défi.');
    });
    return l;
  }
  /* juge un code de défi sans rien afficher : { r (dernière exécution), cas, raisons (HTML) } */
  function examiner(o, code) {
    var r, cas, raisons = [];
    code = code.replace(/\s*$/, '\n');
    o.cas.every(function (k) {
      var t = jouer(code + (k.suite || ''), o.notion, o.reglages); if (!r || t.erreur) { r = t; cas = k; }
      if (t.erreur) return false;
      if (k.sortie !== undefined && t.fin.sortie.trim() !== String(k.sortie).trim()) raisons.push('Essai <code>' + esc(k.nom) + '</code> : attendu <code>' + esc(String(k.sortie).trim()) + '</code>, obtenu <code>' + esc(t.fin.sortie.trim() || 'rien') + '</code>.');
      if (k.verifier) raisons = raisons.concat(k.verifier(t.fin));
      if (raisons.length) { if (k.aide) raisons.push(k.aide); r = t; cas = k; }
      return !raisons.length;
    });
    if (!r.erreur && !raisons.length) raisons = exigences(o, code + (o.cas[0].suite || ''), code.split('\n').length - 1).map(riche);
    return { r: r, cas: cas, raisons: raisons };
  }

  function defi(hote, o) {
    var N = o.notion, brief = $(hote, '.lx-chal-brief') || hote, but = $(brief, '.lx-goal'), indices = $$(brief, '.lx-indice'), corr = $(brief, '.lx-correction'), pre = $(brief, 'pre[data-depart]');
    if (o.exigences) { if (!o.cas || !o.fonction) throw new Error('Exigences de défi : il faut un défi « code à écrire » (cas) et le nom de la fonction (fonction).'); o.exigences.forEach(function (t) { exigence(t, o.fonction); }); }
    var genre = o.appels ? 'appels' : o.cas ? 'code' : 'question', prog = [], faux = 0, vus = 0, corrige = false, gagne = false, minuterie = 0, occupe = false, champs = o.champs || [];
    var b = el('div', 'lx-builder'), verdictEl = el('div', 'lx-verdict', null, { role: 'status' }), ed = null, liste = null, vue = null, final = !!hote.closest('[data-etape="defi"]');
    function source(l) { return o.avant + retrait(l) + (o.apres || FIN); }
    var depart = genre === 'appels' ? modele(source([]), N, o.reglages) : null, programme = o.programme ? modele(o.programme, N, o.reglages) : null;

    b.innerHTML = (genre === 'appels' ? '<p class="lx-eyebrow">Votre programme</p><ol class="lx-prog" aria-label="Appels du programme"></ol><div class="lx-add">' + o.appels.map(function (a, i) {
      var m = /\{(\w+)\}/.exec(a.code), c = m && champs.filter(function (x) { return x.nom === m[1]; })[0], t = m ? a.code.split(m[0]) : [a.code];
      return '<span class="lx-add-push"><button type="button" class="lx-btn" data-n="' + i + '">' + icon('plus', 9) + '<code>' + esc(t[0]) + '</code></button>' + (c ? '<input type="number" step="1" data-v="' + c.nom + '" value="' + c.valeur + '" aria-label="' + c.titre + '"><code>' + esc(t[1]) + '</code>' : '') + '</span>';
    }).join('') + '</div>' : genre === 'code' ? '<p class="lx-eyebrow">Votre code</p><div class="lx-ed-host"></div><details class="lx-small"><summary>Vérifié par une simulation pédagogique, pas par un compilateur C : ce qui est pris en charge</summary><ul>' + PM.Moteur.capacites(N).map(function (c) { return '<li>' + riche(c) + '</li>'; }).join('') + (o.exigences ? '<li>Méthode exigée, contrôlée sur le texte de votre code (ce contrôle ne prouve pas que le code est juste) : ' + o.exigences.map(function (t) { return riche(exigence(t, o.fonction).texte); }).join(' ; ') + '.</li>' : '') + '</ul></details>' : '') +
      '<div class="lx-chal-actions"><button type="button" class="lx-btn lx-btn--primary" data-a="check">' + icon('check', 11) + 'Valider</button>' + (genre === 'question' ? '' : '<button type="button" class="lx-btn lx-btn--quiet" data-a="clear">' + icon('reset', 11) + (genre === 'code' ? 'Code de départ' : 'Effacer') + '</button>') +
      (corr ? '<button type="button" class="lx-btn lx-btn--quiet" data-a="corr" hidden>' + icon('eye', 11) + 'Voir la correction</button>' : '') +
      (indices.length ? '<button type="button" class="lx-btn lx-btn--quiet lx-hint-btn" data-a="hint">' + icon('hint', 12) + 'Indice <span></span></button>' : '') + '</div><div class="lx-hints" aria-live="polite"></div>';
    but.after(b); b.after(verdictEl); if (corr) verdictEl.after(corr);
    function bouton(n) { return $(b, '[data-a=' + n + ']'); }
    indices.forEach(function (d) { d.hidden = true; }); if (corr) corr.hidden = true;
    if (genre === 'code') { ed = P.Editor($(b, '.lx-ed-host'), pre.textContent); pre.remove(); ed.onChange(function () { arreter(); dire('', '', ''); }); }
    if (genre === 'appels') liste = $(b, '.lx-prog');
    if (genre === 'question' && !$(brief, '[name=r]')) /* sans champ, la question serait impossible (EXP-011, EXP-013) */
      b.insertBefore(el('label', 'lx-field', '<span>Votre réponse</span><input type="text" name="r" autocomplete="off">'), b.firstChild);
    if (N && (N.vue || o.variables) && (genre !== 'question' || programme)) { /* une question sans programme n'a rien à dessiner */
      var viz = el('section', 'lx-chal-viz', '<p class="lx-eyebrow lx-viz-label"></p><div class="lx-viz-host"></div><p class="lx-small lx-etape"></p>' + (o.cible ? '<p class="lx-small lx-target"><span>Cible</span>' + o.cible.map(function (c) { return '<code>' + esc(c) + '</code>'; }).join('') + '</p>' : ''), { 'aria-label': 'Simulation' });
      (brief === hote ? but : brief).after(viz);
      vue = groupe([N.vue && V.notion($(viz, '.lx-viz-host'), N, function () { return genre === 'appels' ? source(prog) : genre === 'question' ? o.programme : ed.value() + o.cas.map(function (k) { return k.suite || ''; }).join(''); }), o.variables && V.tableau($(viz, '.lx-viz-host'), N)]);
    }
    function legende(t, e) { if (!vue) return; $(hote, '.lx-viz-label').textContent = t; $(hote, '.lx-etape').innerHTML = e ? riche(e.explication) : ''; }
    function repos() { if (vue) { vue.afficher(depart ? calme(depart.fin) : null); legende(depart ? 'État de départ' : 'Simulation'); } if (ed) { ed.setActive(-1); ed.setError(-1); } }
    function dire(g, titre, html) { verdictEl.className = 'lx-verdict' + (g ? ' is-' + g : ''); verdictEl.innerHTML = titre ? '<p class="lx-verdict-t">' + icon(g === 'ok' ? 'check' : 'warn', 12) + titre + '</p>' + html : ''; }
    function peindre() {
      bouton('check').disabled = occupe;
      if (corr) bouton('corr').hidden = !corr.hidden || !(gagne || faux >= 3 || (indices.length && vus === indices.length));
      if (indices.length) { $(bouton('hint'), 'span').textContent = '(' + vus + '/' + indices.length + ')'; bouton('hint').disabled = vus === indices.length; }
      if (!liste) return;
      liste.innerHTML = prog.map(function (c, i) { return '<li><span class="lx-ln">' + (i + 1) + '</span><code>' + esc(c) + '</code><button type="button" class="lx-x" data-i="' + i + '" aria-label="Retirer l\u2019appel ' + (i + 1) + '"' + (occupe ? ' disabled' : '') + '>' + icon('trash', 10) + '</button></li>'; }).join('') || '<li class="lx-prog-empty">Ajoutez des appels avec les boutons ci-dessous.</li>';
      $$(liste, '.lx-x').forEach(function (x) { x.addEventListener('click', function () { prog.splice(+x.getAttribute('data-i'), 1); modifie(); }); });
      $$(b, '[data-n]').forEach(function (x) { x.disabled = occupe || prog.length >= (o.max || 20); });
    }
    function arreter() { clearTimeout(minuterie); if (occupe) { occupe = false; repos(); } peindre(); }
    function modifie() { arreter(); dire('', '', ''); repos(); peindre(); }
    function ligneDe(e) { return liste ? e.ligne - o.avant.split('\n').length : -1; }
    /* montre l'exécution (5 s au plus, une étape toutes les 0,65 s au mieux), puis appelle fin */
    function animer(etapes, fin) {
      var i = 0, delai = Math.min(650, 5000 / etapes.length), max = ed ? ed.value().split('\n').length : 0;
      occupe = true; peindre(); if (!vue) etapes = [];
      (function suite() {
        if (i >= etapes.length) { occupe = false; peindre(); if (i) legende('Résultat', etapes[i - 1]); fin(); return; }
        var e = etapes[i++]; vue.afficher(e); legende('Exécution \u00b7 étape ' + i + ' sur ' + etapes.length, e);
        if (ed) ed.setActive(e.ligne <= max ? e.ligne - 1 : -1);
        if (liste) $$(liste, 'li').forEach(function (li, j) { li.classList.toggle('is-active', j === ligneDe(e)); });
        minuterie = setTimeout(suite, delai);
      })();
    }
    function erreur(er, nom) {
      var max = ed ? ed.value().split('\n').length : 0, k = liste ? ligneDe(er) : -1;
      if (ed) { ed.setActive(-1); if (er.ligne <= max) ed.setError(er.ligne - 1); }
      if (k >= 0 && liste.children[k]) liste.children[k].classList.add('is-error');
      return ['<li>' + (nom ? 'Essai <code>' + esc(nom) + '</code>. ' : '') + (k >= 0 ? 'Appel ' + (k + 1) + '. ' : er.ligne > max ? ed ? 'Programme de vérification. ' : '' : er.ligne ? 'Ligne ' + er.ligne + '. ' : '') + riche(er.message) + '</li>'];
    }
    function liste2(l) { return l.map(function (x) { return '<li>' + x + '</li>'; }); }
    function juger(raisons, titre) {
      if (raisons.length) {
        faux++; peindre();
        dire('error', titre || 'Pas encore', '<ul>' + raisons.join('') + '</ul><p class="lx-small">Modifiez votre réponse et validez à nouveau.' + (vus < indices.length ? ' Un indice est disponible.' : '') + (corr && corr.hidden && !bouton('corr').hidden ? ' La correction est disponible.' : '') + '</p>');
        return;
      }
      var score = Math.max(1, 10 - vus - (corrige ? 4 : 0)) + '/10';
      gagne = true; if (corr) corr.hidden = false; peindre(); if (vue) vue.reussir(); if (ed) ed.setActive(-1);
      dire('ok', final ? 'Défi réussi' : 'Bonne réponse', '<p>' + (o.explication || '') + '</p>' + (genre === 'code' ? '<p class="lx-small">Vérifié sur ' + o.cas.length + ' essai' + (o.cas.length > 1 ? 's' : '') + ' : cela ne prouve pas que le code est juste dans tous les cas.</p>' : ''));
      if (o.reussi) o.reussi(score);
      if (final && PM.Parcours) minuterie = setTimeout(function () { PM.Parcours.valider({ score: score, acquis: o.acquis }); }, 900);
    }
    function valider() {
      if (occupe) return;
      clearTimeout(minuterie); dire('', '', ''); repos(); /* aucun reste de l'essai précédent, même si celui-ci ne démarre pas */
      if (genre === 'question') {
        var c = $$(brief, '[name=r]'), x = c.filter(function (i) { return i.type !== 'radio' || i.checked; })[0], rep = x ? x.value.trim() : '';
        if (!rep) { dire('error', 'Réponse manquante', '<p>Donnez une réponse avant de valider.</p>'); return; }
        var juste = rep === String(o.reponse), pourquoi = juste ? [] : liste2([(o.retours && Object.prototype.hasOwnProperty.call(o.retours, rep) && o.retours[rep]) || 'Ce n\u2019est pas la bonne réponse.']);
        if (programme && juste) animer(programme.etapes, function () { juger(pourquoi); }); else juger(pourquoi);
        return;
      }
      var r, cas;
      if (genre === 'appels') {
        if (!prog.length) { dire('error', 'Programme vide', '<p>Ajoutez au moins un appel avant de valider.</p>'); return; }
        r = jouer(source(prog), N, o.reglages);
        animer(r.etapes.slice(depart.etapes.length - 1), function () { if (r.erreur) juger(erreur(r.erreur), 'Un appel échoue'); else juger(liste2(o.verifier(r.fin, prog.slice()))); });
        return;
      }
      var x = examiner(o, ed.value()), raisons = x.raisons; r = x.r; cas = x.cas;
      animer(r.etapes, function () { if (r.erreur) juger(erreur(r.erreur, cas.nom), { 'non-pris-en-charge': 'Non pris en charge par la simulation', syntaxe: 'Erreur de syntaxe', invalide: 'Erreur dans le programme' }[r.erreur.genre] || 'L\u2019exécution s\u2019arrête'); else juger(liste2(raisons)); });
    }
    bouton('check').addEventListener('click', valider);
    if (bouton('clear')) bouton('clear').addEventListener('click', function () { if (ed) { ed.set(pre.textContent); } prog = []; modifie(); });
    if (indices.length) bouton('hint').addEventListener('click', function () {
      var d = indices[vus++], s = $(d, 'summary'); if (s) s.remove();
      $(b, '.lx-hints').appendChild(el('div', 'lx-hint', '<b>Indice ' + vus + '</b> ' + d.innerHTML)); peindre();
    });
    if (corr) bouton('corr').addEventListener('click', function () { if (!gagne) corrige = true; corr.hidden = false; corr.open = true; $(corr, 'summary').focus(); peindre(); });
    $$(b, '[data-n]').forEach(function (x) { x.addEventListener('click', function () {
      var r = remplir(o.appels[+x.getAttribute('data-n')].code, champs, function (n) { return $(x.parentNode, '[data-v="' + n + '"]').value; });
      if (r.faux) { dire('error', 'Valeur invalide', '<p>' + r.faux.message + '</p>'); return; }
      prog.push(r.code); modifie();
    }); });
    repos(); peindre();
    return { el: hote, editeur: ed, valider: valider };
  }
  PM.Labo = { mount: labo }; PM.Defi = { mount: defi, examiner: examiner };
})();
