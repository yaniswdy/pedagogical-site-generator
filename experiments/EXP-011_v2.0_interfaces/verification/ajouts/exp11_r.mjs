// AJOUT ÉVALUATEUR : parcours guidé sur un profil neuf (R1, R2) ; chaque défi reçoit la bonne réponse de sa correction.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { mkdtempSync, writeFileSync } from 'fs'; import { join } from 'path'; import { tmpdir } from 'os';
const [,, B, OUT] = process.argv; const prof = mkdtempSync(join(tmpdir(), 'exp11-r-')); const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const carte = n => n.js(`[...document.querySelectorAll('button')].map(b => b.getAttribute('aria-label') || b.innerText).filter(s => /^Niveau/.test(s)).map(s => s.replace(/^Niveau (\\d+), .*, /, '$1:')).join(' ')`);
let n = await ouvrir(prof); await n.taille(1280, 900);
await n.aller(B + 'index.html'); await p(1500); L('profil neuf : ' + await carte(n));
const pages = ['01-utiliser', '02-entete', '03-contrat', '04-client', '05-opaque', '06-implementations'];
for (const pg of pages) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1300);
  L(`${pg} : ouvert sur « ${await n.js(`(document.querySelector('main h1, h1')?.innerText || '').trim()`)} », défi visible ${await n.js(`!!document.querySelector('#defi') && !!document.querySelector('#defi').offsetParent`)}`);
  for (const id of await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id)`)) { await n.js(`location.hash = '#${id}'`); await p(350); }
  if (pg === '01-utiliser') {
    await n.js(`(() => { const D = () => [...document.querySelectorAll('#defi button')].find(b => b.innerText.startsWith('pile_depiler')); const E = v => { const i = document.querySelector('#defi input'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); [...document.querySelectorAll('#defi button')].find(b => b.innerText.startsWith('pile_empiler')).click(); }; D().click(); D().click(); E(6); E(8); })()`);
  } else if (pg === '02-entete' || pg === '05-opaque') {
    L(`  champs de réponse [name=r] : ${await n.js(`document.querySelectorAll('#defi [name=r]').length`)} ; tout champ de saisie dans le défi : ${await n.js(`document.querySelectorAll('#defi input, #defi textarea, #defi select').length`)}`);
    await n.js(`(() => { const i = document.querySelector('#defi [name=r]'); if (i) { i.value = '3'; i.dispatchEvent(new Event('input', { bubbles: true })); } })()`);
  } else {
    await n.js(`(() => { const t = document.querySelector('#defi textarea'); t.value = document.querySelector('#defi .lx-correction pre').textContent; t.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  }
  await n.js(`document.querySelector('#defi [data-a=check]').click()`);
  let v = ''; for (let i = 0; i < 60 && !v; i++) { await p(500); v = await n.js(`document.querySelector('#defi .lx-verdict')?.innerText.trim() || ''`); }
  await p(3000);
  const ecran = await n.js(`document.body.innerText.match(/(Niveau \\d+|Défi final) accompli/)?.[0] || ''`);
  L(`  verdict : ${v.replace(/\s+/g, ' ').slice(0, 90)} | ${ecran}`);
  if (pg === '02-entete') writeFileSync(`${OUT}/r-defi-02-sans-champ.png`, await n.image());
  await n.aller(B + 'index.html'); await p(1200); L('  carte : ' + await carte(n));
}
writeFileSync(`${OUT}/r-parcours-carte-fin.png`, await n.image());
await n.fermer(true);
n = await ouvrir(prof); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1500);
L('après fermeture et réouverture : ' + await carte(n));
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-parcours.txt`, log.join('\n'));
