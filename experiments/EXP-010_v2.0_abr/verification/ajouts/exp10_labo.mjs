// AJOUT ÉVALUATEUR : laboratoires rejoués étape par étape (L1, L2), sans « Aller à la fin ».
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
const lire = () => n.js(`(() => { const w = document.querySelector('#labo'); const svg = w.querySelector('.lx-arbre-vue svg'); const bt = [...w.querySelectorAll('button')].filter(b => /Étape suivante|Aller à la fin/.test(b.innerText)).map(b => b.innerText.trim() + (b.disabled ? ' (inactif)' : '')).join(', ');
  return 'arbre: ' + (svg ? svg.getAttribute('aria-label') : (w.querySelector('.lx-arbre-vue')?.innerText || '-')) + ' || ' + (w.innerText.match(/Racine\\s*\\S+\\s*Taille\\s*\\S+\\s*Hauteur\\s*\\S+/)?.[0] || '').replace(/\\s+/g, ' ') + ' || ' + [...w.querySelectorAll('[aria-live], .lx-retour, [class*=retour]')].map(e => e.innerText).join(' ').replace(/\\s+/g, ' ').slice(0, 220) + ' || ' + bt; })()`);
const suivant = () => n.js(`(() => { const b = [...document.querySelectorAll('#labo button')].find(b => /Étape suivante/.test(b.innerText)); if (!b || b.disabled || !b.offsetParent) return false; b.click(); return true; })()`);
async function labo(pg, ops) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1200); await n.js(`location.hash = '#labo'`); await p(900);
  L(`== labo ${pg} au départ : ${await lire()}`);
  L(`  « Aller à la fin » avant toute opération : ${await n.js(`(() => { const b = [...document.querySelectorAll('#labo button')].find(b => /Aller à la fin/.test(b.innerText)); return b ? (b.disabled ? 'inactif' : b.offsetParent ? 'actif et visible' : 'caché') : 'absent'; })()`)}`);
  for (const [op, v] of ops) {
    if (v !== null) await n.js(`(() => { const i = document.querySelector('#labo input'); i.value = ${v}; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); })()`);
    await n.js(`[...document.querySelectorAll('#labo button')].find(b => b.innerText.trim().startsWith(${JSON.stringify(op)})).click()`); await p(900);
    L(`  ${op} ${v ?? ''} → ${await lire()}`);
    for (let k = 1; k <= 12 && await suivant(); k++) { await p(700); L(`    étape suivante ${k} → ${await lire()}`); }
  }
  await n.js(`document.querySelector('#labo').scrollIntoView()`); await p(300); writeFileSync(`${OUT}/labo-${pg}.png`, await n.image());
}
await labo('02-recherche', [['Chercher', 7], ['Chercher', 5], ['Minimum', null]]);
await labo('03-insertion', [['Insérer', 8], ['Insérer', 3], ['Insérer', 10], ['Insérer', 3], ['Insérer', 6], ['Afficher', null]]);
await labo('05-suppression', [['Supprimer', 3], ['Supprimer', 14], ['Supprimer', 42], ['Supprimer', 8]]);
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-labo.txt`, log.join('\n'));
