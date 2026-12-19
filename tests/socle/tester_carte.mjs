// Carte de 3 à 10 niveaux, à chaque taille d'écran : node tests/socle/tester_carte.mjs
// Écrit resultats/carte.md et les planches de captures. Code de sortie 1 au premier échec constaté.
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { ouvrir, pause } from './navigateur.mjs';

const ICI = dirname(fileURLToPath(import.meta.url)), SORTIE = join(ICI, 'resultats');
const DEMO = new URL('demo.html', import.meta.url).href;
const TAILLES = [[320, 568], [375, 667], [390, 844], [667, 375], [844, 390], [768, 1024], [1024, 768], [1280, 600], [1366, 650], [1440, 810], [1920, 1080],
  [412, 915, 2.625], [1536, 864, 1.25], [1536, 730, 1.25], [1440, 900], [1600, 900], [1707, 960, 1.5], [2560, 1080]]; // 3e nombre : mise à l'échelle de l'écran
const NIVEAUX = [3, 4, 5, 6, 7, 8, 9, 10, '10-long'];
const echecs = [], lignes = [];
const nav = await ouvrir();
function verifier(ok, quoi) { if (!ok) { echecs.push(quoi); console.log('ÉCHEC ' + quoi); } return ok; }

// 1. Géométrie : niveaux espacés, posés sur un plateau, hors des panneaux, chemin sans croisement
await nav.taille(1440, 810, true);
await nav.aller(DEMO + '#carte-8');
for (const n of NIVEAUX.filter(Number)) {
  const g = await nav.js(`(async () => {
    const L = Socle.Archipel.layoutFor(${n}), A = Socle.Archipel.ATLAS, img = new Image(); img.src = Socle.IMAGES.atlas; await img.decode();
    const c = document.createElement('canvas'); c.width = 480; c.height = 270; const x = c.getContext('2d');
    L.islands.forEach((i) => { const r = A.sprites['isle-' + i.type + '-top']; x.drawImage(img, r[0], r[1], r[2], r[3], i.x, i.y, r[2], r[3]); });
    const P = Socle.Archipel.catmull([L.start].concat(L.nodes), 36), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const sol = L.nodes.every((p) => [-5, 0, 5].every((k) => x.getImageData(p[0] + k, p[1], 1, 1).data[3] > 0));
    let min = 999; L.nodes.forEach((a, i) => L.nodes.forEach((b, j) => { if (i < j) min = Math.min(min, d(a, b)); }));
    let croise = 0; const s = (a, b, c) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
    for (let i = 0; i + 1 < P.length; i += 1) for (let j = i + 2; j + 1 < P.length; j += 1)
      if (s(P[i], P[i + 1], P[j]) * s(P[i], P[i + 1], P[j + 1]) < 0 && s(P[j], P[j + 1], P[i]) * s(P[j], P[j + 1], P[i + 1]) < 0) croise++;
    /* le chemin ne passe pas sous un niveau qu'il ne dessert pas */
    let frole = 999; P.forEach((q) => L.nodes.forEach((p, k) => { if (q.seg !== k && q.seg !== k + 1) frole = Math.min(frole, d([q.x, q.y], p)); }));
    return { n: L.nodes.length, sol, min: Math.round(min), croise, frole: Math.round(frole), fin: L.islands.at(-1).type === 'citadel' && L.landmarks.at(-1)[0] === 'sanctum' };
  })()`);
  verifier(g.n === n && g.sol && g.min >= 50 && !g.croise && g.frole >= 20 && g.fin, `géométrie ${n} : ${JSON.stringify(g)}`);
  lignes.push(`| ${n} | ${g.sol ? 'oui' : 'non'} | ${g.min} px | ${g.croise} | ${g.frole} px | ${g.fin ? 'oui' : 'non'} |`);
}
for (const n of [2, 11]) verifier(await nav.js(`(() => { try { Socle.Archipel.layoutFor(${n}); return false; } catch (e) { return /3 à 10/.test(e.message); } })()`), `refus de ${n} niveaux`);

// 2. Écrans : chaque niveau sélectionné est visible, cliquable, et le panneau entier reste à l'écran
const grille = [];
for (const [l, h, dpr = 1] of TAILLES) {
  const ligne = [];
  for (const n of NIVEAUX) {
    await nav.taille(l, h, true, dpr); await nav.aller(DEMO + '#carte-' + n);
    const pb = await nav.js(`(async () => {
      const pb = [], q = (s) => document.querySelector(s), L = Socle.Archipel.layoutFor(${parseInt(n)}), cv = q('.ar-map');
      if (document.documentElement.scrollWidth > innerWidth) pb.push('débordement horizontal');
      for (let i = 0; i < ${parseInt(n)}; i++) {
        app.select(i); await new Promise(requestAnimationFrame);
        const r = cv.getBoundingClientRect(), k = r.width / 480;
        /* aucune bande : la carte va d'un bord à l'autre, ou passe sous le titre (liseré sombre de 6 px du prototype) et l'aperçu sur téléphone */
        const tel = q('.ar-mobile'), haut = tel ? q('.ar-cartouche').getBoundingClientRect().bottom : 0, bas = tel ? q('.ar-panel').getBoundingClientRect().top : innerHeight;
        if (r.left > 1 || r.top > haut + (tel ? 6.5 : 1) || r.right < innerWidth - 1 || r.bottom < bas - 1) pb.push('bande vide, niveau ' + (i + 1));
        if (Math.abs(k * devicePixelRatio - Math.round(k * devicePixelRatio)) > .01) pb.push('pixels inégaux');
        for (const [dx, dy] of [[0, 0], [0, -15], [-8, -15], [8, -15], [-8, 3], [8, 3]]) {
          const x = r.left + (L.nodes[i][0] + dx) * k, y = r.top + (L.nodes[i][1] + dy) * k;
          if (document.elementFromPoint(x, y) !== cv) { pb.push('niveau ' + (i + 1) + ' masqué'); break; }
        }
        for (const e of [q('.ar-panel'), q('.ar-cartouche'), q('.ar-btn')]) {
          const b = e.getBoundingClientRect();
          if (b.left < 0 || b.top < 0 || b.right > innerWidth + .5 || b.bottom > innerHeight + .5) pb.push(e.className + ' hors écran, niveau ' + (i + 1));
        }
        const b = q('.ar-btn').getBoundingClientRect(), c = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
        if (!c || !c.closest('.ar-btn')) pb.push('bouton masqué, niveau ' + (i + 1));
        const t = q('.ar-toggle');
        if (t) { /* « Détails » ouvert : tout le panneau reste à l'écran, le texte se lit ou défile */
          t.click(); const p = q('.ar-panel').getBoundingClientRect();
          if (p.top < 0 || p.bottom > innerHeight + .5 || q('.ar-more').clientHeight < 40) pb.push('détails illisibles, niveau ' + (i + 1));
          t.click();
        }
      }
      return [...new Set(pb)];
    })()`);
    ligne.push(verifier(!pb.length, `${l}x${h}, ${n} niveaux : ${pb.join(' ; ')}`) ? 'ok' : 'échec');
  }
  grille.push(`| ${l} × ${h}${dpr > 1 ? ' (échelle ' + dpr * 100 + ' %)' : ''} | ${ligne.join(' | ')} |`);
  console.log(`${l}x${h} ${ligne.join(' ')}`);
}

// 3. Clavier (vraies touches) et animations, avec puis sans mouvement
const usages = [];
const usage = (nom, ok) => usages.push(`| ${nom} | ${verifier(ok, nom) ? 'ok' : 'échec'} |`);
const choisi = () => nav.js(`document.querySelector('.ar-lvl').textContent`);
const entre = () => nav.js(`!document.querySelector('.ar-enter').hidden`);
for (const n of [3, 10]) {
  const der = String(n).padStart(2, '0');
  await nav.taille(1366, 650, true); await nav.aller(DEMO + '#carte-' + n);
  await nav.touche('Tab'); await nav.touche('End'); usage(`${n} niveaux : Fin mène au défi final`, await choisi() === 'Niveau ' + der);
  if (n === 10) { await nav.touche('Enter'); usage(`${n} niveaux : Entrée n'ouvre pas un niveau verrouillé`, !(await entre())); }
  await nav.touche('Home'); await nav.touche('ArrowRight'); usage(`${n} niveaux : Début puis flèche droite`, await choisi() === 'Niveau 02');
  await nav.touche('Enter'); await pause(150); usage(`${n} niveaux : Entrée ouvre le niveau`, await entre());
  await nav.touche('Escape'); await pause(150); usage(`${n} niveaux : Échap ramène à la carte`, !(await entre()));
  await nav.js(`document.querySelector('.ar-btn').focus()`); await nav.touche('ArrowLeft');
  usage(`${n} niveaux : le focus survit au changement de niveau`, await nav.js(`document.querySelector('.ar-home').contains(document.activeElement)`) && await choisi() === 'Niveau 01');
}
await nav.aller(DEMO + '#carte-10'); await nav.touche('Tab');
const vus = []; for (let i = 0; i < 30; i++) { await nav.touche('Tab'); const t = await nav.js(`document.activeElement.closest('.ar-sr') ? document.querySelector('.ar-lvl').textContent : ''`); if (t && !vus.includes(t)) vus.push(t); }
usage('Tab parcourt les 10 niveaux', vus.length === 10);
for (const reduit of [true, false]) {
  const suf = reduit ? 'animations réduites' : 'animations actives';
  await nav.taille(1440, 810, reduit); await nav.aller(DEMO + '#carte-5');
  const photo = () => nav.js(`document.querySelector('.ar-map').toDataURL()`);
  const a = await photo(); await pause(700); const b = await photo();
  usage(`${suf} : la carte ${reduit ? 'reste fixe' : 'bouge'}`, (a === b) === reduit);
  await nav.js('app.complete()'); await pause(reduit ? 100 : 7000);
  usage(`${suf} : le marqueur avance et le niveau suivant se débloque`, await nav.js(`[...document.querySelectorAll('.ar-sr button')].map((b) => b.textContent.split(', ').pop()).join()`) === 'terminé,terminé,terminé,en cours,disponible');
}
await nav.taille(1440, 810, true); await nav.aller(DEMO + '#carte-9');
await nav.taille(375, 667, true); await pause(300);
usage('Redimensionner la fenêtre change de mise en page', await nav.js(`document.querySelector('.ar-home').classList.contains('ar-mobile') && document.documentElement.scrollWidth <= innerWidth`));
usage('Aucune erreur JavaScript', nav.erreurs.length === 0); if (nav.erreurs.length) console.log(nav.erreurs);

// 4. Planches de captures
mkdirSync(SORTIE, { recursive: true });
async function planche(fichier, vues, larg, haut, img) {
  const images = [];
  for (const [n, l, h] of vues) { await nav.taille(l, h, true); await nav.aller(DEMO + '#carte-' + n); images.push([`${n} niveaux, ${l} × ${h}`, (await nav.image()).toString('base64')]); }
  await nav.taille(larg, haut); await nav.aller(DEMO);
  await nav.js(`(async () => { document.body.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:10px;padding:10px;align-items:flex-start;font:14px sans-serif">' + ${JSON.stringify(images)}.map(([t, d]) => '<figure style="margin:0"><figcaption>' + t + '</figcaption><img style="${img}" src="data:image/png;base64,' + d + '"></figure>').join('') + '</div>'; await Promise.all([...document.images].map((i) => i.decode())); })()`);
  writeFileSync(join(SORTIE, fichier), await nav.image());
}
await planche('carte-3-a-10.png', NIVEAUX.filter(Number).map((n) => [n, 1440, 810]), 1480, 1760, 'width:720px');
await planche('carte-tailles.png', [[10, 320, 568], [10, 390, 844], [10, 844, 390], [10, 768, 1024], [10, 1024, 768], [10, 1366, 650]], 1330, 1210, 'height:370px');
await nav.fermer();

writeFileSync(join(SORTIE, 'carte.md'), `# Résultats des tests de la carte

Produit par \`node tests/socle/tester_carte.mjs\` (Edge sans interface, fichiers locaux, réseau bloqué). **${echecs.length ? echecs.length + ' échec(s)' : 'Aucun échec'}.**

## Mises en page

Distances en pixels d'art (carte de 480 × 270). Seuils : 50 px entre deux niveaux, 20 px entre le chemin et un niveau qu'il ne dessert pas.

| Niveaux | Tous sur un plateau | Plus petit écart | Croisements | Chemin au plus près d'un autre niveau | Sanctuaire au dernier niveau |
|---|---|---|---|---|---|
${lignes.join('\n')}

2 et 11 niveaux sont refusés avec un message explicite.

## Tailles d'écran

Pour chaque case, tous les niveaux sont sélectionnés un par un : le niveau est visible et cliquable, le titre, l'aperçu et son bouton sont entiers à l'écran, les détails dépliés restent lisibles, la carte remplit la fenêtre sans bande vide et ses pixels restent réguliers. « 10-long » reprend 10 niveaux avec des titres et des textes deux à trois fois plus longs.

| Écran | ${NIVEAUX.join(' | ')} |
|---|${NIVEAUX.map(() => '---|').join('')}
${grille.join('\n')}

## Clavier et animations

| Vérification | Résultat |
|---|---|
${usages.join('\n')}
${echecs.length ? '\n## Échecs\n\n' + echecs.map((e) => '- ' + e).join('\n') + '\n' : ''}`);
console.log(echecs.length ? `${echecs.length} échec(s)` : 'Tout est conforme');
process.exit(echecs.length ? 1 : 0);
