// AJOUT ÉVALUATEUR : laboratoires d'EXP-012 rejoués opération par opération (L1, L2, Y2).
// Chaque lecture donne la vue dessinée (aria-label des SVG de la vue), l'état textuel (tableau d'état + paragraphes de la vue) et le message.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(300);
const lire = () => n.js(`(() => { const w = document.querySelector('#labo'); const t = w.innerText;
  const vue = [...w.querySelectorAll('svg[role=img]')].map(e => e.getAttribute('aria-label')).join(' / ');
  const etat = (t.split('Réinitialiser')[1] || '').split('PROGRAMME EXÉCUTÉ')[0].replace(/\\s+/g, ' ').trim();
  return 'vue: ' + vue + ' || texte: ' + etat; })()`);
async function op(t, v) {
  if (v !== null) await n.js(`(() => { const i = document.querySelector('#labo input'); i.value = ${v}; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); })()`);
  await n.js(`[...document.querySelectorAll('#labo button')].find(b => b.innerText.trim().startsWith(${JSON.stringify(t)})).click()`); await p(1500);
  L(`  ${t} ${v ?? ''} → ${await lire()}`);
}
async function labo(pg, ops) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1500); await n.js(`location.hash = '#labo'`); await p(900);
  L(`== labo ${pg}, au départ : ${await lire()}`);
  for (const [t, v, shot] of ops) { await op(t, v); if (shot) { await n.js(`document.querySelector('#labo').scrollIntoView()`); await p(300); writeFileSync(`${OUT}/labo-${pg}-${shot}.png`, await n.image()); } }
}
const E = (k, v) => ['Enfiler', v, k || null], D = k => ['Défiler', null, k], P = k => ['Lire le premier', null, k];
await labo('01-intuition', [E(0, 1), P(), D(), P(), D(), ['Est vide ?', null], P('un-element'), D(), ['Est vide ?', null], D(0, 'vide-refus'), P('vide-premier'), ['Réinitialiser', null],
  ...[1, 2, 3, 4, 5, 6].map(v => E(0, v)), E('pleine-refus', 9)]);
await labo('02-circulaire', [D(), D(), D('trois-defiles'), ...[10, 11, 12, 13, 14].map(v => E(0, v)), E('tour-case0', 15), E(0, 16), E('pleine', 17), E('pleine-refus', 18), ['Réinitialiser', null],
  D(), D(), D(), D('vide-refus')]);
await labo('05-chainee', [E('deux', 7), E(0, 9), D(), D(), D('vide'), D('vide-refus'), E('reenfile', 5), P(), ['Réinitialiser', null], P(), D(), P('vide-premier')]);
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-labo.txt`, log.join('\n'));
