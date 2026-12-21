// AJOUT ÉVALUATEUR : laboratoires d'EXP-011 rejoués opération par opération (L1, L2, Y2) ; chaque lecture donne la vue dessinée (aria-label), l'état textuel et le message.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(300);
const lire = () => n.js(`(() => { const w = document.querySelector('#labo');
  const vues = [...w.querySelectorAll('.lx-pillar')].map(e => e.getAttribute('aria-label')).join(' / ');
  const etat = (w.innerText.match(/PILE [AB P].*?\\n[^\\n]*/gi) || []).filter(s => /FOND/.test(s)).map(s => s.replace(/\\s+/g, ' ')).join(' ; ');
  const prog = w.innerText.split('PROGRAMME EXÉCUTÉ')[1] || ''; const msg = w.innerText.split(/\\n/).filter(Boolean);
  const i = msg.findIndex(s => /PROGRAMME EXÉCUTÉ/.test(s));
  return 'vue: ' + vues + ' || état: ' + etat + ' || message: ' + msg.slice(Math.max(0, i - 2), i).join(' ') + ' || dernière ligne: ' + (prog.trim().split('\\n').filter(s => !/Modifier ce programme/.test(s)).slice(-2).join(' ⏎ ')); })()`);
async function op(t, v) {
  if (v !== null) await n.js(`(() => { const i = document.querySelector('#labo input'); i.value = ${v}; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); })()`);
  await n.js(`[...document.querySelectorAll('#labo button')].find(b => b.innerText.trim().startsWith(${JSON.stringify(t)})).click()`); await p(1300);
  L(`  ${t} ${v ?? ''} → ${await lire()}`);
}
async function labo(pg, ops, cap) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1500); await n.js(`location.hash = '#labo'`); await p(900);
  L(`== labo ${pg}, au départ : ${await lire()}`);
  for (const [t, v, shot] of ops) { await op(t, v); if (shot) { await n.js(`document.querySelector('#labo').scrollIntoView()`); await p(300); writeFileSync(`${OUT}/labo-${pg}-${shot}.png`, await n.image()); } }
}
await labo('01-utiliser', [['Empiler', 5], ['Empiler', 7], ['Empiler', 9, 'trois'], ['Sommet', null], ['Taille', null], ['Dépiler', null], ['Dépiler', null], ['Dépiler', null], ['Dépiler', null, 'vide-garde'],
  ['Empiler', 1], ['Empiler', 2], ['Empiler', 3], ['Empiler', 4], ['Empiler', 5], ['Empiler', 6], ['Empiler', 7, 'pleine-refus'], ['Taille', null], ['Réinitialiser', null]]);
await labo('04-client', [['Empiler sur a', 1], ['Empiler sur a', 2], ['Empiler sur a', 3, 'a123'], ['Déplacer de a vers b', null], ['Déplacer de a vers b', null], ['Déplacer de a vers b', null, 'b321'],
  ['Déplacer de a vers b', null], ['Déplacer de b vers a', null], ['Déplacer de b vers a', null], ['Déplacer de b vers a', null, 'retour'],
  ['Empiler sur a', 4], ['Empiler sur a', 5], ['Empiler sur a', 6], ['Empiler sur a', 7, 'a-pleine-refus'], ['Déplacer de a vers b', null], ['Déplacer de b vers a', null, 'a-pleine-garde']]);
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-labo.txt`, log.join('\n'));
