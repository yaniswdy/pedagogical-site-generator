import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
for (const [pg, reps] of [['02-pile', ['3210', '3210321', '42', '3210123']], ['04-multiple', ['8', '14', '15']]]) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#defi'`); await p(800);
  for (const v of reps) {
    await n.js(`(() => { const i = document.querySelector('#defi input[name=r]'); i.value = '${v}'; i.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    await n.js(`document.querySelector('#defi .lx-verdict').innerHTML = ''`);
    await n.js(`document.querySelector('#defi [data-a=check]').click()`);
    let r = ''; for (let i = 0; i < 60 && !r; i++) { await p(500); r = await n.js(`document.querySelector('#defi .lx-verdict')?.innerText.trim() || ''`); }
    L(`${pg} « ${v} » → ${r.replace(/\s+/g, ' ').slice(0, 230)}`);
    writeFileSync(`${OUT}/q-${pg}-${v}.png`, await n.image());
  }
}
await n.fermer(); writeFileSync(`${OUT}/journal-questions.txt`, log.join('\n'));
