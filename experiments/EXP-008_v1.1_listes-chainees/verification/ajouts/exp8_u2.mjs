import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync, appendFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = [];
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
await n.taille(375, 812);
for (const pg of ['01-cellule', '02-parcours', '03-insertion', '04-suppression', '05-variantes', '06-final']) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000);
  for (const id of await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id)`)) {
    await n.js(`location.hash = '#${id}'`); await p(500);
    const w = await n.js(`document.documentElement.scrollWidth`);
    let cause = '';
    if (w > 376) { cause = await n.js(`[...document.querySelectorAll('[data-etape]:not([hidden]) p > code, [data-etape]:not([hidden]) li > code')].filter(c => c.offsetParent && c.getBoundingClientRect().right > 376).map(c => c.innerText).slice(0, 3).join(' ; ')`); writeFileSync(`${OUT}/u2-375-${pg}-${id}.png`, await n.image()); }
    log.push(`${pg} #${id} : ${w} px${w > 376 ? ' DÉBORDE — ' + cause : ''}`);
  }
}
await n.fermer(); console.log(log.join('\n')); writeFileSync(`${OUT}/journal-u2-375.txt`, log.join('\n'));
