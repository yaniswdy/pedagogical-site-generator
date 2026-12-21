// AJOUT ÉVALUATEUR : état affiché par le laboratoire du ch. 5 pendant l'animation d'une opération (relevé toutes les 150 ms).
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
await n.aller(B + 'chapitres/05-suppression.html'); await p(1200); await n.js(`location.hash = '#labo'`); await p(900);
await n.js(`[...document.querySelectorAll('#labo button')].find(b => b.innerText.trim().startsWith('Supprimer')).click()`);
let prec = '', k = 0;
for (let t = 0; t < 6000; t += 150) {
  const s = await n.js(`(() => { const w = document.querySelector('#labo'); const svg = w.querySelector('.lx-arbre-vue svg'); return (svg ? svg.getAttribute('aria-label') : 'vide') + ' | ' + (w.querySelector('.lx-retour, [aria-live]')?.innerText || '').replace(/\\s+/g, ' ').slice(0, 120); })()`);
  if (s !== prec) { L(`${t} ms : ${s}`); prec = s; if (k++ < 3) writeFileSync(`${OUT}/labo-05-anim-${k}.png`, await n.image()); }
  await p(150);
}
await n.fermer(); writeFileSync(`${OUT}/journal-labo-animation.txt`, log.join('\n'));
