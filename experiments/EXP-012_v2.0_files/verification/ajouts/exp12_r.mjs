// AJOUT ÉVALUATEUR : parcours guidé sur un profil neuf (R1, R2). Avant chaque défi, on vérifie que le niveau suivant est verrouillé et que sa page ne s'ouvre pas en mode guidé ;
// puis le défi reçoit sa bonne réponse, saisie dans l'interface (champ, boutons ou éditeur), et on relit la carte.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { mkdtempSync, writeFileSync } from 'fs'; import { join } from 'path'; import { tmpdir } from 'os';
const [,, B, OUT] = process.argv; const prof = mkdtempSync(join(tmpdir(), 'exp12-r-')); const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const carte = n => n.js(`[...document.querySelectorAll('button')].map(b => b.getAttribute('aria-label') || b.innerText).filter(s => /^Niveau/.test(s)).map(s => s.replace(/^Niveau (\\d+), .*, /, '$1:')).join(' ')`);
let n = await ouvrir(prof); await n.taille(1280, 900);
await n.aller(B + 'index.html'); await p(1500); L('profil neuf : ' + await carte(n)); writeFileSync(`${OUT}/r-carte-neuve.png`, await n.image());
const pages = ['01-intuition', '02-circulaire', '03-operations', '04-abstrait', '05-chainee', '06-final'];
for (const [i, pg] of pages.entries()) {
  if (i < 5) { await n.aller(B + `chapitres/${pages[i + 1]}.html`); await p(1300); L(`${pages[i + 1]} ouvert par son adresse avant le défi ${pg} : « ${(await n.js(`document.body.innerText`)).replace(/\s+/g, ' ').slice(0, 160)} »`); }
  await n.aller(B + `chapitres/${pg}.html`); await p(1300);
  L(`${pg} : onglets ${(await n.js(`[...document.querySelectorAll('header a, header button, nav a, nav button')].map(e => e.innerText.trim().replace(/\\s+/g, ' ')).filter(Boolean).join(' | ')`))}`);
  for (const id of await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id)`)) { await n.js(`location.hash = '#${id}'`); await p(350); }
  if (pg === '01-intuition') await n.js(`(() => { const i = document.querySelector('#defi [name=r]'); i.focus(); i.value = '1'; i.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  else if (pg === '02-circulaire') { const b = t => `[...document.querySelectorAll('#defi button')].find(b => b.innerText.trim().startsWith('${t}')).click()`; for (const c of 'DDDDDDEEE') { await n.js(b(c === 'D' ? 'defiler' : 'enfiler')); await p(150); } }
  else await n.js(`(() => { const t = document.querySelector('#defi textarea'); const dep = t.value.match(/^(#include[^\\n]*\\n)+/)?.[0] || ''; const c = document.querySelector('#defi details pre, #defi .lx-correction pre').textContent; t.value = c.includes('#include') ? c : dep + '\\n' + c; t.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  await n.js(`document.querySelector('#defi [data-a=check]').click()`);
  let v = ''; for (let k = 0; k < 60 && !v; k++) { await p(500); v = await n.js(`document.querySelector('#defi .lx-verdict')?.innerText.trim() || ''`); }
  await p(3000);
  const ecran = await n.js(`(document.body.innerText.match(/(Niveau \\d+|Défi final)[^\\n]{0,40}accompli[^\\n]*/) || [''])[0]`);
  const suite = await n.js(`[...document.querySelectorAll('.lx-win a, .lx-win button')].map(e => e.innerText.trim()).filter(Boolean).join(' | ')`);
  L(`  verdict : ${v.replace(/\s+/g, ' ').slice(0, 70)} | écran : ${ecran} | boutons : ${suite}`);
  if (i === 0 || i === 5) writeFileSync(`${OUT}/r-fin-niveau-${i + 1}.png`, await n.image());
  await n.aller(B + 'index.html'); await p(1200); L('  carte : ' + await carte(n));
}
writeFileSync(`${OUT}/r-parcours-carte-fin.png`, await n.image());
await n.fermer(true);
n = await ouvrir(prof); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1500);
L('après fermeture et réouverture : ' + await carte(n));
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-parcours.txt`, log.join('\n'));
