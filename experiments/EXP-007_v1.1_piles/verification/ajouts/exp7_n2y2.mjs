import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900);
const touche = async (key, code, kc) => { await n.cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: kc }); if (key === 'Enter') await n.cdp('Input.dispatchKeyEvent', { type: 'char', text: '\r' }); await n.cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: kc }); await p(150); };
const actif = () => n.js(`(() => { const e = document.activeElement; if (!e || e === document.body) return 'body'; const s = getComputedStyle(e); const vis = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none'; return e.tagName + ' « ' + (e.getAttribute('aria-label') || e.innerText || e.value || '').trim().replace(/\\s+/g,' ').slice(0, 40) + ' »' + (vis ? ' [focus visible]' : ' [FOCUS NON VISIBLE]'); })()`);
await n.aller(B + 'index.html'); await p(1200); await n.js(`document.querySelector('[data-a=libre]').click()`);
// ---- N2 : clavier sur l'accueil (carte)
await n.aller(B + 'index.html'); await p(1500);
L('== N2 accueil : 12 Tab'); for (let i = 1; i <= 12; i++) { await touche('Tab', 'Tab', 9); L(`  Tab ${i} : ${await actif()}`); }
// ---- N2 : chapitre
await n.aller(B + 'chapitres/02-tableau.html'); await p(1200);
L('== N2 chapitre 02 : Tab successifs'); let vu = [];
for (let i = 1; i <= 16; i++) { await touche('Tab', 'Tab', 9); const a = await actif(); vu.push(a); L(`  Tab ${i} : ${a}`); }
// Entrée sur l'onglet Code du bandeau
await n.js(`location.hash = '#representation'`); await p(400); await n.js(`document.activeElement.blur()`);
let trouve = false; for (let i = 0; i < 25 && !trouve; i++) { await touche('Tab', 'Tab', 9); trouve = /« Code|« 2 Code|Modifier le code/.test(await actif()); }
L(`  focus sur « Code » atteint au clavier : ${trouve} (${await actif()})`);
await touche('Enter', 'Enter', 13); await p(500); L(`  après Entrée : hash ${await n.js('location.hash')}, section visible : ${await n.js(`[...document.querySelectorAll('[data-etape]')].filter(s => s.offsetParent).map(s => s.id).join(',')`)}`);
writeFileSync(`${OUT}/n2-entree-code.png`, await n.image());
// Suivant / Précédent au clavier
await n.js(`location.hash = '#representation'`); await p(400);
await n.js(`[...document.querySelectorAll('a')].find(a => /Suivant/.test(a.innerText)).focus()`); L(`  focus : ${await actif()}`); await touche('Enter', 'Enter', 13); await p(500); L(`  Entrée sur « Suivant » → ${await n.js('location.hash')}`);
await n.js(`[...document.querySelectorAll('a')].find(a => /Précédent/.test(a.innerText) && a.offsetParent).focus()`); await touche('Enter', 'Enter', 13); await p(500); L(`  Entrée sur « Précédent » → ${await n.js('location.hash')}`);
L(`  lien Carte : ${await n.js(`[...document.querySelectorAll('a')].find(a => /Carte/.test(a.innerText))?.getAttribute('href')`)}`);
// ---- Y2 : pas à pas
const etat = () => n.js(`(() => { const w = document.querySelector('[data-etape]:not([hidden]) .lx-ws') || document.querySelector('.lx-ws'); const q = s => (w.querySelector(s)?.innerText || '').trim().replace(/\\s+/g, ' ');
  const lig = [...w.querySelectorAll('.lx-ws-code [class*=cur], .lx-ws-code [class*=active], .lx-ws-code [class*=is-], .lx-ws-code mark, .lx-ws-code [aria-current]')].map(e => (e.innerText||'').trim().slice(0, 50)).filter(Boolean)[0] || '?';
  return 'ligne « ' + lig + ' » | pile: ' + q('.lx-ws-stack').slice(0, 140) + ' | vue: ' + q('.lx-ws-viz').slice(0, 110) + ' | console: ' + q('.lx-ws-console').slice(-40) + ' | ' + q('.lx-ws-explain').slice(0, 110); })()`);
for (const [pg, sec, nb] of [['02-tableau', 'code', 14], ['04-appels', 'code', 16], ['05-algos', 'code', 12]]) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#${sec}'`); await p(800);
  L(`== Y2 ${pg} #${sec}`);
  for (let i = 1; i <= nb; i++) {
    await n.js(`[...document.querySelectorAll('#${sec} button')].find(b => /Pas à pas/.test(b.innerText)).click()`); await p(450);
    L(`  pas ${i} : ${await etat()}`);
    if (i === 4 || i === nb) writeFileSync(`${OUT}/y2-${pg}-pas${i}.png`, await n.image());
  }
}
// laboratoires
for (const [pg, ops] of [['01-lifo', ['Empiler', 'Empiler', 'Dépiler', 'Lire le sommet']], ['03-chainee', ['Empiler', 'Dépiler', 'Empiler', 'Tout libérer']]]) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#' + document.querySelector('[data-etape=labo]').id`); await p(800);
  L(`== Y2 laboratoire ${pg} : ${await n.js(`document.querySelector('[data-etape=labo]').innerText.replace(/\\s+/g,' ').slice(0,80)`)}`);
  let k = 0;
  for (const op of ops) {
    k++; const ok = await n.js(`(() => { const b = [...document.querySelectorAll('[data-etape=labo] button')].find(b => b.innerText.trim().startsWith('${op}')); if (!b) return false; b.click(); return true; })()`);
    await p(1200);
    L(`  ${op} (${ok ? 'cliqué' : 'BOUTON ABSENT'}) → ${(await n.js(`document.querySelector('[data-etape=labo]').innerText.replace(/\\s+/g,' ')`)).slice(-260)}`);
    writeFileSync(`${OUT}/y2-labo-${pg}-${k}.png`, await n.image());
  }
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-n2-y2.txt`, log.join('\n'));
