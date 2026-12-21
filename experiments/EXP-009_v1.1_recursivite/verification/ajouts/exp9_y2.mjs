import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
// N2 clavier ch. 4
await n.aller(B + 'chapitres/04-multiple.html'); await p(1200);
const touche = async (key, code, kc) => { await n.cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: kc }); if (key === 'Enter') await n.cdp('Input.dispatchKeyEvent', { type: 'char', text: '\r' }); await n.cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: kc }); await p(150); };
const actif = () => n.js(`(() => { const e = document.activeElement; if (!e || e === document.body) return 'body'; const s = getComputedStyle(e); const vis = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none'; return e.tagName + ' « ' + (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\\s+/g,' ').slice(0, 40) + ' »' + (vis ? '' : ' [FOCUS NON VISIBLE]'); })()`);
L('== N2 ch. 04 : Tab'); for (let i = 1; i <= 14; i++) { await touche('Tab', 'Tab', 9); L(`  Tab ${i} : ${await actif()}`); }
await n.js(`[...document.querySelectorAll('a')].find(a => /Suivant/.test(a.innerText) && a.offsetParent).focus()`); await touche('Enter', 'Enter', 13); await p(400); L(`  Entrée sur Suivant → ${await n.js('location.hash')}`);
await n.js(`[...document.querySelectorAll('a')].find(a => /Précédent/.test(a.innerText) && a.offsetParent).focus()`); await touche('Enter', 'Enter', 13); await p(400); L(`  Entrée sur Précédent → ${await n.js('location.hash')}`);
// Y2 simulateurs
const etat = (sel) => n.js(`(() => { const w = document.querySelector('${sel}'); const q = s => (w.querySelector(s)?.innerText || '').trim().replace(/\\s+/g, ' ');
  const lig = w.querySelector('.lx-ws-code [class*=cur], .lx-ws-code [class*=active], .lx-ws-code mark')?.innerText?.trim().slice(0, 40) || '';
  return q('.lx-ws-viz').slice(0, 170) + ' || ' + q('.lx-ws-explain').slice(0, 140) + ' || console: ' + q('.lx-ws-console').slice(-40); })()`);
for (const [pg, nb] of [['01-principe', 12], ['03-terminaison', 12], ['04-multiple', 18], ['05-terminale', 14], ['06-listes', 18]]) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#code'`); await p(800);
  L(`== Y2 ${pg}`);
  for (let i = 1; i <= nb; i++) {
    await n.js(`[...document.querySelectorAll('#code button')].find(b => /Pas à pas/.test(b.innerText)).click()`); await p(450);
    L(`  pas ${i} : ${await etat('#code')}`);
    if (i === 6 || i === nb) writeFileSync(`${OUT}/y2-${pg}-pas${i}.png`, await n.image());
  }
}
// laboratoire ch. 2
await n.aller(B + 'chapitres/02-pile.html'); await p(1000); await n.js(`location.hash = '#labo'`); await p(800);
L('== labo 02 : ' + await n.js(`[...document.querySelectorAll('#labo button')].map(b => b.innerText.trim().replace(/\\s+/g,' ')).filter(Boolean).join(' | ')`));
await n.js(`(() => { const i = document.querySelector('#labo [data-v=n]'); i.value = 3; i.dispatchEvent(new Event('input', { bubbles: true })); })()`);
await n.js(`[...document.querySelectorAll('#labo button')].find(b => b.innerText.trim().startsWith('Factorielle')).click()`); await p(800);
for (let i = 1; i <= 12; i++) {
  const ok = await n.js(`(() => { const b = [...document.querySelectorAll('#labo button')].find(b => /Étape suivante/.test(b.innerText)); if (!b || b.disabled) return false; b.click(); return true; })()`);
  await p(600); L(`  étape ${i} (${ok ? 'cliqué' : 'bouton inactif'}) : ${(await n.js(`document.querySelector('#labo').innerText.replace(/\\s+/g,' ')`)).replace(/^.*?PILE/, 'PILE').slice(0, 260)}`);
  if (i === 4 || i === 12) writeFileSync(`${OUT}/y2-labo-02-etape${i}.png`, await n.image());
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-n2-y2.txt`, log.join('\n'));
