// AJOUT ÉVALUATEUR : défis d'EXP-011 (Q1, Q2) ; bonnes réponses, codes de départ et réponses fausses plausibles soumis dans la page.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(300);
const verdict = async () => { let r = ''; for (let i = 0; i < 80 && !r; i++) { await p(500); r = await n.js(`document.querySelector('#defi .lx-verdict')?.innerText.trim() || ''`); } return r.replace(/\s+/g, ' ').slice(0, 420); };
const vider = `document.querySelector('#defi .lx-verdict') && (document.querySelector('#defi .lx-verdict').innerHTML = '')`;
const fermer = `document.querySelector('.lx-win') && document.querySelector('.lx-win').remove()`;
const aller = async pg => { await n.aller(B + `chapitres/${pg}.html`); await p(1300); await n.js(`location.hash = '#defi'`); await p(700); };
// ch. 1 : composition d'appels
await aller('01-utiliser');
for (const [nom, suite] of [['bonne', ['D', 'D', 6, 8]], ['ordre inversé', ['D', 'D', 8, 6]], ['un seul retrait', ['D', 8]], ['jusqu’au fond', ['D', 'D', 'D', 6]], ['aucun appel', []]]) {
  await n.js(`document.querySelector('#defi [data-a=clear]').click()`); await p(300); await n.js(vider);
  for (const a of suite) {
    if (a === 'D') await n.js(`[...document.querySelectorAll('#defi button')].find(b => b.innerText.startsWith('pile_depiler')).click()`);
    else await n.js(`(() => { const i = document.querySelector('#defi input'); i.value = ${a}; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); [...document.querySelectorAll('#defi button')].find(b => b.innerText.startsWith('pile_empiler')).click(); })()`);
    await p(250);
  }
  await n.js(`document.querySelector('#defi [data-a=check]').click()`); L(`01-utiliser [${nom} : ${suite.join(' ')}] → ${await verdict()}`); await n.js(fermer);
}
L(`  5ᵉ appel possible ? ${await n.js(`(() => { document.querySelector('#defi [data-a=clear]').click(); const b = [...document.querySelectorAll('#defi button')].find(b => b.innerText.startsWith('pile_depiler')); for (let i = 0; i < 5; i++) b.click(); return [...document.querySelectorAll('#defi button')].filter(b => /^pile_/.test(b.innerText)).map(b => b.innerText.trim() + (b.disabled ? ' (inactif)' : ' (actif)')).join(', ') + ' ; programme : ' + document.querySelector('#defi').innerText.split('VOTRE PROGRAMME')[1].split('Valider')[0].replace(/\\s+/g, ' ').slice(0, 200); })()`)}`);
writeFileSync(`${OUT}/q-01-composition.png`, await n.image());
// questions ch. 2 et 5
for (const pg of ['02-entete', '05-opaque']) {
  await aller(pg);
  const champs = await n.js(`document.querySelectorAll('#defi [name=r], #defi input, #defi textarea, #defi select').length`);
  await n.js(vider); await n.js(`document.querySelector('#defi [data-a=check]').click()`);
  L(`${pg} : champs de saisie dans le défi = ${champs} ; Valider → ${await verdict()}`); writeFileSync(`${OUT}/q-${pg}-sans-champ.png`, await n.image());
}
// défis de code
const H = '#include <stdio.h>\n#include "pile.h"\n\n';
const depart = async () => { await n.js(`document.querySelector('#defi [data-a=clear]').click()`); await p(300); return n.js(`document.querySelector('#defi textarea').value`); };
const essais = [
  ['03-contrat', 'correction du site', null],
  ['03-contrat', 'code de départ', 'DEPART'],
  ['03-contrat', 'while (pile_depiler(p) != 0) (erreur fréquente)', 'int pile_somme_en_vidant(Pile *p)\n{\n    int somme = 0;\n    int x;\n    while ((x = pile_depiler(p)) != 0) {\n        somme += x;\n    }\n    return somme;\n}\n'],
  ['03-contrat', 'somme juste sans vider (pile reconstituée)', 'int pile_somme_en_vidant(Pile *p)\n{\n    Pile aux;\n    int somme = 0;\n    pile_initialiser(&aux);\n    while (!pile_est_vide(p)) {\n        int x = pile_depiler(p);\n        somme += x;\n        pile_empiler(&aux, x);\n    }\n    while (!pile_est_vide(&aux)) {\n        pile_empiler(p, pile_depiler(&aux));\n    }\n    return somme;\n}\n'],
  ['03-contrat', 'oublie le dernier élément', 'int pile_somme_en_vidant(Pile *p)\n{\n    int somme = 0;\n    while (pile_taille(p) > 1) {\n        somme += pile_depiler(p);\n    }\n    return somme;\n}\n'],
  ['04-client', 'correction du site', null],
  ['04-client', 'code de départ', 'DEPART'],
  ['04-client', 'pile non remise', 'int pile_compter(Pile *p, int v)\n{\n    Pile aux;\n    int n = 0;\n    pile_initialiser(&aux);\n    while (!pile_est_vide(p)) {\n        int x = pile_depiler(p);\n        if (x == v) {\n            n++;\n        }\n        pile_empiler(&aux, x);\n    }\n    return n;\n}\n'],
  ['04-client', 'ordre inversé (trois renversements)', 'int pile_compter(Pile *p, int v)\n{\n    Pile aux;\n    Pile aux2;\n    int n = 0;\n    pile_initialiser(&aux);\n    pile_initialiser(&aux2);\n    while (!pile_est_vide(p)) {\n        int x = pile_depiler(p);\n        if (x == v) {\n            n++;\n        }\n        pile_empiler(&aux, x);\n    }\n    while (!pile_est_vide(&aux)) {\n        pile_empiler(&aux2, pile_depiler(&aux));\n    }\n    while (!pile_est_vide(&aux2)) {\n        pile_empiler(p, pile_depiler(&aux2));\n    }\n    return n;\n}\n'],
  ['04-client', 'lit les champs (interdit par l’énoncé, annoncé non vérifié)', 'int pile_compter(Pile *p, int v)\n{\n    int n = 0;\n    int i;\n    for (i = 0; i < p->taille; i++) {\n        if (p->donnees[i] == v) {\n            n++;\n        }\n    }\n    return n;\n}\n'],
  ['06-implementations', 'correction du site', null],
  ['06-implementations', 'code de départ', 'DEPART'],
  ['06-implementations', 'occurrence la plus profonde', 'bool pile_ramener(Pile *p, int v)\n{\n    Pile aux;\n    int vu = 0;\n    int k = 0;\n    pile_initialiser(&aux);\n    while (!pile_est_vide(p)) {\n        int x = pile_depiler(p);\n        k++;\n        if (x == v) {\n            vu = k;\n        }\n        pile_empiler(&aux, x);\n    }\n    k = pile_taille(&aux);\n    while (!pile_est_vide(&aux)) {\n        int x = pile_depiler(&aux);\n        if (k != vu) {\n            pile_empiler(p, x);\n        }\n        k--;\n    }\n    if (vu != 0) {\n        pile_empiler(p, v);\n    }\n    return vu != 0;\n}\n'],
  ['06-implementations', 'v reposé avant les autres', 'bool pile_ramener(Pile *p, int v)\n{\n    Pile aux;\n    bool trouve = false;\n    pile_initialiser(&aux);\n    while (!pile_est_vide(p) && !trouve) {\n        int x = pile_depiler(p);\n        if (x == v) {\n            trouve = true;\n        } else {\n            pile_empiler(&aux, x);\n        }\n    }\n    if (trouve) {\n        pile_empiler(p, v);\n    }\n    while (!pile_est_vide(&aux)) {\n        pile_empiler(p, pile_depiler(&aux));\n    }\n    return trouve;\n}\n'],
  ['06-implementations', 'empile v avant de le retirer (pile pleine)', 'bool pile_ramener(Pile *p, int v)\n{\n    Pile aux;\n    bool trouve = false;\n    pile_initialiser(&aux);\n    while (!pile_est_vide(p) && !trouve) {\n        int x = pile_depiler(p);\n        pile_empiler(&aux, x);\n        if (x == v) {\n            trouve = true;\n        }\n    }\n    if (trouve) {\n        pile_depiler(&aux);\n    }\n    while (!pile_est_vide(&aux)) {\n        pile_empiler(p, pile_depiler(&aux));\n    }\n    if (trouve) {\n        pile_empiler(p, v);\n    }\n    return trouve;\n}\n'],
  ['06-implementations', 'sommet lu sans test (pile vide)', 'bool pile_ramener(Pile *p, int v)\n{\n    Pile aux;\n    bool trouve = false;\n    pile_initialiser(&aux);\n    if (pile_sommet(p) == v) {\n        return true;\n    }\n    while (!pile_est_vide(p) && !trouve) {\n        int x = pile_depiler(p);\n        if (x == v) {\n            trouve = true;\n        } else {\n            pile_empiler(&aux, x);\n        }\n    }\n    while (!pile_est_vide(&aux)) {\n        pile_empiler(p, pile_depiler(&aux));\n    }\n    if (trouve) {\n        pile_empiler(p, v);\n    }\n    return trouve;\n}\n']
];
for (const [pg, nom, code] of essais) {
  await aller(pg); const dep = await depart();
  const corr = await n.js(`[...document.querySelectorAll('#defi .lx-correction pre, #defi details pre')].map(e => e.textContent)[0] || ''`);
  const src = code === null ? (corr.includes('#include') ? corr : H + corr) : code === 'DEPART' ? dep : (dep.match(/^(#include[^\n]*\n)+/)?.[0] || H) + '\n' + code;
  await n.js(`(() => { const t = document.querySelector('#defi textarea'); t.value = ${JSON.stringify(src)}; t.dispatchEvent(new Event('input', { bubbles: true })); })()`); await n.js(vider);
  await n.js(`document.querySelector('#defi [data-a=check]').click()`);
  L(`${pg} [${nom}] → ${await verdict()}`); writeFileSync(`${OUT}/q-${pg}-${nom.split(' ')[0].replace(/\W/g, '') || 'x'}-${essais.filter(e => e[0] === pg).findIndex(e => e[1] === nom)}.png`, await n.image()); await n.js(fermer);
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-questions.txt`, log.join('\n'));
