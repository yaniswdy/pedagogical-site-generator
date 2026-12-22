/* Vues animées de l'état d'un programme. Chacune reçoit les étapes de moteur.js et ne connaît aucune notion :
   la notion lui dit quel type et quels champs montrer. Toutes renvoient { afficher(etape) } ; etape vaut null au repos. */
(function () {
  'use strict';
  var PM = window.Socle, P = PM.Pages, el = P.el, $ = P.$, $$ = P.$$, esc = P.esc, SVG = 'http://www.w3.org/2000/svg', marques = 0;
  function riche(t) { return esc(t).replace(/`([^`]+)`/g, '<code>$1</code>'); }
  function valeur(v) { return v === undefined ? '?' : v === null ? 'NULL' : v.vers === undefined ? String(v) : '\u2192 ' + (typeof v.vers === 'number' ? 'n° ' + v.vers : v.vers) + (v.libere ? ' (libérée)' : v.perdu ? ' (n\u2019existe plus)' : ''); }
  /* toutes les variables, appel après appel : { chemin, nom, type, valeur | id, champs, appel } */
  function variables(e) {
    var l = [];
    if (e) e.appels.forEach(function (f, i) { f.variables.forEach(function (v) { l.push(Object.assign({ chemin: i + '/' + v.nom, appel: i ? f.nom : '' }, v)); }); });
    return l;
  }

  /* tableau des variables, un groupe par appel en cours */
  function tableau(hote, N) {
    var d = el('div', 'lx-vars', '<p class="lx-eyebrow">Variables</p><table><thead><tr><th scope="col">Nom</th><th scope="col">Type</th><th scope="col">Valeur</th></tr></thead><tbody></tbody></table>'), corps = $(d, 'tbody');
    hote.appendChild(d);
    return { afficher: function (e) {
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
    } };
  }

  /* pile rangée dans un tableau : o = { type, donnees, taille (noms des deux champs), cap, titre, grand }. Une colonne par variable de ce type. */
  function pile(hote, o) {
    var zone = el('div', 'lx-vue-piles'), vues = []; hote.appendChild(zone);
    function vue(i) {
      if (vues[i]) return vues[i];
      var d = el('div', null, '<p class="lx-eyebrow"></p>'); zone.appendChild(d);
      return (vues[i] = { d: d, v: P.StackView(d, { cap: o.cap, compteur: o.taille, compact: !o.grand, memTitle: o.grand ? undefined : esc(o.donnees) }) });
    }
    function afficher(e) {
      var l = variables(e).filter(function (v) { return v.type === o.type; });
      while (vues.length > Math.max(1, l.length)) vues.pop().d.remove();
      (l.length ? l : [null]).forEach(function (p, i) {
        var x = vue(i), v = x.v, c = p && p.champs, brut = c ? c[o.taille] : 0, n = Math.max(0, Math.min(o.cap, brut || 0)), avant = v.size(), mem = c ? c[o.donnees] : [];
        $(x.d, 'p').textContent = (o.titre || o.type) + (p ? ' ' + p.nom : '') + (brut === undefined ? ' \u00b7 non initialisée' : '');
        v.el.classList.remove('is-glow');
        if (e && e.erreur) { if (!n) v.pop(); return; } /* pile vide : secousse, rien n'est retiré */
        if (e && e.signal === 'refus' && n === o.cap) v.push('\u2715'); /* pile pleine : la valeur est repoussée */
        else if (n === avant + 1 && e.changements.length) v.push(mem[n - 1]);
        else if (n === avant - 1 && e) v.pop();
        else v.set(mem.slice(0, n), mem);
        if (p && brut === undefined) { /* pas initialisée ne veut pas dire vide (EXP-011) */
          $(x.d, '.lx-ptr span').innerHTML = esc(o.taille) + ' = <b>?</b>'; $(x.d, '.lx-pillar').setAttribute('aria-label', (o.titre || o.type) + ' ' + p.nom + ' non initialisée, ' + o.taille + ' indéterminée');
        }
        if (e && e.signal === 'lecture') v.peek();
      });
    }
    afficher(null);
    return { afficher: afficher, reussir: function () { vues.forEach(function (x) { x.v.glow(); }); } };
  }

  /* objets reliés par des pointeurs : o = { type, valeur: 'champ affiché', liens: ['champ pointeur', …], titre }.
     Une ligne par chaîne, en suivant le premier lien ; les autres liens sont dessinés par des flèches. */
  var H = 44, LV = 48, LP = 38, EX = 38, EY = 76, HAUT = 34;
  function liens(hote, o) {
    var LN = LV + LP * o.liens.length, fleche = 'fleche-' + (++marques), zone = el('div', 'lx-liens'), noeuds = {}, traits = {};
    zone.innerHTML = '<p class="lx-eyebrow">' + esc(o.titre || o.type) + '</p><p class="lx-liens-libres"></p><div class="lx-liens-zone" role="img" tabindex="0"><div class="lx-liens-plan"><svg aria-hidden="true"><defs><marker id="' + fleche +
      '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8z"/></marker></defs></svg></div></div>';
    hote.appendChild(zone);
    var libres = $(zone, '.lx-liens-libres'), plan = $(zone, '.lx-liens-plan'), svg = $(zone, 'svg');
    function cible(r) { return r && r.vers; }

    function afficher(e) {
      var objets = {}, pos = {}, ptr = [], vise = {}, lignes = 0, cols = 1;
      if (e) e.tas.forEach(function (t) { if (t.type === o.type && !t.libere) objets[t.id] = { champs: t.champs, chemin: '#' + t.id, noms: [] }; });
      variables(e).forEach(function (v) {
        if (v.type === o.type) objets[v.id] = { champs: v.champs, chemin: v.chemin, noms: [v.nom] };
        else if (v.type.replace(/\s/g, '') === o.type + '*') ptr.push(v);
      });
      Object.keys(objets).forEach(function (id) { o.liens.forEach(function (c) { var t = cible(objets[id].champs[c]); if (objets[t] && t !== +id) vise[t] = true; }); });
      /* placer : d'abord les têtes de chaîne désignées par une variable, puis les autres têtes, enfin les boucles */
      function placer(id) {
        var file = [id];
        while (file.length) {
          id = file.shift(); if (!objets[id] || pos[id]) continue;
          for (var c = 0; objets[id] && !pos[id]; c++) {
            pos[id] = { x: c * (LN + EX), y: HAUT + lignes * (H + EY) }; cols = Math.max(cols, c + 1);
            for (var k = 1; k < o.liens.length; k++) file.push(cible(objets[id].champs[o.liens[k]]));
            id = cible(objets[id].champs[o.liens[0]]);
          }
          lignes++;
        }
      }
      ptr.forEach(function (v) { if (!vise[cible(v.valeur)]) placer(cible(v.valeur)); });
      Object.keys(objets).forEach(function (id) { if (!vise[id]) placer(+id); });
      Object.keys(objets).forEach(function (id) { placer(+id); });

      var change = function (c) { return e.changements.indexOf(c) >= 0; }, sans = [];
      ptr.forEach(function (v) {
        var nom = v.nom + (v.appel ? ' (' + v.appel + ')' : ''), x = objets[cible(v.valeur)], neuf = change(v.chemin) ? ' is-change' : '';
        if (x) x.noms.push([nom, neuf]); else sans.push('<span class="lx-nom' + neuf + (v.valeur && v.valeur.perdu ? ' is-perdu' : '') + '">' + esc(nom) + (v.valeur === null ? ' = NULL' : v.valeur === undefined ? ' = ?' : ' \u2192 mémoire libérée') + '</span>');
      });
      libres.innerHTML = sans.join('');
      Object.keys(noeuds).forEach(function (id) { if (objets[id]) return; var n = noeuds[id]; delete noeuds[id]; n.classList.add('is-out'); setTimeout(function () { n.remove(); }, 350); });
      Object.keys(objets).forEach(function (id) {
        var x = objets[id], n = noeuds[id], seul = x.chemin[0] === '#' && !x.noms.length && !vise[id];
        if (!n) { n = noeuds[id] = el('div', 'lx-noeud'); n.style.width = LN + 'px'; plan.appendChild(n); }
        n.style.left = pos[id].x + 'px'; n.style.top = pos[id].y + 'px';
        n.innerHTML = '<span class="lx-noms">' + (seul ? '<span class="lx-nom is-perdu">inaccessible</span>' : x.noms.map(function (m) { return '<span class="lx-nom' + (m[1] || '') + '">' + esc(Array.isArray(m) ? m[0] : m) + '</span>'; }).join('')) + '</span>' +
          '<b class="' + (change(x.chemin + '.' + o.valeur) ? 'is-change' : '') + '">' + esc(valeur(x.champs[o.valeur])) + '</b>' + o.liens.map(function (c) {
            var v = x.champs[c], ok = objets[cible(v)];
            return '<i class="' + (change(x.chemin + '.' + c) ? 'is-change' : '') + (v && !ok ? ' is-perdu' : '') + '" title="' + esc(c) + '">' + (ok ? '\u2022' : v === null ? 'NULL' : v === undefined ? '?' : '\u2715') + '</i>';
          }).join('') + '<em>n° ' + id + '</em>';
      });

      var garde = {};
      Object.keys(objets).forEach(function (id) {
        o.liens.forEach(function (c, k) {
          var t = cible(objets[id].champs[c]); if (!objets[t]) return;
          var a = pos[id], b = pos[t], cle = id + c, x = a.x + LV + LP * (k + .5), y = a.y + H / 2, bx = b.x + LV / 2, d;
          if (a.y === b.y && b.x === a.x + LN + EX) d = [x, y, x + 15, y, b.x - 15, y, b.x - 2, y];
          else if (a.y === b.y) d = [x, a.y + H, x, a.y + H + 34, bx, a.y + H + 34, bx, b.y + H + 2];
          else if (b.y < a.y) d = [x, a.y, x, a.y - 44, bx, b.y + H + 44, bx, b.y + H + 2];
          else d = [x, a.y + H, x, a.y + H + 40, b.x - 24, b.y + H / 2, b.x - 2, b.y + H / 2];
          var p = traits[cle] || (traits[cle] = svg.appendChild(document.createElementNS(SVG, 'path')));
          garde[cle] = true; p.setAttribute('d', 'M' + d[0] + ' ' + d[1] + 'C' + d.slice(2).join(' ')); p.setAttribute('marker-end', 'url(#' + fleche + ')');
          p.setAttribute('class', change(objets[id].chemin + '.' + c) ? 'is-change' : ''); p.setAttribute('data-lien', id + '>' + t);
        });
      });
      Object.keys(traits).forEach(function (c) { if (!garde[c]) { traits[c].remove(); delete traits[c]; } });
      plan.style.width = cols * (LN + EX) - EX + 'px'; plan.style.height = HAUT + Math.max(1, lignes) * (H + EY) - 24 + 'px';

      /* la même chose en mots, pour les lecteurs d'écran (et les tests) */
      $(zone, '.lx-liens-zone').setAttribute('aria-label', ptr.map(function (v) {
        var t = v.nom + (v.appel ? ' (' + v.appel + ')' : ''), r = v.valeur, vus = {};
        while (objets[cible(r)] && !vus[cible(r)]) { vus[cible(r)] = true; t += ' \u2192 ' + valeur(objets[cible(r)].champs[o.valeur]); r = objets[cible(r)].champs[o.liens[0]]; }
        return t + ' \u2192 ' + (r === null ? 'NULL' : r === undefined ? '?' : vus[cible(r)] ? 'boucle' : 'mémoire libérée');
      }).join(' ; ') || 'Aucun pointeur');
    }
    afficher(null);
    return { afficher: afficher };
  }

  /* appels en cours, le plus récent en haut */
  function appels(hote, o) {
    var d = el('div', 'lx-vue-appels', '<p class="lx-eyebrow">' + esc(o && o.titre || 'Pile d\u2019appels') + '</p><ol class="lx-appels"></ol>'), liste = $(d, 'ol'); hote.appendChild(d);
    function afficher(e) {
      var l = e ? e.appels : [];
      while (liste.children.length > l.length) liste.firstChild.remove();
      while (liste.children.length < l.length) liste.insertBefore(el('li'), liste.firstChild);
      l.forEach(function (f, i) {
        var li = liste.children[l.length - 1 - i], actif = i === l.length - 1, rend = actif && e.genre === 'retour';
        li.className = actif ? 'is-active' + (rend ? ' is-retour' : '') : '';
        li.innerHTML = '<code>' + esc(i ? f.titre : 'main()') + '</code><span>' + f.variables.filter(function (v) { return !v.champs; }).map(function (v) { return esc(v.nom + ' = ' + valeur(v.valeur)); }).join(', ') +
          '</span><em>' + (rend ? e.valeur === undefined ? 'se termine' : 'renvoie ' + esc(valeur(e.valeur)) : actif ? 'en cours' : 'en attente') + '</em>';
      });
    }
    afficher(null);
    return { afficher: afficher };
  }
  /* vue de la notion, cachée tant qu'elle ne montre rien : programme() ne cite aucun type de la notion et le dessin est resté
     celui du repos (EXP-012, EXP-013 : une structure vide dessinée pour un programme qui n'en déclare pas) */
  function notion(hote, N, programme) {
    var deja = hote.children.length, v = N.vue(hote, P), l = $$(hote, ':scope > *').slice(deja), types = Object.keys(N.types || {}), repos;
    function dessin() { return l.map(function (x) { return x.innerHTML; }).join(''); }
    v.afficher(null); repos = dessin();
    return Object.assign({}, v, { afficher: function (e) {
      v.afficher(e);
      var inutile = !!types.length && !new RegExp('\\b(' + types.join('|') + ')\\b').test(programme()) && dessin() === repos;
      l.forEach(function (x) { x.hidden = inutile; });
      if (hote.matches('.lx-ws-stack')) hote.hidden = inutile; /* cadre du simulateur, qui ne contient que cette vue */
    } });
  }
  PM.Vues = { notion: notion, tableau: tableau, pile: pile, liens: liens, appels: appels, variables: variables, valeur: valeur, riche: riche };
})();
