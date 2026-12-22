// AJOUT ÉVALUATEUR : entrée dans un niveau ouvert depuis la carte, à la souris seule, avec suivi de la page dans le temps.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs'; const [,, B, OUT] = process.argv; const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900);
const CH = ['intro', 'recherche', 'insertion', 'parcours', 'suppression'];
for (const [fait, attente, mode] of [[3, 1500, 'souris'], [3, 4000, 'souris'], [3, 1500, 'Entrée puis clic'], [3, 1500, 'Entrée seule'], [4, 1500, 'souris'], [2, 1500, 'Entrée puis clic']]) {
  await n.aller(B + 'index.html'); await n.js(`localStorage.setItem(Socle.Parcours.cle, JSON.stringify({ r: 0, t: Date.now(), libre: false, theme: 'clair', ch: Object.fromEntries(${JSON.stringify(CH.slice(0, fait))}.map((c, i, l) => [c, { vus: [], n: 5, ok: true, fanion: i < l.length - 1, score: '10/10' }])) }))`);
  await n.aller(B + 'index.html'); await p(attente); const pan = () => n.js(`document.querySelector('.ar-panel')?.innerText.replace(/\\s+/g, ' ').slice(0, 90)`); const avant = await pan();
  if (mode !== 'souris') { await n.js(`[...document.querySelectorAll('nav[aria-label="Niveaux du cours"] button')][${fait}].focus()`); await n.touche('Enter'); await p(700); }
  if (mode !== 'Entrée seule') { const r = await n.js(`(() => { const b = document.querySelector('.ar-panel .ar-btn'); if (!b) return null; const q = b.getBoundingClientRect(); const x = q.left + q.width / 2, y = q.top + q.height / 2; return [x, y, b.innerText, b.contains(document.elementFromPoint(x, y))]; })()`); if (r) { await n.clic(r[0], r[1]); L(`  clic sur « ${r[2]} », dégagé : ${r[3]}`); } }
  const t = []; for (let i = 0; i < 8; i++) { await p(500); t.push(await n.js('location.pathname.split("/").pop()')); }
  L(`${fait} niveaux réussis, attente ${attente} ms, ${mode} : panneau « ${avant} » → ${t.join(' ')}`);
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(OUT + '/journal-carte.txt', log.join('\n') + '\n');
