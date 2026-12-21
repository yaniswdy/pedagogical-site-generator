// AJOUT ÉVALUATEUR : laboratoire du ch. 5 vu à l'écran après deux enfilements, puis texte complet du laboratoire (programme exécuté, console).
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = ms => new Promise(r => setTimeout(r, ms));
const n = await ouvrir(); await n.taille(1280, 1000); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(300);
await n.aller(B + 'chapitres/05-chainee.html'); await p(1500); await n.js(`location.hash = '#labo'`); await p(900);
await n.js(`document.querySelector('#labo').scrollIntoView()`); await p(300); writeFileSync(`${OUT}/labo-05-chainee-depart.png`, await n.image());
for (const v of [7, 9]) { await n.js(`(() => { const i = document.querySelector('#labo input'); i.value = ${v}; i.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  await n.js(`[...document.querySelectorAll('#labo button')].find(b => b.innerText.trim().startsWith('Enfiler')).click()`); await p(1500); }
await n.js(`document.querySelector('#labo').scrollIntoView()`); await p(300); writeFileSync(`${OUT}/labo-05-chainee-apres-2-enfiler.png`, await n.image());
const t = await n.js(`document.querySelector('#labo').innerText`); console.log(t);
writeFileSync(`${OUT}/journal-labo-05.txt`, t); console.log('erreurs JS', JSON.stringify(n.erreurs)); await n.fermer();
