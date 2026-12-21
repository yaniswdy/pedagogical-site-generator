import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
for (const [pg, ops] of [['03-insertion', ['Insérer en tête', 'Insérer en queue', 'Insérer en tête', 'Afficher']], ['04-suppression', ['Supprimer la valeur', 'Supprimer la tête', 'Supprimer la tête', 'Supprimer la tête', 'Supprimer la tête', 'Tout libérer']]]) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#labo'`); await p(800);
  L(`== ${pg} : boutons ${await n.js(`[...document.querySelectorAll('#labo button')].map(b => b.innerText.trim()).filter(Boolean).join(' | ')`)} ; champs ${await n.js(`[...document.querySelectorAll('#labo input')].map(i => i.type + '=' + i.value).join(' ')`)}`);
  let k = 0;
  for (const op of ops) {
    k++; const ok = await n.js(`(() => { const b = [...document.querySelectorAll('#labo button')].find(b => b.innerText.trim().startsWith('${op}')); if (!b) return false; b.click(); return true; })()`);
    await p(1800);
    L(`  ${op} (${ok ? 'cliqué' : 'ABSENT'}) → ${(await n.js(`document.querySelector('#labo').innerText.replace(/\\s+/g,' ')`)).replace(/.*CELLULES EN MÉMOIRE/, 'CELLULES').slice(0, 330)}`);
    writeFileSync(`${OUT}/l-labo-${pg}-${k}.png`, await n.image());
  }
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-labo.txt`, log.join('\n'));
