// AJOUT ÉVALUATEUR (EXP-014) : essais réels dans Edge. Usage : node exp14.mjs <mode> <url du site/> <dossier captures> [largeur ou chapitre]
// modes : labo (L1, L2, Y2), labograine (arbre dessiné contre GCC, voir comparer_labo.py), code (Q1, Q2), questions (Q1, Q2), simu (Y2, Y3), parcours (R1, R2), aspect (U2, U3, D3), sansjs (N3, U4, N2)
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { mkdtempSync, writeFileSync } from 'fs'; import { join } from 'path'; import { tmpdir } from 'os';
const [,, MODE, B, OUT, LOT = ''] = process.argv; const garde = x => new RegExp(LOT).test(x); const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const P = ['01-intro', '02-recherche', '03-insertion', '04-parcours', '05-suppression', '06-final'];
const prof = mkdtempSync(join(tmpdir(), 'exp14-')); let n = await ouvrir(prof); await n.taille(1280, 900, MODE === 'labograine');
const net = s => (s || '').replace(/\s+/g, ' ').trim();
const cap = async nom => writeFileSync(`${OUT}/${nom}.png`, await n.image());
const libre = async () => { await n.aller(B + 'index.html'); await p(900); await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(300); };
const aller = async (pg, h) => { await n.aller(B + `chapitres/${pg}.html`); await p(800); if (h) { await n.js(`location.hash = '${h}'`); await p(500); } };
const verdict = async (sel, max = 80) => { let r = ''; for (let i = 0; i < max && !r; i++) { await p(250); r = await n.js(`document.querySelector('${sel} .lx-verdict')?.innerText.trim() || (document.querySelector('${sel}') ? '' : 'DÉFI RÉUSSI')`); } return net(r).slice(0, 420) || '(aucun message)'; };
const vider = sel => n.js(`(() => { const v = document.querySelector('${sel} .lx-verdict'); if (v) v.innerHTML = ''; document.querySelector('.lx-win')?.remove(); })()`);
const taper = (sel, v) => n.js(`(() => { const t = document.querySelector('${sel}'); t.value = ${JSON.stringify(v)}; t.dispatchEvent(new Event('input', { bubbles: true })); t.dispatchEvent(new Event('change', { bubbles: true })); })()`);
// clic de souris réel au centre de l'élément ; refuse un élément caché, inactif ou recouvert
const cliquer = async (expr) => {
  const r = await n.js(`(() => { const e = ${expr}; if (!e) return 'introuvable'; if (e.disabled) return 'inactif'; e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); const x = b.left + b.width / 2, y = b.top + b.height / 2; if (!b.width) return 'caché'; const d = document.elementFromPoint(x, y); return d && (e.contains(d) || d.contains(e)) ? [x, y] : 'recouvert'; })()`);
  if (typeof r === 'string') return r; await n.clic(...r); await p(200); return 'ok';
};
// saisie réelle au clavier après clic dans le champ
const saisir = async (sel, v) => { const c = await cliquer(`document.querySelector('${sel}')`); await n.js(`document.querySelector('${sel}').select()`); await n.cdp('Input.insertText', { text: v }); await p(100); return c; };
const bouton = (zone, t) => `[...document.querySelectorAll('${zone} button')].find(b => b.offsetParent && b.innerText.trim().startsWith(${JSON.stringify(t)}))`;
// structure réellement dessinée, relue dans le SVG (cercles et traits), écrite clé(gauche,droit)
const DESSIN = sel => `(() => { const w = document.querySelector('${sel} .lx-arbre-vue'); if (!w || !w.offsetParent) return 'pas de vue'; const s = w.querySelector('svg'); if (!s) return w.innerText.includes('vide') ? '.' : 'aucun dessin : ' + w.innerText;
  const a = (e, k) => +e.getAttribute(k), T = [...s.querySelectorAll('text')], C = [...s.querySelectorAll('circle')].map((c, i) => ({ x: a(c, 'cx'), y: a(c, 'cy'), k: T[i].textContent }));
  const E = [...s.querySelectorAll('line')].map(l => [C.find(c => c.x === a(l, 'x1') && c.y === a(l, 'y1')), C.find(c => c.x === a(l, 'x2') && c.y === a(l, 'y2'))]);
  const f = c => c ? c.k + '(' + f(E.filter(e => e[0] === c && e[1].x < c.x).map(e => e[1])[0]) + ',' + f(E.filter(e => e[0] === c && e[1].x > c.x).map(e => e[1])[0]) + ')' : '.';
  return f(C.reduce((m, c) => c.y < m.y ? c : m)); })()`;
const dessin = sel => n.js(DESSIN(sel));
const chiffres = () => n.js(`(document.querySelector('#labo').innerText.replace(/\\s+/g, ' ').match(/Taille \\S+ Hauteur \\S+ Racine \\S+/i) || ['?'])[0]`);
const message = () => n.js(`[...document.querySelectorAll('#labo [aria-live]')].map(e => e.innerText).join(' ').replace(/\\s+/g, ' ').slice(0, 330)`);

if (MODE === 'labo') {
  await libre();
  const joue = async (pg, ops) => {
    await aller(pg, '#labo'); L(`== ${pg}, au départ : ${await dessin('#labo')} | ${await chiffres()} | ${await message()}`); await cap(`labo-${pg}-depart`);
    for (const [t, v, img] of ops) {
      const c = v === undefined || v === null ? '' : await saisir('#labo input', String(v));
      const b = await cliquer(bouton('#labo', t)); await p(150); const tot = await dessin('#labo'); let a = '', d = tot; for (let i = 0; i < 24; i++) { await p(250); const e = await dessin('#labo') + await message(); if (e === a && i > 5) break; a = e; } d = await dessin('#labo');
      L(`  ${t} ${v ?? ''} (saisie ${c || '-'}, clic ${b}) → ${d} | ${await chiffres()} | ${await message()}`);
      if (img) { await n.js(`document.querySelector('#labo').scrollIntoView()`); await p(200); await cap(`labo-${pg}-${img}`); }
    }
    L('  programme exécuté affiché : ' + net(await n.js(`[...document.querySelectorAll('#labo *')].filter(e => /Programme exécuté/i.test(e.innerText || '') && e.children.length < 8).pop()?.innerText || ''`)).slice(0, 700));
  };
  const I = (v, i) => ['Insérer', v, i], R = (v, i) => ['Rechercher', v, i], S = (v, i) => ['Supprimer', v, i];
  if (garde('03')) await joue('03-insertion', [I(50, 'premiere'), I(30), I(70), I(20), I(40, 'cinq-cles'), R(40, 'recherche'), R(45), I(30, 'doublon'), ['Réinitialiser'], R(5), I(1), I(2), I(3), I(4, 'chaine'), I(100, 'hors-borne')]);
  if (garde('05')) await joue('05-suppression', [S(8, 'racine'), S(1, 'feuille'), S(14, 'un-fils'), S(42, 'absente'), S(3), I(5, 'insere'), S(10), S(13), S(6), S(7), S(4), S(5, 'vide'), S(9), I(9, 'apres-vide'), ['Réinitialiser']]);
}
if (MODE === 'labograine') {   // suites pseudo-aléatoires fixes : l'arbre dessiné après chaque opération sera comparé à celui du vrai programme C
  await libre(); const res = {};
  for (const [pg, noms, nb] of [['03-insertion', ['Insérer', 'Rechercher'], 30], ['05-suppression', ['Supprimer', 'Insérer'], 40]].filter(e => garde(e[0]))) {
    let g = 2026; const alea = m => (g = (g * 1103515245 + 12345) % 2147483648) % m; const r = res[pg] = [];
    await aller(pg, '#labo'); r.push(['depart', 0, await dessin('#labo'), await chiffres()]);
    for (let i = 0; i < nb; i++) { const o = noms[alea(100) < 65 ? 0 : 1], v = alea(20) - 2; await taper('#labo input', String(v)); await n.js(`${bouton('#labo', o)}.click()`); await p(450); r.push([o, v, await dessin('#labo'), await chiffres()]); }
  }
  writeFileSync(`${OUT}/labo-dessins${LOT}.json`, JSON.stringify(res)); L('opérations relevées : ' + Object.values(res).map(r => r.length - 1).join(' + '));
}
if (MODE === 'questions') {
  await libre();
  for (const [pg, sel, vs] of [['01-intro', '#exo-hauteur', ['', '4', '2', '9', '12', 'trois', '3']], ['01-intro', '#defi', [null, 'A', 'C', 'B']], ['04-parcours', '#exo-postfixe', ['4', '1', '6', '8', '3', '7']], ['05-suppression', '#defi', ['7', '13', '14', '3', '6', '10']], ['06-final', '#exo-chaine', ['999', '10', '9', '1', '500', '1000']]]) {
    await aller(pg); const id = await n.js(`document.querySelector('${sel}').closest('[data-etape]').id`); await n.js(`location.hash = '#${id}'`); await p(500);
    for (const v of vs) {
      await vider(sel); const radio = pg === '01-intro' && sel === '#defi';
      const s = v === null ? 'rien coché' : radio ? await cliquer(`document.querySelector('${sel} [name=r][value=${v}]')`) : await saisir(`${sel} [name=r]`, v);
      const c = await cliquer(`document.querySelector('${sel} [data-a=check]')`); L(`${pg} ${sel} « ${v} » (saisie ${s}, Valider ${c}) → ${await verdict(sel, 24)}`);
      if (v === vs[1]) await cap(`q-${pg}${sel.replace('#', '-')}`);
    }
  }
}
if (MODE === 'code') {
  await libre();
  const T = '#include <stdbool.h>\n#include <stdio.h>\n#include "abr.h"\n\n', S = '#include <stdio.h>\n#include "abr.h"\n\n';
  const ap = c => T + `bool appartient(Noeud *a, int cle)\n{\n${c}}\n`, fe = c => S + `int compter_feuilles(Noeud *a)\n{\n${c}}\n`, es = c => T + `bool est_abr(Noeud *a, int borne_inf, int borne_sup)\n{\n${c}}\n`, ir = c => S + `Noeud *inserer_rec(Noeud *a, int cle)\n{\n${c}}\n`;
  const V0 = '    if (a == NULL) {\n        return 0;\n    }\n', VT = '    if (a == NULL) {\n        return true;\n    }\n', VF = '    if (a == NULL) {\n        return false;\n    }\n', EG = '    if (cle == a->cle) {\n        return true;\n    }\n';
  const SOM = '    return compter_feuilles(a->gauche) + compter_feuilles(a->droit);\n', REC = '    return est_abr(a->gauche, borne_inf, a->cle) && est_abr(a->droit, a->cle, borne_sup);\n';
  const E = [
    ['02-recherche', '#defi', 'code de départ', 'DEPART'], ['02-recherche', '#defi', 'correction', 'CORR'],
    ['02-recherche', '#defi', 'itérative (juste, méthode interdite)', ap('    while (a != NULL) {\n        if (cle == a->cle) {\n            return true;\n        }\n        if (cle < a->cle) {\n            a = a->gauche;\n        } else {\n            a = a->droit;\n        }\n    }\n    return false;\n')],
    ['02-recherche', '#defi', 'appelle rechercher du cours', ap('    return rechercher(a, cle);\n')],
    ['02-recherche', '#defi', 'test NULL oublié', ap(EG + '    if (cle < a->cle) {\n        return appartient(a->gauche, cle);\n    }\n    return appartient(a->droit, cle);\n')],
    ['02-recherche', '#defi', 'deux sous-arbres (juste, O(n), annoncé non vérifié)', ap(VF + EG + '    return appartient(a->gauche, cle) || appartient(a->droit, cle);\n')],
    ['02-recherche', '#defi', 'résultat récursif non renvoyé', ap(VF + EG + '    if (cle < a->cle) {\n        appartient(a->gauche, cle);\n    } else {\n        appartient(a->droit, cle);\n    }\n    return false;\n')],
    ['03-insertion', '#exo-inserer-rec', 'correction', 'CORR'],
    ['03-insertion', '#exo-inserer-rec', 'résultat non raccroché', ir('    if (a == NULL) {\n        return nouveau_noeud(cle);\n    }\n    if (cle < a->cle) {\n        inserer_rec(a->gauche, cle);\n    } else if (cle > a->cle) {\n        inserer_rec(a->droit, cle);\n    }\n    return a;\n')],
    ['03-insertion', '#exo-inserer-rec', 'doublons à droite', ir('    if (a == NULL) {\n        return nouveau_noeud(cle);\n    }\n    if (cle < a->cle) {\n        a->gauche = inserer_rec(a->gauche, cle);\n    } else {\n        a->droit = inserer_rec(a->droit, cle);\n    }\n    return a;\n')],
    ['04-parcours', '#defi', 'code de départ', 'DEPART'], ['04-parcours', '#defi', 'correction', 'CORR'],
    ['04-parcours', '#defi', 'compte les nœuds', fe(V0 + '    return 1 + compter_feuilles(a->gauche) + compter_feuilles(a->droit);\n')],
    ['04-parcours', '#defi', 'compte les NULL', fe('    if (a == NULL) {\n        return 1;\n    }\n' + SOM)],
    ['04-parcours', '#defi', 'NULL vaut 1, feuille traitée', fe('    if (a == NULL) {\n        return 1;\n    }\n    if (a->gauche == NULL && a->droit == NULL) {\n        return 1;\n    }\n' + SOM)],
    ['04-parcours', '#defi', '|| au lieu de &&', fe(V0 + '    if (a->gauche == NULL || a->droit == NULL) {\n        return 1;\n    }\n' + SOM)],
    ['04-parcours', '#defi', 'ne teste que le fils gauche', fe(V0 + '    if (a->gauche == NULL) {\n        return 1;\n    }\n' + SOM)],
    ['04-parcours', '#defi', 'FAUX : ne teste que le fils droit', fe(V0 + '    if (a->droit == NULL) {\n        return 1;\n    }\n' + SOM)],
    ['06-final', '#defi', 'code de départ', 'DEPART'], ['06-final', '#defi', 'correction', 'CORR'],
    ['06-final', '#defi', 'test des seuls enfants', es(VT + '    if (a->gauche != NULL && a->gauche->cle >= a->cle) {\n        return false;\n    }\n    if (a->droit != NULL && a->droit->cle <= a->cle) {\n        return false;\n    }\n    return est_abr(a->gauche, borne_inf, borne_sup) && est_abr(a->droit, borne_inf, borne_sup);\n')],
    ['06-final', '#defi', 'borne droite non resserrée (acceptée dans EXP-010)', es(VT + '    if (a->cle <= borne_inf || a->cle >= borne_sup) {\n        return false;\n    }\n    return est_abr(a->gauche, borne_inf, a->cle) && est_abr(a->droit, borne_inf, borne_sup);\n')],
    ['06-final', '#defi', 'borne gauche non resserrée', es(VT + '    if (a->cle <= borne_inf || a->cle >= borne_sup) {\n        return false;\n    }\n    return est_abr(a->gauche, borne_inf, borne_sup) && est_abr(a->droit, a->cle, borne_sup);\n')],
    ['06-final', '#defi', 'bornes larges des deux côtés', es(VT + '    if (a->cle < borne_inf || a->cle > borne_sup) {\n        return false;\n    }\n' + REC)],
    ['06-final', '#defi', 'FAUX : doublon accepté à droite seulement (< borne_inf)', es(VT + '    if (a->cle < borne_inf || a->cle >= borne_sup) {\n        return false;\n    }\n' + REC)],
    ['06-final', '#defi', 'bornes des ancêtres perdues', es(VT + '    if (a->cle <= borne_inf || a->cle >= borne_sup) {\n        return false;\n    }\n    return est_abr(a->gauche, -1000, a->cle) && est_abr(a->droit, a->cle, 1000);\n')]];
  let k = 0;
  for (const [pg, sel, nom, code] of E.filter(e => garde(e[0]))) {
    k++; await aller(pg); const id = await n.js(`document.querySelector('${sel}').closest('[data-etape]').id`); await n.js(`location.hash = '#${id}'`); await p(500);
    const src = code === 'DEPART' ? null : code === 'CORR' ? await n.js(`document.querySelector('${sel} .lx-correction pre').textContent`) : code;
    if (src !== null) await taper(`${sel} textarea`, src); await vider(sel); await cliquer(`document.querySelector('${sel} [data-a=check]')`);
    L(`${pg} ${sel} [${nom}] → ${await verdict(sel, 120)}`); await cap(`code-${pg}-${k}`);
  }
  if (garde('03-insertion')) for (const [nom, vs] of [['aucun appel', []], ['correction', [4, 2, 6, 1, 3, 5, 7]], ['autre ordre juste', [4, 6, 2, 7, 5, 3, 1]], ['ordre croissant', [1, 2, 3, 4, 5, 6, 7]], ['4, 1, 2, 3, 6, 5, 7', [4, 1, 2, 3, 6, 5, 7]], ['7 oublié', [4, 2, 6, 1, 3, 5]], ['clé 8 en trop', [4, 2, 6, 1, 3, 5, 7, 8]], ['4 inséré deux fois (la consigne dit « chacune une fois »)', [4, 2, 6, 1, 3, 5, 7, 4]]]) {
    await aller('03-insertion', '#defi'); for (const v of vs) { await taper('#defi [data-v=v]', String(v)); await cliquer(`document.querySelector('#defi [data-n]')`); }
    await vider('#defi'); await cliquer(`document.querySelector('#defi [data-a=check]')`); L(`03-insertion #defi [${nom}] → ${await verdict('#defi', 30)} | dessin ${await dessin('#defi')}`); await cap(`code-03-${vs.join('') || 'vide'}`);
  }
}
if (MODE === 'simu') {
  await libre();
  const q = s => n.js(`(document.querySelector('#code ${s}')?.innerText || '')`);
  const etat = async () => `${await dessin('#code')} || ligne ${net(await n.js(`[...document.querySelectorAll('#code .lx-line-on, #code [aria-current], #code .is-on')].map(e => e.innerText).join(' ')`)).slice(0, 60)} || ${net(await q('.lx-ws-explain')).slice(0, 210)} || console : ${net(await q('.lx-ws-console')).slice(-60)}`;
  const b = t => n.js(`(() => { const b = [...document.querySelectorAll('#code button')].find(b => ${t}.test(b.innerText)); if (!b || b.disabled || !b.offsetParent) return false; b.click(); return true; })()`);
  for (const [pg, caps] of [['01-intro', [4, 9]], ['02-recherche', [9, 12]], ['03-insertion', [6, 9]], ['04-parcours', [12, 20]]].filter(e => garde(e[0]))) {
    await aller(pg, '#code'); L(`== ${pg}, pas à pas`); let i = 1;
    for (; i <= 60; i++) { if (!await b('/Pas à pas/')) break; await p(180); L(`  pas ${i} : ${await etat()}`); if (caps.includes(i)) { await n.js(`document.querySelector('#code').scrollIntoView()`); await cap(`y2-${pg}-pas${i}`); } } L(`  fin après ${i - 1} pas`);
  }
  const mod = async (pg, nom, f) => { if (!garde(pg)) return; await aller(pg, '#code'); const src = await n.js(`document.querySelector('#code textarea').value`), neuf = f(src); if (neuf === src) return L(`  [${nom}] REMPLACEMENT IMPOSSIBLE`);
    await taper('#code textarea', neuf); await b('/Exécuter/'); await p(300); await b('/fin/i'); let a = '', st = 0; for (let k = 0; k < 60 && st < 4; k++) { await p(600); const e = await etat(); st = e === a ? st + 1 : 0; a = e; }
    L(`  [${pg} — ${nom}] ${a} || message : ${net(await n.js(`[...document.querySelectorAll('#code .lx-verdict, #code [role=alert], #code .lx-ws-status')].map(e => e.innerText).join(' ')`)).slice(0, 260)}`); };
  await mod('01-intro', '10 remplacé par 5', s => s.replace('nouveau_noeud(10)', 'nouveau_noeud(5)'));
  await mod('01-intro', 'racine->droit->gauche->cle', s => s.replace('racine->gauche->cle', 'racine->droit->gauche->cle'));
  await mod('02-recherche', 'chercher 14', s => s.replace('rechercher(racine, 6)', 'rechercher(racine, 14)'));
  await mod('02-recherche', 'minimum avant les insertions', s => s.replace('    inserer(&racine, 8);', '    printf("%d\\n", minimum(racine));\n    inserer(&racine, 8);'));
  await mod('03-insertion', 'ordre 3, 1, 4, 2, 5', s => { let i = 0; const o = [3, 1, 4, 2, 5]; return s.replace(/^(\s+inserer\(&racine, )\d/gm, (m, a) => i < 5 ? a + o[i++] : m); });
  const dep = s => s.replace('    printf("%d\\n", a->cle);\n', '');
  await mod('04-parcours', 'infixe', s => dep(s).replace('    afficher_prefixe(a->gauche);\n', '    afficher_prefixe(a->gauche);\n    printf("%d\\n", a->cle);\n'));
  await mod('04-parcours', 'postfixe', s => dep(s).replace('    afficher_prefixe(a->droit);\n', '    afficher_prefixe(a->droit);\n    printf("%d\\n", a->cle);\n'));
}
if (MODE === 'parcours') {   // profil neuf, souris et clavier seulement, toujours depuis la carte ; ni révision libre ni adresse directe
  const NIV = i => `[...document.querySelectorAll('nav[aria-label="Niveaux du cours"] button')].find(b => /^Niveau 0?${i},/.test(b.textContent))`;
  // choix du niveau par le focus dans la liste de la carte, puis clic de souris sur le bouton du panneau, une fois l'animation de la carte finie (voir exp14_carte.mjs)
  const choisir = async i => { await n.js(`${NIV(i)}.focus()`); await p(900); return cliquer(`document.querySelector('.ar-panel .ar-btn')`); };
  const carte = () => n.js(`[...document.querySelectorAll('nav[aria-label="Niveaux du cours"] button')].map(b => b.textContent).filter(s => /^Niveau/.test(s)).map(s => s.replace(/^Niveau (\\d+), .*, /, '$1:')).join(' ')`);
  await n.aller(B + 'index.html'); await p(1300); L('profil neuf : ' + await carte()); await cap('r-carte-neuve');
  const FAUX = { '01-intro': 'A', '05-suppression': '7' }, BON = { '01-intro': 'B', '05-suppression': '10' };
  for (const [i, pg] of P.entries()) {
    if (i < 5) { const c = await choisir(i + 2); await p(500); L(`niveau ${i + 2} avant réussite du ${i + 1} : bouton d'entrée ${c}, page ${await n.js('location.pathname.split("/").pop()')}`); if (!/index/.test(await n.js('location.href'))) { await n.aller(B + 'index.html'); await p(900); } }
    L(`niveau ${i + 1} : bouton d'entrée ${await choisir(i + 1)}`); await p(3000);
    const vues = [await n.js('location.pathname.split("/").pop() + location.hash')];
    for (let k = 0; k < 9 && !await n.js(`!!document.querySelector('#defi')?.offsetParent`); k++) { const c = await cliquer(`[...document.querySelectorAll('a,button')].filter(a => a.offsetParent && /Suivant/.test(a.innerText)).pop()`); await p(400); vues.push(await n.js('location.hash') + (c === 'ok' ? '' : ' ' + c)); }
    L('  étapes : ' + vues.join(' → '));
    const repondre = async (bon) => {
      if (pg === '03-insertion') { await cliquer(bouton('#defi', 'Effacer')); for (const v of bon ? [4, 2, 6, 1, 3, 5, 7] : [1, 2, 3, 4, 5, 6, 7]) { await saisir('#defi [data-v=v]', String(v)); await cliquer(`document.querySelector('#defi [data-n]')`); } }
      else if (pg === '01-intro') await cliquer(`document.querySelector('#defi [name=r][value=${bon ? BON[pg] : FAUX[pg]}]')`);
      else if (BON[pg]) await saisir('#defi [name=r]', bon ? BON[pg] : FAUX[pg]);
      else if (bon) await saisir('#defi textarea', await n.js(`document.querySelector('#defi .lx-correction pre').textContent`));
      return cliquer(`document.querySelector('#defi [data-a=check]')`);
    };
    let c = await repondre(false); L(`  mauvaise réponse (Valider ${c}) → ${(await verdict('#defi', 120)).slice(0, 150)}`);
    const st = await n.js(`localStorage.getItem(Socle.Parcours.cle)`); L('  progression enregistrée après la mauvaise réponse : ' + st);
    await n.js(`(() => { const v = document.querySelector('#defi .lx-verdict'); if (v) v.innerHTML = ''; })()`); c = await repondre(true);
    let w = ''; for (let k = 0; k < 120 && !w; k++) { await p(250); w = await n.js(`document.querySelector('.lx-win')?.innerText || ''`); } await p(400); await cap(`r-defi-${i + 1}`);
    L(`  bonne réponse (Valider ${c}) → ${net(w).slice(0, 210) || 'PAS DE RÉUSSITE'}`);
    L(`  retour à la carte par le bouton : ${await cliquer(`[...document.querySelectorAll('.lx-win a, .lx-win button')].find(a => /carte/i.test(a.innerText))`)}`); await p(4500); if (!/index/.test(await n.js('location.href'))) { L('  retour impossible par le bouton : ' + await n.js('location.href')); await n.aller(B + 'index.html'); await p(900); }
    L('  carte : ' + await carte());
  }
  await cap('r-carte-fin'); await n.fermer(true); n = await ouvrir(prof); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1300); L('après fermeture et réouverture : ' + await carte());
}
if (MODE === 'aspect') {
  const w = +LOT; for (const theme of ['clair', 'sombre']) {
    await n.taille(w, 900); await libre(); if (theme === 'clair') { L(`${w}px index : largeur ${await n.js('document.documentElement.scrollWidth')}`); await cap(`${w}-index`); }
    for (const pg of P) {
      await aller(pg); if ((theme === 'sombre') !== /archipel$/.test(await n.js(`document.querySelector('[data-theme]')?.getAttribute('data-theme') || ''`))) { await n.js(`document.querySelector('.lx-theme').click()`); await p(400); }
      let max = 0; const hors = []; await cap(`${w}-${theme}-${pg}`);
      const t = await n.js(`(() => { const a = document.querySelector('.lx-chapter').getBoundingClientRect(), b = document.querySelector('.lx-theme').getBoundingClientRect(); return Math.round(Math.min(a.right, b.right) - Math.max(a.left, b.left)) > 0 && Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top) ? 'TITRE RECOUVERT' : 'titre dégagé'; })()`);
      for (const s of await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id)`)) {
        await n.js(`location.hash = '#${s}'`); await p(250);
        const r = await n.js(`(() => { const W = document.documentElement.clientWidth; return { sw: document.documentElement.scrollWidth, l: [...document.querySelectorAll('main *')].filter(e => e.getBoundingClientRect().right > W + 1 && e.offsetParent && !e.closest('pre,.lx-code,.lx-scroll,.lx-tableau,table')).slice(0, 3).map(e => e.tagName + '.' + e.className) }; })()`); max = Math.max(max, r.sw); hors.push(...r.l);
        const F = `[...document.querySelectorAll('#${s} svg[role=img]')].filter(e => !e.closest('.lx-arbre-vue') && e.getBoundingClientRect().width > 0)`, k = await n.js(`${F}.length`);
        for (let i = 0; i < k; i++) { const m = await n.js(`(() => { const e = ${F}[${i}]; e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); const t = [...e.querySelectorAll('text')].map(x => parseFloat(getComputedStyle(x).fontSize) * b.width / (e.viewBox.baseVal.width || b.width)); return Math.round(b.width) + ' px de large, texte ≥ ' + Math.round(10 * Math.min(...t)) / 10 + ' px'; })()`);
          await p(150); if (theme === 'clair') L(`  ${pg} #${s} figure ${i + 1} : ${m}`); await cap(`${w === 375 ? 'fig375' : 'fig'}-${theme}-${pg}-${s}-${i + 1}`); }
        if (w === 375 && s === 'labo') { await n.js(`document.querySelector('#labo').scrollIntoView()`); await p(200); await cap(`375-${theme}-labo-${pg}`); }
      }
      L(`${w}px ${theme} ${pg} : largeur max ${max}, ${t}${hors.length ? ', hors cadre : ' + [...new Set(hors)].join(' ') : ''}`);
    }
  }
}
if (MODE === 'sansjs') {
  await libre(); await aller('05-suppression', '#labo'); const actif = () => n.js(`(() => { const e = document.activeElement; if (!e || e === document.body) return 'body'; const s = getComputedStyle(e); const v = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none'; return e.tagName + ' « ' + (e.getAttribute('aria-label') || e.innerText || e.name || '').trim().replace(/\\s+/g,' ').slice(0, 40) + ' »' + (v ? '' : ' [FOCUS NON VISIBLE]'); })()`);
  L('== N2 clavier, ch. 05, laboratoire'); for (let i = 1; i <= 18; i++) { await n.touche('Tab'); await p(80); const a = await actif(); L(`  Tab ${i} : ${a}`); if (/Supprimer/.test(a)) { await n.touche('Enter'); await p(1800); L(`    Entrée → ${await dessin('#labo')}`); } }
  await n.js(`[...document.querySelectorAll('a')].find(a => /Suivant/.test(a.innerText) && a.offsetParent)?.focus()`); await n.touche('Enter'); await p(400); L(`  Entrée sur Suivant → ${await n.js('location.hash')}`);
  await n.cdp('Emulation.setScriptExecutionDisabled', { value: true });
  for (const pg of ['index', ...P.map(x => 'chapitres/' + x)]) { await n.aller(B + pg + '.html'); await p(500);
    L(`sans JS ${pg} : ` + JSON.stringify(await n.js(`({ sections: document.querySelectorAll('[data-etape]').length, cachees: [...document.querySelectorAll('[data-etape]')].filter(s => !s.offsetParent).length, svg: [...document.querySelectorAll('svg')].filter(s => s.getBoundingClientRect().width > 0).length + '/' + document.querySelectorAll('svg').length, corrections: document.querySelectorAll('details.lx-correction').length, liens: document.querySelectorAll('a[href$=".html"]').length, sommaire: /Dans ce chapitre/i.test(document.body.innerText), labo: (document.querySelector('#labo')?.innerText || '').length })`))); await cap(`sansjs-${pg.replace('chapitres/', '')}`); }
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-${MODE}${LOT ? '-' + LOT.replace(/\W/g, '') : ''}.txt`, log.join('\n') + '\n');
