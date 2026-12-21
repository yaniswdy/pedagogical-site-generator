import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900);
const verdict = async () => { for (let i = 0; i < 30; i++) { const v = await n.js(`document.querySelector('#defi .lx-verdict')?.innerText.trim() || ''`); if (v) return v.replace(/\s+/g, ' ').slice(0, 230); await p(300); } return '(aucun verdict)'; };
// R : parcours neuf, défis-questions (boutons radio), déblocage
await n.aller(B + 'index.html'); await p(1200);
for (const [pg, faux, bon, suite] of [['01-cellule', '1 2 3', '1 3 2', '02-parcours'], ['05-variantes', 'a', 'c', '06-final']]) {
  if (pg === '05-variantes') { await n.aller(B + 'index.html'); await p(800); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300); }
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#defi'`); await p(800);
  for (const v of [faux, bon]) {
    await n.js(`(() => { const r = [...document.querySelectorAll('#defi input[type=radio]')].find(r => r.value === '${v}'); r.click(); })()`);
    await n.js(`document.querySelector('#defi [data-a=check]').click()`); await p(600);
    L(`${pg} réponse « ${v} » → ${await verdict()}`);
    writeFileSync(`${OUT}/r-${pg}-${v.replace(/ /g, '')}.png`, await n.image());
  }
  await n.aller(B + `chapitres/${suite}.html`); await p(1000);
  L(`  puis ${suite} : ${await n.js(`[...document.querySelectorAll('a,li')].find(e => /Défi/.test(e.innerText))?.innerText.replace(/\\s+/g,' ').trim()`)}`);
}
// N2 clavier sur un chapitre
await n.aller(B + 'chapitres/03-insertion.html'); await p(1200);
const touche = async (key, code, kc) => { await n.cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: kc }); if (key === 'Enter') await n.cdp('Input.dispatchKeyEvent', { type: 'char', text: '\r' }); await n.cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: kc }); await p(150); };
const actif = () => n.js(`(() => { const e = document.activeElement; if (!e || e === document.body) return 'body'; const s = getComputedStyle(e); const vis = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none'; return e.tagName + ' « ' + (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\\s+/g,' ').slice(0, 40) + ' »' + (vis ? '' : ' [FOCUS NON VISIBLE]'); })()`);
L('== N2 ch. 03 : Tab'); for (let i = 1; i <= 14; i++) { await touche('Tab', 'Tab', 9); L(`  Tab ${i} : ${await actif()}`); }
await n.js(`[...document.querySelectorAll('a')].find(a => /Suivant/.test(a.innerText) && a.offsetParent).focus()`); const h0 = await n.js('location.hash'); await touche('Enter', 'Enter', 13); await p(400); L(`  Entrée sur Suivant : ${h0 || '(début)'} → ${await n.js('location.hash')}`);
// U2 : détail des débordements à 375 px
await n.taille(375, 812);
for (const pg of ['02-parcours', '03-insertion', '04-suppression', '05-variantes', '06-final']) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1200);
  const d = await n.js(`(() => { const W = document.documentElement.clientWidth; const out = []; for (const e of document.querySelectorAll('main *, header *')) { const r = e.getBoundingClientRect(); if (r.right > W + 1 && r.width > 0 && e.offsetParent) { let a = e, scr = false; while (a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') { scr = true; break; } } if (!scr) out.push(e.tagName + '.' + e.className + ' →' + Math.round(r.right) + ' « ' + (e.innerText || '').trim().slice(0, 40) + ' »'); } } return 'défile horizontalement : ' + (document.documentElement.scrollWidth > W) + ' (' + document.documentElement.scrollWidth + ') ; ' + out.slice(0, 6).join(' | '); })()`);
  L(`375 ${pg} : ${d}`);
  writeFileSync(`${OUT}/u2-375-${pg}.png`, await n.image());
}
await n.taille(1280, 900);
// Y2 : pas à pas des 4 simulateurs
const etat = () => n.js(`(() => { const w = document.querySelector('#code .lx-ws'); const q = s => (w.querySelector(s)?.innerText || '').trim().replace(/\\s+/g, ' ');
  return q('.lx-ws-viz').slice(0, 150) + ' || ' + q('.lx-ws-explain').slice(0, 150) + ' || console: ' + q('.lx-ws-console').slice(-50); })()`);
for (const [pg, nb] of [['01-cellule', 12], ['02-parcours', 14], ['03-insertion', 12], ['04-suppression', 16]]) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#code'`); await p(800);
  L(`== Y2 ${pg}`);
  for (let i = 1; i <= nb; i++) {
    await n.js(`[...document.querySelectorAll('#code button')].find(b => /Pas à pas/.test(b.innerText)).click()`); await p(450);
    L(`  pas ${i} : ${await etat()}`);
    if (i === 6 || i === nb) writeFileSync(`${OUT}/y2-${pg}-pas${i}.png`, await n.image());
  }
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-r2.txt`, log.join('\n'));
