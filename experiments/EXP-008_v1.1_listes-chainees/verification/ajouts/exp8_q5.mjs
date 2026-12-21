import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms));
const n = await ouvrir(); await n.taille(1280, 900);
const carte = () => n.js(`[...document.querySelectorAll('button')].map(b => b.getAttribute('aria-label') || b.innerText).filter(s => /Niveau/.test(s)).join(' | ')`);
await n.aller(B + 'index.html'); await p(1500); console.log('carte neuve : ' + await carte());
await n.aller(B + 'chapitres/01-cellule.html'); await p(1000); for (const id of await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id)`)) { await n.js(`location.hash = '#${id}'`); await p(500); }
console.log('hash : ' + await n.js('location.hash'));
await n.js(`[...document.querySelectorAll('#defi input[type=radio]')].find(r => r.value === '1 3 2').click()`); await n.js(`document.querySelector('#defi [data-a=check]').click()`); for (let i = 0; i < 60 && !(await n.js(`document.querySelector('#defi .lx-verdict')?.innerText.trim() || ''`)); i++) { await p(500); if (i === 6) writeFileSync(`${OUT}/r-ch1-rejeu-etape.png`, await n.image()); }
console.log('verdict : ' + await n.js(`document.querySelector('#defi .lx-verdict')?.innerText.replace(/\\s+/g,' ').slice(0,60)`) + ' ; écran : ' + await n.js(`(document.querySelector('.lx-win')?.innerText || '').replace(/\\s+/g,' ').slice(0,100)`));
await p(3000); writeFileSync(`${OUT}/r-ch1-reussite.png`, await n.image());
console.log('boutons défi : ' + await n.js(`[...document.querySelectorAll('#defi button, #defi a')].filter(b => b.offsetParent).map(b => (b.getAttribute('data-a')||'') + ':' + b.innerText.trim().slice(0,30)).join(' | ')`));
console.log('progression : ' + await n.js(`localStorage.getItem(Socle.Parcours.cle)`));
console.log('erreurs : ' + JSON.stringify(n.erreurs));
await n.aller(B + 'index.html'); await p(1500); console.log('carte après ch1 : ' + await carte());
await n.fermer();
