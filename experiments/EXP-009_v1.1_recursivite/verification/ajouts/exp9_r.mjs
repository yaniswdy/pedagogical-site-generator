import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { mkdtempSync, writeFileSync } from 'fs'; import { join } from 'path'; import { tmpdir } from 'os';
const [,, B, OUT] = process.argv; const prof = mkdtempSync(join(tmpdir(), 'exp9-r-')); const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const carte = (n) => n.js(`[...document.querySelectorAll('button')].map(b => b.getAttribute('aria-label') || b.innerText).filter(s => /^Niveau/.test(s)).map(s => s.replace(/^Niveau (\\d+), .*, /, '$1:')).join(' ')`);
let n = await ouvrir(prof); await n.taille(1280, 900);
await n.aller(B + 'index.html'); await p(1500); L('profil neuf : ' + await carte(n));
const Q = { '02-pile': '3210123', '04-multiple': '15' };
for (const pg of ['01-principe', '02-pile', '03-terminaison', '04-multiple', '05-terminale', '06-listes']) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000);
  for (const id of await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id)`)) { await n.js(`location.hash = '#${id}'`); await p(400); }
  if (Q[pg]) await n.js(`(() => { const i = document.querySelector('#defi input[name=r]'); i.value = '${Q[pg]}'; i.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  else await n.js(`(() => { const t = document.querySelector('#defi textarea'); t.value = document.querySelector('#defi .lx-correction pre').textContent; t.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  await n.js(`document.querySelector('#defi [data-a=check]').click()`);
  let v = ''; for (let i = 0; i < 60 && !v; i++) { await p(500); v = await n.js(`document.querySelector('#defi .lx-verdict')?.innerText.trim() || ''`); }
  await p(3000);
  const ecran = (await n.js(`document.body.innerText.match(/(Niveau \\d+|Défi final) accompli/)?.[0] || ''`));
  const suite = (await n.js(`document.body.innerText.match(/Niveau \\d+ débloqué[^\\n]*/)?.[0] || ''`));
  L(`${pg} : ${v.replace(/\s+/g, ' ').slice(0, 40)} | ${ecran} | ${suite}`);
  if (pg === '06-final') writeFileSync(`${OUT}/r-parcours-final.png`, await n.image());
  await n.aller(B + 'index.html'); await p(1200); L('  carte : ' + await carte(n));
}
writeFileSync(`${OUT}/r-parcours-carte-fin.png`, await n.image());
await n.fermer(true);
n = await ouvrir(prof); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1500);
L('après fermeture et réouverture : ' + await carte(n));
await n.js(`document.querySelector('[data-a=reset], [data-a=reinit], button[aria-label*=initialiser]')?.click()`);
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-parcours.txt`, log.join('\n'));
