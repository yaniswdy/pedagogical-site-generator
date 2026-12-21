// AJOUT ÉVALUATEUR : inspection de la structure des laboratoires d'EXP-012 (texte et éléments étiquetés), pour écrire les scripts de test.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
const [,, B, PG] = process.argv; const p = ms => new Promise(r => setTimeout(r, ms));
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(300);
await n.aller(B + `chapitres/${PG}.html`); await p(1500); await n.js(`location.hash = '#labo'`); await p(900);
console.log(await n.js(`(() => { const w = document.querySelector('#labo'); return w.innerText + '\\n--- étiquetés:\\n' + [...w.querySelectorAll('[aria-label],[role=img]')].map(e => e.tagName + '.' + e.className.baseVal ?? e.className + ' : ' + e.getAttribute('aria-label')).join('\\n') + '\\n--- boutons: ' + [...w.querySelectorAll('button')].map(b => b.innerText.trim()).join(' | '); })()`));
console.log('erreurs JS', JSON.stringify(n.erreurs)); await n.fermer();
