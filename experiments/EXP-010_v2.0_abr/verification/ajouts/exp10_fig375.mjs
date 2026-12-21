// AJOUT ÉVALUATEUR : figures à 375 px (D3, U2), captures et mesure de chaque figure.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(375, 812); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
for (const pg of ['01-definition', '02-recherche', '03-insertion', '04-parcours', '05-suppression', '06-final']) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000);
  const secs = await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id)`);
  for (const s of secs) {
    await n.js(`location.hash = '#${s}'`); await p(400);
    const k = await n.js(`document.querySelectorAll('#${s} figure svg, #${s} .lx-figure svg').length`);
    for (let i = 0; i < k; i++) {
      const r = await n.js(`(() => { const g = document.querySelectorAll('#${s} figure svg, #${s} .lx-figure svg')[${i}]; g.scrollIntoView({ block: 'center' }); const b = g.getBoundingClientRect(); const t = [...g.querySelectorAll('text')].map(x => parseFloat(getComputedStyle(x).fontSize) * b.width / (g.viewBox.baseVal.width || b.width)); return { l: Math.round(b.width), h: Math.round(b.height), page: document.documentElement.scrollWidth, police_min: Math.round(Math.min(...t) * 10) / 10 }; })()`);
      await p(200); L(`${pg} #${s} figure ${i + 1} : ${JSON.stringify(r)}`); writeFileSync(`${OUT}/fig375-${pg}-${s}-${i + 1}.png`, await n.image());
    }
  }
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-fig375.txt`, log.join('\n'));
