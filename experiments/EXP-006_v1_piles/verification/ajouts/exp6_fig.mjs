import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, BASE, OUT, W] = process.argv;
const n = await ouvrir(); await n.taille(+W, 900); const log = [];
for (const pg of ['01-lifo', '02-tableau', '03-limites', '04-usages', '05-chainee', '06-final']) {
  await n.aller(BASE + 'chapitres/' + pg + '.html'); await new Promise(r => setTimeout(r, 500));
  const k = await n.js('document.querySelectorAll("svg").length');
  for (let i = 0; i < k; i++) {
    const info = await n.js(`(() => { const s = document.querySelectorAll('svg')[${i}]; s.scrollIntoView(); const r = s.getBoundingClientRect();
      const t = [...s.querySelectorAll('text')]; const inv = t.filter(e => getComputedStyle(e).fill === 'rgb(0, 0, 0)').length;
      return Math.round(r.width) + 'x' + Math.round(r.height) + ', textes ' + t.length + ', remplissage noir ' + inv + ', rects noirs ' + [...s.querySelectorAll('rect')].filter(e => getComputedStyle(e).fill === 'rgb(0, 0, 0)').length + '/' + s.querySelectorAll('rect').length; })()`);
    log.push(`${W}px ${pg} figure ${i + 1} : ${info}`);
    writeFileSync(`${OUT}/brut-fig-${W}-${pg}-${i + 1}.png`, await n.image());
  }
}
await n.fermer(); console.log(log.join('\n'));
