// AJOUT ÉVALUATEUR : pas à pas des simulateurs (Y2), laboratoires (L1, L2), clavier (N2), vue de l'arbre.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
const etat = (sel) => n.js(`(() => { const w = document.querySelector('${sel}'); const q = s => (w.querySelector(s)?.innerText || '').trim().replace(/\\s+/g, ' ');
  const svg = w.querySelector('.lx-arbre-vue svg'); return q('.lx-ws-viz').slice(0, 160) + ' || arbre: ' + (svg ? svg.getAttribute('aria-label') : '-') + ' || ' + q('.lx-ws-explain').slice(0, 160) + ' || console: ' + q('.lx-ws-console').slice(-50); })()`);
const pasApas = `(() => { const b = [...document.querySelectorAll('#code button')].find(b => /Pas à pas/.test(b.innerText)); if (!b || b.disabled) return false; b.click(); return true; })()`;
for (const [pg, nb, cap] of [['01-definition', 16, [8, 16]], ['02-recherche', 40, [20, 40]], ['04-parcours', 40, [25, 40]], ['05-suppression', 60, [30, 60]], ['06-final', 40, [20, 40]]]) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#code'`); await p(800);
  L(`== Y2 ${pg}`); let i = 1;
  for (; i <= nb; i++) { if (!await n.js(pasApas)) { L(`  fin au pas ${i - 1}`); break; } await p(350); if (i % 4 === 0 || i <= 3 || cap.includes(i)) L(`  pas ${i} : ${await etat('#code')}`); if (cap.includes(i)) { await n.js(`document.querySelector('#code').scrollIntoView()`); writeFileSync(`${OUT}/y2-${pg}-pas${i}.png`, await n.image()); } }
  await n.js(`[...document.querySelectorAll('#code button')].find(b => /fin/i.test(b.innerText))?.click()`); await p(2500);
  L(`  fin : ${await etat('#code')}`);
}
const labo = async (pg, ops) => {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#labo'`); await p(900);
  L(`== labo ${pg} : boutons ${await n.js(`[...document.querySelectorAll('#labo button')].map(b => b.innerText.trim().replace(/\\s+/g,' ')).filter(Boolean).join(' | ')`)}`);
  for (const [op, v] of ops) {
    if (v !== null) await n.js(`(() => { const i = document.querySelector('#labo [data-v=v], #labo input[type=number]'); i.value = ${v}; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); })()`);
    await n.js(`[...document.querySelectorAll('#labo button')].find(b => b.innerText.trim().startsWith(${JSON.stringify(op)})).click()`);
    await n.js(`[...document.querySelectorAll('#labo button')].find(b => /fin/i.test(b.innerText) && !b.disabled)?.click()`); await p(2500);
    const r = await n.js(`(() => { const w = document.querySelector('#labo'); const svg = w.querySelector('.lx-arbre-vue svg'); return 'arbre: ' + (svg ? svg.getAttribute('aria-label') : '-') + ' || ' + w.innerText.replace(/\\s+/g, ' ').match(/(Racine.{0,60})/)?.[1] + ' || ' + (w.querySelector('.lx-ws-explain, [class*=explain], [aria-live]')?.innerText || '').replace(/\\s+/g, ' ').slice(0, 260); })()`);
    L(`  ${op} ${v ?? ''} → ${r}`);
  }
  await n.js(`document.querySelector('#labo').scrollIntoView()`); writeFileSync(`${OUT}/labo-${pg}.png`, await n.image());
};
await labo('02-recherche', [['Chercher', 7], ['Chercher', 5], ['Chercher', 20], ['Minimum', null], ['Maximum', null]]);
await labo('03-insertion', [['Insérer', 8], ['Insérer', 3], ['Insérer', 10], ['Insérer', 3], ['Insérer', 6], ['Afficher', null], ['Tout', null], ['Insérer', 1]]);
await labo('05-suppression', [['Supprimer', 3], ['Supprimer', 1], ['Supprimer', 14], ['Supprimer', 42], ['Supprimer', 8], ['Afficher', null], ['Insérer', 5]]);
// exercice interactif ch. 3 : suite d'appels
await n.aller(B + 'chapitres/03-insertion.html'); await p(1000); await n.js(`document.querySelector('#exo-ordre').scrollIntoView()`); await p(500);
L('== exo-ordre : ' + (await n.js(`document.querySelector('#exo-ordre').innerText.replace(/\\s+/g, ' ').slice(0, 300)`)));
// N2 clavier
await n.aller(B + 'chapitres/02-recherche.html'); await p(1200);
const touche = async (key, code, kc) => { await n.cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: kc }); if (key === 'Enter') await n.cdp('Input.dispatchKeyEvent', { type: 'char', text: '\r' }); await n.cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: kc }); await p(150); };
const actif = () => n.js(`(() => { const e = document.activeElement; if (!e || e === document.body) return 'body'; const s = getComputedStyle(e); const vis = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none'; return e.tagName + ' « ' + (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\\s+/g,' ').slice(0, 40) + ' »' + (vis ? '' : ' [FOCUS NON VISIBLE]'); })()`);
L('== N2 ch. 02 : Tab'); for (let i = 1; i <= 14; i++) { await touche('Tab', 'Tab', 9); L(`  Tab ${i} : ${await actif()}`); }
await n.js(`[...document.querySelectorAll('a')].find(a => /Suivant/.test(a.innerText) && a.offsetParent)?.focus()`); await touche('Enter', 'Enter', 13); await p(400); L(`  Entrée sur Suivant → ${await n.js('location.hash')}`);
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-n2-y2.txt`, log.join('\n'));
