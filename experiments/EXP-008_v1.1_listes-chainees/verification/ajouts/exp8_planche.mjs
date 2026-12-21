import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, U, O] = process.argv; const n = await ouvrir(); await n.taille(1600, 900); await n.aller(U); await new Promise(r => setTimeout(r, 1500));
const h = await n.js('document.body.scrollHeight'); console.log(h);
for (let k = 0; k * 1800 < h; k++) { await n.taille(1600, 1800); await n.js(`window.scrollTo(0, ${k * 1800})`); await new Promise(r => setTimeout(r, 300)); writeFileSync(`${O}-${k}.png`, await n.image()); }
await n.fermer();
