import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync, appendFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
const essais = [
  ['01-principe', 'boucle', 'int somme(int n)\n{\n    int s = 0;\n    for (int i = 1; i <= n; i++)\n        s = s + i;\n    return s;\n}\n'],
  ['05-terminale', 'non terminale (résultat juste)', 'int inverser(int n, int acc)\n{\n    if (n == 0)\n        return acc;\n    int r = inverser(n / 10, acc * 10 + n % 10);\n    return r + 0;\n}\n'],
  ['06-listes', 'sans free', 'Maillon *supprimer(Maillon *l, int x)\n{\n    if (l == NULL)\n        return NULL;\n    Maillon *reste = supprimer(l->suivant, x);\n    if (l->valeur == x)\n        return reste;\n    l->suivant = reste;\n    return l;\n}\n']
];
for (const [pg, nom, code] of essais) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#defi'`); await p(800);
  const dep = await n.js(`document.querySelector('#defi textarea').value`);
  const debut = dep.slice(0, dep.indexOf(code.split('\n')[0]));
  L(`${pg} [${nom}] départ commence par la signature : ${dep.includes(code.split('\n')[0])}`);
  await n.js(`(() => { const t = document.querySelector('#defi textarea'); t.value = ${JSON.stringify('')} + ${JSON.stringify(debut)} + ${JSON.stringify(code)}; t.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  await n.js(`document.querySelector('#defi .lx-verdict').innerHTML = ''`); await n.js(`document.querySelector('#defi [data-a=check]').click()`);
  let r = ''; for (let i = 0; i < 80 && !r; i++) { await p(500); r = await n.js(`document.querySelector('#defi .lx-verdict')?.innerText.trim() || ''`); }
  L(`  → ${r.replace(/\s+/g, ' ').slice(0, 300)}`); writeFileSync(`${OUT}/q-${pg}-${nom.split(' ')[0]}.png`, await n.image());
}
await n.fermer(); appendFileSync(`${OUT}/journal-questions.txt`, '\n' + log.join('\n'));
