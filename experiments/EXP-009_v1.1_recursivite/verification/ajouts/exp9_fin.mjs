import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms));
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
await n.aller(B + 'chapitres/06-listes.html'); await p(1000); await n.js(`location.hash = '#code'`); await p(800);
for (let i = 0; i < 400; i++) { const t = await n.js(`document.querySelector('#code .lx-ws').innerText`); if (/Terminé/.test(t)) break; await n.js(`[...document.querySelectorAll('#code button')].find(b => /Pas à pas/.test(b.innerText)).click()`); await p(60); }
console.log((await n.js(`document.querySelector('#code .lx-ws-viz').innerText.replace(/\\s+/g,' ')`)).slice(0, 400));
console.log('console : ' + (await n.js(`document.querySelector('#code .lx-ws-console').innerText.replace(/\\s+/g,' ')`)));
writeFileSync(`${OUT}/y2-06-listes-fin.png`, await n.image()); await n.fermer();
