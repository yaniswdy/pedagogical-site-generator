// AJOUT ÉVALUATEUR (EXP-015) : essais réels dans Edge. Usage : node exp15.mjs <mode> <url du site/> <dossier captures> [largeur ou chapitre]
// modes : labo (L1, L2, Y2), labograine (table dessinée contre GCC, voir comparer_labo.py), code (Q1, Q2), questions (Q1, Q2), simu (Y2, Y3), parcours (R1, R2), aspect (U2, U3, D3), sansjs (N3, U4, N2), mobile (U2, D3 : activités utilisées à 375 px)
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { mkdtempSync, writeFileSync } from 'fs'; import { join } from 'path'; import { tmpdir } from 'os';
const [,, MODE, B, OUT, LOT = ''] = process.argv; const garde = x => new RegExp(LOT).test(x); const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const P = ['01-idee', '02-fonctions', '03-chainage', '04-sondage', '05-suppression', '06-bilan'];
const prof = mkdtempSync(join(tmpdir(), 'exp15-')); let n = await ouvrir(prof); await n.taille(1280, 900, MODE === 'labograine');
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
// table réellement dessinée, relue dans le SVG : contenu des 7 cases (. = VIDE, x = SUPPRIME, clé:valeur) et nb affiché
const DESSIN = sel => `(() => { const w = document.querySelector('${sel} .lx-vue-table'); if (!w || !w.offsetParent) return 'pas de vue'; const s = w.querySelector('svg'); if (!s) return w.innerText.trim();
  const T = [...s.querySelectorAll('text')], l = T.slice(4, -1), R = {}; l.forEach(t => (R[t.getAttribute('y')] ??= []).push(t.textContent));
  return Object.values(R).map(c => c[1] === 'VIDE' ? '.' : c[1] === 'SUPPRIME' ? 'x' : c[1] === 'OCCUPE' ? c[2] + ':' + c[3] : '?').join(' ') + ' nb' + T.at(-1).textContent.split('=')[1].trim(); })()`;
const dessin = sel => n.js(DESSIN(sel));
const chiffres = () => n.js(`(document.querySelector('#labo').innerText.replace(/\\s+/g, ' ').match(/nb \\(clés présentes\\) \\S+ Cases VIDE \\S+ Pierres tombales \\S+/i) || ['?'])[0]`);
const message = () => n.js(`[...document.querySelectorAll('#labo [aria-live]')].map(e => e.innerText).join(' ').replace(/\\s+/g, ' ').slice(0, 330)`);

if (MODE === 'labo') {
  await libre();
  const joue = async (pg, ops) => {
    await aller(pg, '#labo'); L(`== ${pg}, au départ : ${await dessin('#labo')} | ${await chiffres()} | ${await message()}`); await cap(`labo-${pg}-depart`);
    for (const [t, v, img] of ops) {
      let c = ''; if (v !== undefined && v !== null) { const [cl, va] = String(v).split(':'); c = await saisir('#labo [data-v=c]', cl); if (va !== undefined) c += '/' + await saisir('#labo [data-v=v]', va); }
      const b = await cliquer(bouton('#labo', t)); await p(150); const tot = await dessin('#labo'); let a = '', d = tot; for (let i = 0; i < 24; i++) { await p(250); const e = await dessin('#labo') + await message(); if (e === a && i > 5) break; a = e; } d = await dessin('#labo');
      L(`  ${t} ${v ?? ''} (saisie ${c || '-'}, clic ${b}) → ${d} | ${await chiffres()} | ${await message()}`);
      if (img) { await n.js(`document.querySelector('#labo').scrollIntoView()`); await p(200); await cap(`labo-${pg}-${img}`); }
    }
    L('  programme exécuté affiché : ' + net(await n.js(`[...document.querySelectorAll('#labo *')].filter(e => /Programme exécuté/i.test(e.innerText || '') && e.children.length < 8).pop()?.innerText || ''`)).slice(0, 700));
  };
  const I = (v, i) => ['Insérer', v, i], C = (v, i) => ['Chercher', v, i], N = (v, i) => ['Compter', v, i], S = (v, i) => ['Supprimer', v, i];
  if (garde('04')) await joue('04-sondage', [C(10), I('10:100', 'premiere'), I('17:170'), I('4:40'), I('24:240', 'grappe'), C(24, 'recherche'), N(24), N(31), C(31), I('10:7', 'mise-a-jour'), I('-3:5'), I('31:310'), I('20:200'), I('6:60', 'pleine'), I('99:1', 'refus-pleine'), N(99), I('100:1', 'hors-borne'), ['Réinitialiser']]);
  if (garde('05')) await joue('05-suppression', [S(17, 'tombale'), C(4), N(4), C(17), I('24:240', 'reutilise'), S(42, 'absente'), S(10), S(24), S(4, 'que-des-tombales'), N(31), S(4), I('4:1'), ['Réinitialiser']]);
}
if (MODE === 'labograine') {   // suites pseudo-aléatoires fixes : la table dessinée après chaque opération sera comparée à celle du vrai programme C
  await libre(); const res = {};
  for (const [pg, noms, nb] of [['04-sondage', ['Insérer', 'Chercher', 'Compter'], 40], ['05-suppression', ['Supprimer', 'Insérer', 'Chercher', 'Compter'], 50]].filter(e => garde(e[0]))) {
    let g = 2026; const alea = m => (g = (g * 1103515245 + 12345) % 2147483648) % m; const r = res[pg] = [];
    await aller(pg, '#labo'); r.push(['depart', 0, await dessin('#labo'), await chiffres()]);
    for (let i = 0; i < nb; i++) { const h = alea(100), o = noms.length === 3 ? noms[h < 50 ? 0 : h < 75 ? 1 : 2] : noms[h < 32 ? 0 : h < 66 ? 1 : h < 83 ? 2 : 3], c = (alea(400) >> 3) - 14, x = (alea(8000) >> 3), v = [c, x]; await taper('#labo [data-v=c]', String(c)); await taper('#labo [data-v=v]', String(x)); await n.js(`${bouton('#labo', o)}.click()`); await p(450); r.push([o, v, await dessin('#labo'), await chiffres(), await message()]); }
  }
  writeFileSync(`${OUT}/labo-dessins${LOT}.json`, JSON.stringify(res)); L('opérations relevées : ' + Object.values(res).map(r => r.length - 1).join(' + '));
}
if (MODE === 'questions') {
  await libre();
  for (const [pg, sel, vs] of [['02-fonctions', '#exo-ac', ['', '9', '378', '0', '3', '7', 'quatre', '4']], ['02-fonctions', '#defi', ['', '2', '3', '4', '6', '1', '5']], ['04-sondage', '#exo-case24', ['', '3', '4', '5', '0', '2', '6']], ['05-suppression', '#defi', ['', '1', '2', '7', '-1', '4', '170', '3']]].filter(e => garde(e[0]))) {
    await aller(pg); const id = await n.js(`document.querySelector('${sel}').closest('[data-etape]').id`); await n.js(`location.hash = '#${id}'`); await p(500);
    L(`${pg} ${sel} champ : ` + await n.js(`(() => { const c = [...document.querySelectorAll('${sel} [name=r]')]; return c.length + ' champ(s) ' + c.map(e => { const b = e.getBoundingClientRect(); return e.type + ' ' + Math.round(b.width) + '×' + Math.round(b.height) + ' px, visible ' + !!e.offsetParent + ', actif ' + !e.disabled + ', étiquette « ' + (e.labels?.[0]?.innerText || e.getAttribute('aria-label') || '').trim() + ' »'; }).join(' ; '); })()`));
    for (const v of vs) { await vider(sel); const s = await saisir(`${sel} [name=r]`, v); const c = await cliquer(`document.querySelector('${sel} [data-a=check]')`); L(`${pg} ${sel} « ${v} » (saisie ${s}, Valider ${c}) → ${await verdict(sel, 24)}`); if (v === vs[1]) await cap(`q-${pg}${sel.replace('#', '-')}`); }
  }
}
if (MODE === 'code') {
  await libre();
  const H = '#include <stdbool.h>\n#include <stdio.h>\n#include <stdlib.h>\n#include "hachage.h"\n\n';
  const ind = c => `#include <stdio.h>\n\nint indice(int cle, int taille)\n{\n${c}}\n`, li = c => H + `int valeur_dans_liste(Maillon *tete, int cle)\n{\n${c}}\n`, co = c => H + `void compter(Table *t, int cle)\n{\n${c}}\n`;
  const E = [
    ['01-idee', '#defi', 'code de départ', 'DEPART'], ['01-idee', '#defi', 'correction', 'CORR'],
    ['01-idee', '#defi', 'variante juste : double modulo', ind('    return (cle % taille + taille) % taille;\n')],
    ['01-idee', '#defi', 'valeur absolue du reste', ind('    int r = cle % taille;\n    if (r < 0) {\n        r = -r;\n    }\n    return r;\n')],
    ['01-idee', '#defi', 'ajoute taille si la clé est négative', ind('    if (cle < 0) {\n        return cle % taille + taille;\n    }\n    return cle % taille;\n')],
    ['01-idee', '#defi', 'FAUX : (cle + taille) % taille', ind('    return (cle + taille) % taille;\n')],
    ['01-idee', '#defi', 'FAUX : taille supposée égale à 7', ind('    int r = cle % 7;\n    if (r < 0) {\n        r = r + 7;\n    }\n    return r;\n')],
    ['03-chainage', '#defi', 'code de départ', 'DEPART'], ['03-chainage', '#defi', 'correction', 'CORR'],
    ['03-chainage', '#defi', 'variante juste : récursive', li('    if (tete == NULL) {\n        return ABSENT;\n    }\n    if (tete->cle == cle) {\n        return tete->valeur;\n    }\n    return valeur_dans_liste(tete->suivant, cle);\n')],
    ['03-chainage', '#defi', 'test NULL oublié', li('    Maillon *m = tete;\n    while (m->cle != cle) {\n        m = m->suivant;\n    }\n    return m->valeur;\n')],
    ['03-chainage', '#defi', 'dernier maillon oublié', li('    Maillon *m = tete;\n    while (m != NULL && m->suivant != NULL) {\n        if (m->cle == cle) {\n            return m->valeur;\n        }\n        m = m->suivant;\n    }\n    return ABSENT;\n')],
    ['03-chainage', '#defi', 'renvoie la clé', li('    Maillon *m = tete;\n    while (m != NULL) {\n        if (m->cle == cle) {\n            return m->cle;\n        }\n        m = m->suivant;\n    }\n    return ABSENT;\n')],
    ['03-chainage', '#defi', 'FAUX : suppose la liste triée', li('    Maillon *m = tete;\n    while (m != NULL && m->cle <= cle) {\n        if (m->cle == cle) {\n            return m->valeur;\n        }\n        m = m->suivant;\n    }\n    return ABSENT;\n')],
    ['06-bilan', '#defi', 'code de départ', 'DEPART'], ['06-bilan', '#defi', 'correction', 'CORR'],
    ['06-bilan', '#defi', 'ABSENT + 1', co('    inserer(t, cle, chercher(t, cle) + 1);\n')],
    ['06-bilan', '#defi', 'compare à 0', co('    int n = chercher(t, cle);\n    if (n == 0) {\n        inserer(t, cle, 1);\n    } else {\n        inserer(t, cle, n + 1);\n    }\n')],
    ['06-bilan', '#defi', 'compte par indice', co('    int h = hacher(cle);\n    int n = chercher(t, h);\n    if (n == ABSENT) {\n        inserer(t, h, 1);\n    } else {\n        inserer(t, h, n + 1);\n    }\n')],
    ['06-bilan', '#defi', 'ne met pas à jour une clé présente', co('    if (chercher(t, cle) == ABSENT) {\n        inserer(t, cle, 1);\n    }\n')],
    ['06-bilan', '#defi', 'FAUX : ne regarde que la case de départ', co('    int h = hacher(cle);\n    if (t->etats[h] == OCCUPE && t->cles[h] == cle) {\n        t->valeurs[h] = t->valeurs[h] + 1;\n    } else {\n        inserer(t, cle, 1);\n    }\n')]];
  let k = 0;
  for (const [pg, sel, nom, code] of E.filter(e => garde(e[0]))) {
    k++; await aller(pg); const id = await n.js(`document.querySelector('${sel}').closest('[data-etape]').id`); await n.js(`location.hash = '#${id}'`); await p(500);
    const src = code === 'DEPART' ? null : code === 'CORR' ? await n.js(`document.querySelector('${sel} .lx-correction pre').textContent`) : code;
    if (src !== null) await taper(`${sel} textarea`, src); await vider(sel); await cliquer(`document.querySelector('${sel} [data-a=check]')`);
    L(`${pg} ${sel} [${nom}] → ${await verdict(sel, 120)}`); await cap(`code-${pg}-${k}`);
  }
  if (garde('04-sondage')) for (const [nom, vs] of [['aucun appel', []], ['correction', [1, 2, 15]], ['variante 8, 1, 15', [8, 1, 15]], ['variante 9, 8, 15', [9, 8, 15]], ['clé négative -6, 2, 15', [-6, 2, 15]], ['15 en premier', [15, 1, 2]], ['une seule case occupée', [1, 15]], ['cases 1 à 3 occupées', [1, 2, 3, 15]], ['15 oubliée', [1, 2]], ['15 deux fois', [1, 15, 2, 15]]]) {
    await aller('04-sondage', '#defi'); for (const v of vs) { await saisir('#defi [data-v=c]', String(v)); await cliquer(`document.querySelector('#defi [data-n]')`); }
    await vider('#defi'); await cliquer(`document.querySelector('#defi [data-a=check]')`); L(`04-sondage #defi [${nom}] → ${await verdict('#defi', 30)} | table ${await dessin('#defi')}`); await cap(`code-04-${vs.join('_') || 'vide'}`);
  }
}
if (MODE === 'simu') {
  await libre();
  const q = s => n.js(`(document.querySelector('#code ${s}')?.innerText || '')`);
  const etat = async () => `${await dessin('#code')} || ligne ${net(await n.js(`[...document.querySelectorAll('#code .lx-line-on, #code [aria-current], #code .is-on')].map(e => e.innerText).join(' ')`)).slice(0, 60)} || ${net(await q('.lx-ws-explain')).slice(0, 210)} || console : ${net(await q('.lx-ws-console')).slice(-60)}`;
  const b = t => n.js(`(() => { const b = [...document.querySelectorAll('#code button')].find(b => ${t}.test(b.innerText)); if (!b || b.disabled || !b.offsetParent) return false; b.click(); return true; })()`);
  for (const [pg, caps] of [['01-idee', [2, 4]], ['02-fonctions', [3, 8]], ['04-sondage', [5, 9]], ['05-suppression', [6, 9]]].filter(e => garde(e[0]))) {
    await aller(pg, '#code'); L(`== ${pg}, pas à pas`); let i = 1;
    for (; i <= 60; i++) { if (!await b('/Pas à pas/')) break; await p(180); L(`  pas ${i} : ${await etat()}`); if (caps.includes(i)) { await n.js(`document.querySelector('#code').scrollIntoView()`); await cap(`y2-${pg}-pas${i}`); } } L(`  fin après ${i - 1} pas`);
  }
  const mod = async (pg, nom, f) => { if (!garde(pg)) return; await aller(pg, '#code'); const src = await n.js(`document.querySelector('#code textarea').value`), neuf = f(src); if (neuf === src) return L(`  [${nom}] REMPLACEMENT IMPOSSIBLE`);
    await taper('#code textarea', neuf); await b('/Exécuter/'); await p(300); await b('/fin/i'); let a = '', st = 0; for (let k = 0; k < 60 && st < 4; k++) { await p(600); const e = await etat(); st = e === a ? st + 1 : 0; a = e; }
    L(`  [${pg} — ${nom}] ${a} || message : ${net(await n.js(`[...document.querySelectorAll('#code .lx-verdict, #code [role=alert], #code .lx-ws-status')].map(e => e.innerText).join(' ')`)).slice(0, 260)}`); };
  const fin = s => t => t.replace(/\n    return 0;/, '\n' + s + '\n    return 0;');
  await mod('01-idee', 'hacher(-7) et hacher(-1), attendu 0 et 6', fin('    printf("%d\\n", hacher(-7));\n    printf("%d\\n", hacher(-1));'));
  await mod('02-fonctions', 'taille 5, attendu 0 cinq fois', s => s.replace('reduire(cle, 7)', 'reduire(cle, 5)'));
  await mod('02-fonctions', 'taille 11, attendu 10 9 8 7 6', s => s.replace('reduire(cle, 7)', 'reduire(cle, 11)'));
  await mod('04-sondage', '24 inséré avant les recherches, attendu 40 2 240 4', s => s.replace(/(    inserer\(&t, 4, 40\);[^\n]*\n)/, '$1    inserer(&t, 24, 240);\n'));
  await mod('04-sondage', 'initialiser supprimé', s => s.replace('    initialiser(&t);\n', ''));
  await mod('05-suppression', '10 et 4 supprimées, sondages(31), attendu 4', fin('    supprimer(&t, 10);\n    supprimer(&t, 4);\n    printf("%d\\n", sondages(&t, 31));'));
}
if (MODE === 'parcours') {   // profil neuf, souris et clavier seulement, toujours depuis la carte ; ni révision libre ni adresse directe
  const NIV = i => `[...document.querySelectorAll('nav[aria-label="Niveaux du cours"] button')].find(b => /^Niveau 0?${i},/.test(b.textContent))`;
  // choix du niveau par le focus dans la liste de la carte, puis clic de souris sur le bouton du panneau, une fois l'animation de la carte finie (voir exp15_carte.mjs)
  const choisir = async i => { await n.js(`${NIV(i)}.focus()`); await p(900); return cliquer(`document.querySelector('.ar-panel .ar-btn')`); };
  const carte = () => n.js(`[...document.querySelectorAll('nav[aria-label="Niveaux du cours"] button')].map(b => b.textContent).filter(s => /^Niveau/.test(s)).map(s => s.replace(/^Niveau (\\d+), .*, /, '$1:')).join(' ')`);
  await n.aller(B + 'index.html'); await p(1300); L('profil neuf : ' + await carte()); await cap('r-carte-neuve');
  const FAUX = { '02-fonctions': '2', '05-suppression': '2' }, BON = { '02-fonctions': '5', '05-suppression': '3' };
  for (const [i, pg] of P.entries()) {
    if (i < 5) { const c = await choisir(i + 2); await p(500); L(`niveau ${i + 2} avant réussite du ${i + 1} : bouton d'entrée ${c}, page ${await n.js('location.pathname.split("/").pop()')}`); if (!/index/.test(await n.js('location.href'))) { await n.aller(B + 'index.html'); await p(900); } }
    L(`niveau ${i + 1} : bouton d'entrée ${await choisir(i + 1)}`); for (let k = 0; k < 12 && /index/.test(await n.js('location.href')); k++) await p(250); await p(900);
    const vues = [await n.js('location.pathname.split("/").pop() + location.hash')];
    for (let k = 0; k < 9 && !await n.js(`!!document.querySelector('#defi')?.offsetParent`); k++) { const c = await cliquer(`[...document.querySelectorAll('a,button')].filter(a => a.offsetParent && /Suivant/.test(a.innerText)).pop()`); await p(400); vues.push(await n.js('location.hash') + (c === 'ok' ? '' : ' ' + c)); }
    L('  étapes : ' + vues.join(' → '));
    const repondre = async (bon) => {
      if (pg === '04-sondage') { await cliquer(bouton('#defi', 'Effacer')); for (const v of bon ? [1, 2, 15] : [15]) { await saisir('#defi [data-v=c]', String(v)); await cliquer(`document.querySelector('#defi [data-n]')`); } }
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
        const F = `[...document.querySelectorAll('#${s} svg[role=img]')].filter(e => !e.closest('.lx-vue-table') && e.getBoundingClientRect().width > 0)`, k = await n.js(`${F}.length`);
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
if (MODE === 'mobile') {   // 375 px : entrer par la carte, utiliser laboratoires, simulateur, question et défis
  await n.taille(375, 740); await n.aller(B + 'index.html'); await p(1500); await cap('m-carte'); L('entrée niveau 1 depuis la carte : ' + await cliquer(`document.querySelector('.ar-panel .ar-btn')`)); await p(3000); L('  page : ' + await n.js('location.pathname.split("/").pop()'));
  await libre(); const large = async nom => { L(`  ${nom} : page ${await n.js('document.documentElement.scrollWidth')} px`); await cap(`m-${nom}`); };
  for (const [pg, ch, op] of [['04-sondage', '10', 'Insérer'], ['05-suppression', '17', 'Supprimer']]) { await aller(pg, '#labo'); L(`${pg} labo : saisie ${await saisir('#labo [data-v=c]', ch)}, ${op} ${await cliquer(bouton('#labo', op))}`); await p(1800); L(`  → ${await dessin('#labo')} | ${await message()}`); await n.js(`document.querySelector('#labo .lx-vue-table').scrollIntoView({ block: 'center' })`); await p(200); await large(`labo-${pg}`); }
  for (const [pg, v] of [['02-fonctions', '5'], ['05-suppression', '3']]) { await aller(pg, '#defi'); L(`${pg} défi : saisie ${await saisir('#defi [name=r]', v)}`); await large(`defi-${pg}`); L(`  Valider ${await cliquer(`document.querySelector('#defi [data-a=check]')`)} → ${(await verdict('#defi', 24)).slice(0, 90)}`); }
  await aller('04-sondage', '#code'); L('ch. 4 simulateur : ' + await cliquer(bouton('#code', 'Pas à pas'))); for (let i = 0; i < 4; i++) { await cliquer(bouton('#code', 'Pas à pas')); await p(200); } L('  → ' + await dessin('#code')); await n.js(`document.querySelector('#code .lx-vue-table').scrollIntoView({ block: 'center' })`); await p(200); await large('simu-04');
  await aller('01-idee', '#defi'); await large('defi-01'); await aller('04-sondage', '#defi'); await large('defi-04');
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-${MODE}${LOT ? '-' + LOT.replace(/\W/g, '') : ''}.txt`, log.join('\n') + '\n');
