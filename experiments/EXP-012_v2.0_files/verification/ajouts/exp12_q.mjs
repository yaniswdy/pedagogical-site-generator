// AJOUT ÉVALUATEUR : défis d'EXP-012 (Q1, Q2) ; bonnes réponses, codes de départ et réponses fausses plausibles soumis dans la page.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(300);
const verdict = async (sel = '#defi') => { let r = ''; for (let i = 0; i < 80 && !r; i++) { await p(500); r = await n.js(`document.querySelector('${sel} .lx-verdict')?.innerText.trim() || ''`); } return r.replace(/\s+/g, ' ').slice(0, 420); };
const vider = (sel = '#defi') => `document.querySelector('${sel} .lx-verdict') && (document.querySelector('${sel} .lx-verdict').innerHTML = '')`;
const fermer = `document.querySelector('.lx-win') && document.querySelector('.lx-win').remove()`;
const aller = async (pg, h = '#defi') => { await n.aller(B + `chapitres/${pg}.html`); await p(1300); await n.js(`location.hash = '${h}'`); await p(700); };
async function question(pg, sel, reps) {
  await aller(pg, sel);
  L(`${pg} ${sel} : champs [name=r] = ${await n.js(`document.querySelectorAll('${sel} [name=r]').length`)}`);
  for (const r of reps) {
    await n.js(`(() => { const i = document.querySelector('${sel} [name=r]'); i.value = ${JSON.stringify(r)}; i.dispatchEvent(new Event('input', { bubbles: true })); })()`); await n.js(vider(sel));
    await n.js(`document.querySelector('${sel} [data-a=check]').click()`); L(`  « ${r} » → ${await verdict(sel)}`); await n.js(fermer);
  }
  writeFileSync(`${OUT}/q-${pg}${sel.replace('#', '-')}.png`, await n.image());
}
await question('01-intuition', '#defi', ['1', '7', '4', '9', '7 1 9', ' 1 ', '', '2']);
await question('02-circulaire', '#exo-libre', ['2', '10', '1', '6', '3']);
// ch. 2 : composition d'appels
await aller('02-circulaire');
L(`02-circulaire #defi : boutons ${await n.js(`[...document.querySelectorAll('#defi button')].map(b => b.innerText.trim().replace(/\\s+/g, ' ')).join(' | ')`)}`);
const btn = t => `[...document.querySelectorAll('#defi button')].find(b => b.innerText.trim().startsWith('${t}'))`;
for (const [nom, suite] of [['6 défiler puis 3 enfiler', 'DDDDDDEEE'], ['variante du texte : 5 D, 2 E, 1 D, 1 E', 'DDDDDEEDE'], ['6 défiler seulement', 'DDDDDD'], ['3 défiler, 0 enfiler', 'DDD'], ['enfiler sur file pleine d’abord (EE puis 6 D, 3 E)', 'EEDDDDDDEEE'], ['aucun appel', '']]) {
  await n.js(`document.querySelector('#defi [data-a=clear]').click()`); await p(300); await n.js(vider());
  for (const c of suite) { await n.js(`${btn(c === 'D' ? 'defiler' : 'enfiler')}.click()`); await p(200); }
  await n.js(`document.querySelector('#defi [data-a=check]').click()`); L(`  [${nom}] → ${await verdict()}`); await n.js(fermer);
}
L(`  15ᵉ appel possible ? ${await n.js(`(() => { document.querySelector('#defi [data-a=clear]').click(); const b = ${btn('defiler')}; for (let i = 0; i < 15; i++) b.click(); return [...document.querySelectorAll('#defi button')].filter(b => /^(enfiler|defiler)/.test(b.innerText.trim())).map(b => b.innerText.trim().split('\\n')[0] + (b.disabled ? ' (inactif)' : ' (actif)')).join(', ') + ' ; lignes du programme : ' + (document.querySelector('#defi').innerText.match(/defiler\\(&f\\);/g) || []).length; })()`)}`);
writeFileSync(`${OUT}/q-02-circulaire-composition.png`, await n.image());
// défis de code
const essais = [
  ['03-operations', 'correction du site', null],
  ['03-operations', 'code de départ', 'DEPART'],
  ['03-operations', 'taille - 1 (vrai seulement si tete = 0)', 'int indice_dernier(File *f)\n{\n    return f->taille - 1;\n}\n'],
  ['03-operations', 'modulo oublié', 'int indice_dernier(File *f)\n{\n    return f->tete + f->taille - 1;\n}\n'],
  ['03-operations', 'première case libre au lieu du dernier', 'int indice_dernier(File *f)\n{\n    return (f->tete + f->taille) % CAPACITE;\n}\n'],
  ['04-abstrait', 'correction du site', null],
  ['04-abstrait', 'code de départ', 'DEPART'],
  ['04-abstrait', 'rotation avec while (!est_vide) (boucle infinie)', 'int somme(File *f)\n{\n    int s = 0;\n    while (!est_vide(f)) {\n        int v = premier(f);\n        s += v;\n        defiler(f);\n        enfiler(f, v);\n    }\n    return s;\n}\n'],
  ['04-abstrait', 'longueur relue à chaque tour (i < longueur(f))', 'int somme(File *f)\n{\n    int s = 0;\n    for (int i = 0; i < longueur(f); i++) {\n        int v = premier(f);\n        s += v;\n        defiler(f);\n        enfiler(f, v);\n    }\n    return s;\n}\n'],
  ['04-abstrait', 'un cran de trop (i <= n)', 'int somme(File *f)\n{\n    int s = 0;\n    int n = longueur(f);\n    for (int i = 0; i <= n; i++) {\n        int v = premier(f);\n        s += v;\n        defiler(f);\n        enfiler(f, v);\n    }\n    return s;\n}\n'],
  ['04-abstrait', 'lit le champ taille (interdit par l’énoncé, annoncé non vérifié)', 'int somme(File *f)\n{\n    int s = 0;\n    int n = f->taille;\n    for (int i = 0; i < n; i++) {\n        int v = premier(f);\n        s += v;\n        defiler(f);\n        enfiler(f, v);\n    }\n    return s;\n}\n'],
  ['05-chainee', 'correction du site', null],
  ['05-chainee', 'code de départ', 'DEPART'],
  ['05-chainee', 'free oublié', 'bool retirer_en_tete(FileChainee *f)\n{\n    if (f->tete == NULL) {\n        return false;\n    }\n    f->tete = f->tete->suivant;\n    if (f->tete == NULL) {\n        f->queue = NULL;\n    }\n    f->taille--;\n    return true;\n}\n'],
  ['05-chainee', 'free avant de lire suivant', 'bool retirer_en_tete(FileChainee *f)\n{\n    if (f->tete == NULL) {\n        return false;\n    }\n    Maillon *ancien = f->tete;\n    free(ancien);\n    f->tete = ancien->suivant;\n    if (f->tete == NULL) {\n        f->queue = NULL;\n    }\n    f->taille--;\n    return true;\n}\n'],
  ['05-chainee', 'pas de test de file vide', 'bool retirer_en_tete(FileChainee *f)\n{\n    Maillon *ancien = f->tete;\n    f->tete = ancien->suivant;\n    if (f->tete == NULL) {\n        f->queue = NULL;\n    }\n    free(ancien);\n    f->taille--;\n    return true;\n}\n'],
  ['05-chainee', 'taille non décrémentée', 'bool retirer_en_tete(FileChainee *f)\n{\n    if (f->tete == NULL) {\n        return false;\n    }\n    Maillon *ancien = f->tete;\n    f->tete = ancien->suivant;\n    if (f->tete == NULL) {\n        f->queue = NULL;\n    }\n    free(ancien);\n    return true;\n}\n'],
  ['05-chainee', 'appelle fc_defiler (réponse juste)', 'bool retirer_en_tete(FileChainee *f)\n{\n    return fc_defiler(f);\n}\n'],
  ['06-final', 'correction du site', null],
  ['06-final', 'code de départ', 'DEPART'],
  ['06-final', 'formule de récurrence (contre-exemple du site)', 'int survivant(int n, int k)\n{\n    int r = 0;\n    for (int i = 2; i <= n; i++) {\n        r = (r + k) % i;\n    }\n    return r + 1;\n}\n'],
  ['06-final', 'k crans au lieu de k - 1', 'int survivant(int n, int k)\n{\n    File f;\n    initialiser(&f);\n    for (int i = 1; i <= n; i++) {\n        enfiler(&f, i);\n    }\n    while (longueur(&f) > 1) {\n        for (int j = 0; j < k; j++) {\n            int p = premier(&f);\n            defiler(&f);\n            enfiler(&f, p);\n        }\n        defiler(&f);\n    }\n    return premier(&f);\n}\n'],
  ['06-final', 'while (!est_vide) puis premier', 'int survivant(int n, int k)\n{\n    File f;\n    int dernier = 0;\n    initialiser(&f);\n    for (int i = 1; i <= n; i++) {\n        enfiler(&f, i);\n    }\n    while (!est_vide(&f)) {\n        for (int j = 1; j < k; j++) {\n            int p = premier(&f);\n            defiler(&f);\n            enfiler(&f, p);\n        }\n        dernier = premier(&f);\n        defiler(&f);\n    }\n    return dernier;\n}\n'],
  ['06-final', 'numérote de 0 à n - 1', 'int survivant(int n, int k)\n{\n    File f;\n    initialiser(&f);\n    for (int i = 0; i < n; i++) {\n        enfiler(&f, i);\n    }\n    while (longueur(&f) > 1) {\n        for (int j = 1; j < k; j++) {\n            int p = premier(&f);\n            defiler(&f);\n            enfiler(&f, p);\n        }\n        defiler(&f);\n    }\n    return premier(&f);\n}\n']
];
const depart = async () => { await n.js(`document.querySelector('#defi [data-a=clear]').click()`); await p(300); return n.js(`document.querySelector('#defi textarea').value`); };
for (const [pg, nom, code] of essais) {
  await aller(pg); const dep = await depart();
  const corr = await n.js(`[...document.querySelectorAll('#defi .lx-correction pre, #defi details pre')].map(e => e.textContent)[0] || ''`);
  const tete = dep.match(/^(#include[^\n]*\n)+/)?.[0] || '';
  const src = code === null ? (corr.includes('#include') ? corr : tete + '\n' + corr) : code === 'DEPART' ? dep : tete + '\n' + code;
  await n.js(`(() => { const t = document.querySelector('#defi textarea'); t.value = ${JSON.stringify(src)}; t.dispatchEvent(new Event('input', { bubbles: true })); })()`); await n.js(vider());
  await n.js(`document.querySelector('#defi [data-a=check]').click()`);
  L(`${pg} [${nom}] → ${await verdict()}`); writeFileSync(`${OUT}/q-${pg}-${essais.filter(e => e[0] === pg).findIndex(e => e[1] === nom)}.png`, await n.image()); await n.js(fermer);
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-questions.txt`, log.join('\n'));
