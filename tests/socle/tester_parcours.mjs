// Teste la navigation et la progression sur le site de démonstration, comme un visiteur : clics réels, vraies pages.
// Usage : node tests/socle/tester_parcours.mjs            (écrit resultats/parcours.md et deux planches)
//         SOCLE_NAVIGATEUR=<chemin de chrome.exe> node …  (autre navigateur : résultats affichés seulement)
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ouvrir, pause } from './navigateur.mjs';

const ICI = dirname(fileURLToPath(import.meta.url)), RACINE = join(ICI, '../..'), SOCLE = '.claude/skills/generating-pedagogical-sites/assets/socle';
const SITE = pathToFileURL(join(ICI, 'site')).href + '/';
const groupes = [], images = {};
let echecs = 0, n;
const groupe = (t) => { groupes.push([t, []]); console.log('\n' + t); };
function verifier(nom, ok, detail = '') {
  if (!ok) echecs++;
  groupes.at(-1)[1].push([nom, ok ? 'ok' : 'ÉCHEC ' + detail]); console.log(ok ? '  ok     ' : '  ÉCHEC  ', nom, ok ? '' : detail);
}
const egal = (nom, a, b) => verifier(nom, JSON.stringify(a) === JSON.stringify(b), `obtenu ${JSON.stringify(a)}, attendu ${JSON.stringify(b)}`);

const etats = (o = n) => o.js('Socle.Parcours.niveaux().map((l) => l.state).join(" ")');
const affiches = (o = n) => o.js('[...document.querySelectorAll(".ar-sr button")].map((b) => b.textContent.split(", ").pop().replace("en cours", "cours")).join(" ")');
const page = (o = n) => o.js('location.pathname.split("/").pop()');
async function clic(sel, o = n) { // clic réel de souris au centre de l'élément visible
  const p = await o.js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  if (!p) throw new Error('Introuvable : ' + sel);
  await o.clic(...p); await pause(250);
}
async function attendre(expr, o = n, ms = 12000) {
  for (let t = 0; t < ms; t += 100) { if (await o.js(expr).catch(() => false)) return true; await pause(100); }
  return false;
}
const arrivee = (nom, o = n) => attendre(`location.pathname.endsWith(${JSON.stringify(nom)}) && document.readyState === 'complete' && !!window.Socle?.Parcours`, o);
async function ouvrirNiveau(k, nom, o = n) {
  await o.js(`document.querySelectorAll('.ar-sr button')[${k}].focus()`); await pause(150);
  await clic('.ar-panel .ar-btn', o);
  return arrivee(nom, o);
}
async function lire(o = n) { // avance de section en section jusqu'au défi
  for (let i = 0; i < 9 && await o.js('!!document.querySelector(".lx-pager-next") && document.querySelector("#defi").hidden'); i++) await clic('.lx-pager-next', o);
}
async function repondre(o = n) {
  await o.js('(() => { const f = document.querySelector("form[data-reponse]"); [...f.r].find((x) => x.value === f.dataset.reponse).click(); })()');
  await clic('form[data-reponse] button', o);
}
async function retour(o = n) { await clic('.lx-win .lx-btn--primary', o); return arrivee('index.html', o); }
const NOMS = ['01-principe.html', '02-empiler.html', '03-depiler.html', '04-final.html'];

/* parcours de bout en bout ; reduit : sans animation, pour aller vite dans les variantes */
async function toutFaire(base) {
  await n.aller(base + 'index.html');
  for (let k = 0; k < 4; k++) {
    if (!await ouvrirNiveau(k, NOMS[k])) return 'niveau ' + (k + 1) + ' inaccessible';
    await lire(); await repondre(); if (!await retour()) return 'retour impossible'; await pause(400);
  }
  return etats();
}

n = await ouvrir();
await n.taille(1440, 810);

groupe('Parcours complet, fichiers locaux');
await n.aller(SITE + 'index.html');
egal('Premier affichage : seul le niveau 1 est ouvert', await affiches(), 'cours verrouillé verrouillé verrouillé');
images['Carte, première visite'] = await n.image();
await n.js('document.querySelectorAll(".ar-sr button")[1].focus()');
verifier('Le niveau 2, verrouillé, ne s’ouvre pas', await n.js('document.querySelector(".ar-panel .ar-btn").disabled'));
verifier('La carte ouvre la page du chapitre', await ouvrirNiveau(0, NOMS[0]), await page());
egal('Une seule section est affichée', await n.js('[...document.querySelectorAll("[data-etape]")].filter((s) => s.offsetParent).map((s) => s.id)'), ['regle']);
verifier('L’adresse reste propre', !(await n.js('location.search')));
images['Chapitre, première section'] = await n.image();
await clic('.lx-steps [data-step=defi]');
egal('Défi verrouillé : on est conduit à la prochaine section non lue', await n.js('location.hash'), '#memoire');
await clic('.lx-pager-next');
egal('Section suivante : le titre reçoit le focus', await n.js('document.activeElement.textContent'), 'Lire le sommet');
await clic('.lx-pager-next');
egal('Toutes les sections lues : le défi s’ouvre', await n.js('document.querySelector("#defi").hidden'), false);
await n.js('document.querySelector("input[value=\\"10\\"]").click()'); await clic('form button');
verifier('Une mauvaise réponse ne valide rien', await n.js('!!document.querySelector(".is-error") && !document.querySelector(".lx-win")') && (await etats()).startsWith('current'));
await repondre(); await pause(900);
verifier('Une bonne réponse valide le niveau', await n.js('!!document.querySelector(".lx-win")'));
egal('Niveau 1 terminé : le niveau 2 s’ouvre, le niveau 3 reste verrouillé', await etats(), 'done current locked locked');
verifier('L’écran de réussite annonce le niveau débloqué', /Niveau 02 débloqué/.test(await n.js('document.querySelector(".lx-unlock").textContent')));
images['Défi réussi'] = await n.image();
await clic('.lx-win .lx-btn--primary'); await arrivee('index.html');
verifier('Retour sur la carte : seul le niveau 2 va s’ouvrir, l’animation part de l’état précédent', /(verrouillé|disponible) verrouillé verrouillé$/.test(await affiches()), await affiches());
await pause(1900); images['Le marqueur se déplace'] = await n.image();
verifier('Le niveau 2 se déverrouille et le marqueur le rejoint', await attendre(`[...document.querySelectorAll('.ar-sr button')].map((b) => b.textContent.split(', ').pop().replace('en cours', 'cours')).join(' ') === 'terminé cours verrouillé verrouillé'`), await affiches());
await n.js('location.reload()'); await pause(1200);
egal('L’animation n’est pas rejouée au rechargement', await affiches(), 'terminé cours verrouillé verrouillé');

groupe('Fermeture et réouverture du navigateur');
await ouvrirNiveau(1, NOMS[1]);
await n.fermer(true); const profil = n.profil; n = await ouvrir(profil); await n.taille(1440, 810);
await n.aller(SITE + 'index.html'); await pause(300);
egal('La progression est retrouvée', await affiches(), 'terminé cours verrouillé verrouillé');
verifier('La section commencée est retrouvée', /Section 1 sur 2/.test(await n.js('document.querySelector(".ar-panel").textContent')));
await n.aller(SITE + 'chapitres/02-empiler.html');
egal('Un chapitre ouvert directement retrouve aussi la progression', await etats(), 'done current locked locked');

groupe('Défi final');
await n.taille(1440, 810, true);
await lire(); await repondre(); await retour(); await ouvrirNiveau(2, NOMS[2]); await lire(); await repondre();
verifier('Le dernier chapitre débloque le défi final', /Niveau 04 débloqué/.test(await n.js('document.querySelector(".lx-unlock").textContent')));
await retour(); await n.taille(1440, 810); await pause(300); await ouvrirNiveau(3, NOMS[3]); await repondre();
verifier('L’écran annonce la fin du cours', /Cours terminé/.test(await n.js('document.querySelector(".lx-unlock").textContent')));
await retour();
verifier('La carte marque les 4 niveaux terminés, 100 %', await attendre(`/4 sur 4/.test(document.querySelector('.ar-cartouche').textContent) && /100/.test(document.querySelector('.ar-cartouche').textContent)`));
await pause(1500); images['Défi final validé'] = await n.image();

groupe('Plusieurs onglets');
const b = await n.nouvelOnglet(); await b.taille(1440, 810, true); await b.aller(SITE + 'index.html');
egal('Un deuxième onglet voit la même progression', await etats(b), 'done done done done');

groupe('Réinitialisation');
await n.js('window.confirm = () => false'); await clic('[data-a=zero]');
egal('Refuser la confirmation ne change rien', await etats(), 'done done done done');
await n.js('window.confirm = () => true'); await clic('[data-a=zero]');
egal('Accepter efface la progression', await affiches(), 'cours verrouillé verrouillé verrouillé');
await pause(300);
egal('L’autre onglet suit', await affiches(b), 'cours verrouillé verrouillé verrouillé');
await n.js('location.reload()'); await pause(900);
egal('L’effacement est conservé', await etats(), 'current locked locked locked');
await b.cdp('Page.close').catch(() => {});

groupe('Révision libre');
await n.taille(1440, 810, true); await n.aller(SITE + 'index.html');
await clic('[data-a=libre]');
egal('Tous les niveaux sont ouverts', await affiches(), 'cours disponible disponible disponible');
images['Révision libre'] = await n.image();
await n.js('location.reload()'); await pause(900);
egal('Le mode est conservé', await n.js('document.querySelector("[data-a=libre]").getAttribute("aria-pressed")'), 'true');
verifier('Le niveau 3 s’ouvre', await ouvrirNiveau(2, NOMS[2]));
await clic('.lx-steps [data-step=defi]');
egal('Le défi s’ouvre sans lire les sections', await n.js('document.querySelector("#defi").hidden'), false);
await repondre(); await retour(); await pause(300);
await clic('[data-a=libre]');
egal('Mode quitté : les verrous reviennent, l’acquis reste', await affiches(), 'cours verrouillé terminé verrouillé');

groupe('Isolation entre deux sites');
const copie = mkdtempSync(join(tmpdir(), 'site-'));
cpSync(join(RACINE, SOCLE), join(copie, SOCLE), { recursive: true }); cpSync(join(ICI, 'site'), join(copie, 'tests/socle/site'), { recursive: true });
await n.aller(pathToFileURL(join(copie, 'tests/socle/site')).href + '/index.html');
egal('Une copie du même site, dans un autre dossier, repart de zéro', await etats(), 'current locked locked locked');
await n.js('window.confirm = () => true'); await clic('[data-a=zero]'); await n.aller(SITE + 'index.html');
egal('La réinitialiser ne touche pas le premier site', await etats(), 'current locked done locked');

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = createServer((q, r) => { // deux sites sous la même adresse, comme sur GitHub Pages
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/(un|deux)\//, '/');
  try { const f = readFileSync(join(RACINE, u)); r.writeHead(200, { 'content-type': TYPES[extname(u)] || 'application/octet-stream' }); r.end(f); } catch { r.writeHead(404); r.end(); }
});
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const http = (s) => `http://127.0.0.1:${srv.address().port}/${s}/tests/socle/site/`;
egal('En ligne (serveur local) : parcours complet', await toutFaire(http('un')), 'done done done done');
verifier('En ligne : aucune progression dans l’adresse', !(await n.js('location.search')));
await n.aller(http('deux') + 'index.html');
egal('En ligne : un second site sous la même adresse repart de zéro', await etats(), 'current locked locked locked');
const piege = encodeURIComponent('{"r":9e15,"ch":{"principe":{"vus":[],"n":4,"ok":true}}}');
await n.aller(http('deux') + 'index.html?p=' + piege);
egal('En ligne : une progression glissée dans un lien est ignorée', await etats(), 'current locked locked locked');

groupe('Données abîmées');
await n.aller(SITE + 'index.html'); const cle = await n.js('Socle.Parcours.cle');
for (const [nom, v] of [['texte illisible', '{oups'], ['type inattendu', '[1,2]'], ['contenu piégé', '{"r":0,"t":0,"ch":{"principe":{"vus":5,"n":"x","ok":true,"fanion":true,"score":"<img src=x onerror=alert(1)>"},"inconnu":{"ok":true}}}']]) {
  await n.js(`localStorage.setItem(${JSON.stringify(cle)}, ${JSON.stringify(v)})`); await n.aller(SITE + 'index.html'); await pause(300);
  egal(`Stockage : ${nom}`, [await etats(), await n.js('document.querySelectorAll(".ar-home img").length')], [nom === 'contenu piégé' ? 'done current locked locked' : 'current locked locked locked', 0]);
}

/* variantes de stockage, imposées avant le chargement de chaque page */
async function variante(code) { return (await n.cdp('Page.addScriptToEvaluateOnNewDocument', { source: code })).identifier; }
groupe('Stockage bloqué par le navigateur');
let v = await variante('Object.defineProperty(window, "localStorage", { get() { throw new DOMException("bloqué", "SecurityError"); } });');
egal('Le parcours complet reste possible', await toutFaire(SITE), 'done done done done');
await n.js('location.reload()'); await pause(900);
egal('Recharger la page ne perd rien', await etats(), 'done done done done');
verifier('La carte prévient que rien n’est enregistré', /Enregistrement bloqué/.test(await n.js('document.querySelector(".ar-tools").textContent')));
images['Stockage bloqué'] = await n.image();
await n.js('window.confirm = () => true'); await clic('[data-a=zero]'); await ouvrirNiveau(0, NOMS[0]);
egal('La réinitialisation suit dans les pages', await etats(), 'current locked locked locked');
egal('En ligne aussi', await toutFaire(http('un')), 'done done done done');
await n.cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: v });

groupe('Stockage plein');
v = await variante('Storage.prototype.setItem = function (k) { if (!k.endsWith("?")) throw new DOMException("plein", "QuotaExceededError"); };');
await n.aller(SITE + 'index.html'); await n.js('localStorage.clear()');
egal('Le parcours complet reste possible', await toutFaire(SITE), 'done done done done');
await n.cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: v });

groupe('Stockage séparé pour chaque page (simulé, comportement attendu de Firefox en fichiers locaux)');
v = await variante(`for (const m of ['getItem', 'setItem', 'removeItem']) { const f = Storage.prototype[m]; Storage.prototype[m] = function (k, ...r) { return f.call(this, 'page:' + location.pathname + k, ...r); }; }`);
egal('Le parcours complet reste possible', await toutFaire(SITE), 'done done done done');
await n.aller(SITE + 'index.html');
egal('Rouvrir la carte retrouve la progression', await etats(), 'done done done done');
await n.js('window.confirm = () => true'); await clic('[data-a=zero]'); await ouvrirNiveau(0, NOMS[0]);
egal('La réinitialisation l’emporte sur les anciennes données du chapitre', await etats(), 'current locked locked locked');
await n.cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: v });

groupe('Clavier');
await n.aller(SITE + 'index.html'); await n.js('localStorage.clear()'); await n.aller(SITE + 'index.html');
await n.js('document.querySelector(".ar-home").focus()'); await n.touche('Enter');
verifier('Entrée ouvre le chapitre en cours', await arrivee(NOMS[0]));
await n.aller(SITE + 'index.html'); await n.js('document.querySelector("[data-a=libre]").focus()'); await n.touche('Enter'); await pause(400);
verifier('Entrée sur « Révision libre » active le mode, garde le focus et n’ouvre pas le niveau', await n.js('document.activeElement.dataset.a === "libre" && document.activeElement.getAttribute("aria-pressed") === "true" && document.querySelector(".ar-enter").hidden'));
await n.taille(1440, 810); await n.aller(SITE + 'index.html'); await n.js('document.querySelector(".ar-home").focus()'); await n.touche('Enter'); await pause(400); await n.touche('Escape'); await pause(2200);
egal('Échap annule l’ouverture', await page(), 'index.html');

groupe('Retour arrière du navigateur');
await n.js('localStorage.clear()'); await n.taille(1440, 810, true); await n.aller(SITE + 'index.html'); await ouvrirNiveau(0, NOMS[0]); await lire(); await repondre();
const h = await n.cdp('Page.getNavigationHistory'); const idx = h.entries.findLastIndex((e) => e.url.includes('index.html'));
await n.cdp('Page.navigateToHistoryEntry', { entryId: h.entries[idx].id }); await arrivee('index.html'); await pause(1200);
egal('La carte est à jour', await affiches(), 'terminé cours verrouillé verrouillé');

groupe('Petits écrans');
for (const [l, ht] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1024, 768], [1280, 600], [1366, 650], [1440, 810], [1920, 1080]]) {
  await n.taille(l, ht, true); await n.aller(SITE + 'index.html'); await pause(200);
  const pb = await n.js(`(() => { const pb = [], q = (s) => document.querySelector(s).getBoundingClientRect(), p = q('.ar-panel');
    document.querySelectorAll('.ar-tool').forEach((b) => { const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      if (e !== b || r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight) pb.push(b.textContent); });
    const t = q('.ar-tools'); if (t.right > p.left && t.bottom > p.top && t.left < p.right && t.top < p.bottom) pb.push('chevauchement');
    for (let i = 0; i < 4; i++) { document.querySelectorAll('.ar-sr button')[i].focus(); const c = q('.ar-map'), m = Socle.Archipel.layoutFor(4).nodes[i], e = document.elementFromPoint(c.x + m[0] * c.width / 480, c.y + (m[1] - 5) * c.height / 270); if (!e || !e.classList.contains('ar-map')) pb.push('niveau ' + (i + 1) + ' masqué'); }
    return pb.join(', '); })()`);
  verifier(`Carte ${l} × ${ht} : boutons atteignables, niveaux visibles`, !pb, pb);
  if (l === 390 || l === 844) images[`Carte, ${l} × ${ht}`] = await n.image();
  await n.aller(SITE + 'chapitres/01-principe.html');
  egal(`Chapitre ${l} × ${ht} : pas de défilement horizontal`, await n.js('document.documentElement.scrollWidth <= innerWidth'), true);
  if (l === 390) images['Chapitre, 390 × 844'] = await n.image();
}

groupe('Sans JavaScript');
await n.taille(1440, 810); await n.aller(SITE + 'chapitres/01-principe.html');
egal('Avec JavaScript : un seul sommaire, le sommaire statique est remplacé', await n.js(`document.querySelectorAll('.lx-toc-statique').length + '/' + document.querySelectorAll('nav.lx-toc').length + '/' + document.querySelectorAll('nav[aria-label="Sections du chapitre"]').length`), '0/1/1');
await n.cdp('Emulation.setScriptExecutionDisabled', { value: true });
async function texteVisible(url) { // le DOM est lu par le protocole : aucun script de la page ne tourne
  await n.cdp('Page.navigate', { url }); await pause(900);
  const { nodes } = await n.cdp('Accessibility.getFullAXTree');
  return { texte: nodes.filter((x) => !x.ignored && x.role?.value === 'StaticText').map((x) => x.name.value).join(' ').replace(/\s+/g, ' '), liens: nodes.filter((x) => !x.ignored && x.role?.value === 'link').length,
    noms: nodes.filter((x) => !x.ignored && x.role?.value === 'link').map((x) => x.name.value) };
}
const s0 = await texteVisible(SITE + 'index.html'); images['Accueil sans JavaScript'] = await n.image();
egal('Accueil : les 4 chapitres sont en liens', s0.liens, 4);
const s1 = await texteVisible(SITE + 'chapitres/01-principe.html'); images['Chapitre sans JavaScript'] = await n.image();
{ // sommaire statique (F1) : visible, un lien par section, chaque ancre existe
  const { root } = await n.cdp('DOM.getDocument', { depth: -1 }), q = async (sel) => (await n.cdp('DOM.querySelectorAll', { nodeId: root.nodeId, selector: sel })).nodeIds;
  const ancres = []; for (const id of await q('.lx-toc-statique a')) { const a = (await n.cdp('DOM.getAttributes', { nodeId: id })).attributes; ancres.push(a[a.indexOf('href') + 1]); }
  const cibles = []; for (const h of ancres) cibles.push((await q(`[data-etape]${h}`)).length);
  verifier('Chapitre : sommaire statique, un lien par section vers une ancre existante', ancres.join(' ') === '#regle #memoire #code #defi' && cibles.every((x) => x === 1), ancres.join(' ') + ' ' + cibles);
  verifier('Chapitre : les liens du sommaire statique sont lus, avec le titre des sections', ['La règle', 'En mémoire', 'Lire le sommet', 'Défi : quel élément sort ?'].every((t) => s1.noms.includes(t)), s1.noms.join(' | '));
}
verifier('Chapitre : toutes les sections, le code et le défi sont lisibles', ['La règle', 'typedef struct', 'Lire le sommet', 'quel élément sort', 'Correction expliquée'].every((t) => s1.texte.includes(t)), s1.texte.slice(0, 200));
await n.cdp('Emulation.setScriptExecutionDisabled', { value: false });

groupe('Erreurs');
verifier('Aucune erreur JavaScript', !n.erreurs.length, n.erreurs.join(' | '));
srv.close();

if (!process.env.SOCLE_NAVIGATEUR) {
  const html = join(copie, 'planche.html');
  writeFileSync(html, '<meta charset="utf-8"><style>body{margin:10px;font:14px sans-serif;display:flex;flex-wrap:wrap;gap:10px}img{height:330px;display:block}</style>' +
    Object.entries(images).map(([t, i]) => `<div>${t}<img src="data:image/png;base64,${i.toString('base64')}"></div>`).join(''));
  await n.taille(1240, 1500); await n.aller(pathToFileURL(html).href);
  await n.taille(1240, await n.js('Math.ceil(document.body.scrollHeight + 20)')); await pause(200);
  writeFileSync(join(ICI, 'resultats/parcours.png'), await n.image());
  writeFileSync(join(ICI, 'resultats/parcours.md'), '# Résultats des tests de navigation et de progression\n\nProduit par `node tests/socle/tester_parcours.mjs` (Edge sans interface, réseau bloqué, site de démonstration `tests/socle/site/`). ' +
    `**${echecs ? echecs + ' échec(s)' : 'Aucun échec'}.** Captures : [parcours.png](parcours.png).\n` +
    groupes.map(([t, l]) => `\n## ${t}\n\n| Vérification | Résultat |\n|---|---|\n` + l.map((x) => `| ${x.join(' | ')} |`).join('\n') + '\n').join(''));
}
await n.fermer(); rmSync(copie, { recursive: true, force: true });
console.log(echecs ? `\n${echecs} échec(s)` : '\nTout est conforme'); process.exit(echecs ? 1 : 0);
