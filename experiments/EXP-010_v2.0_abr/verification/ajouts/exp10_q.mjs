// AJOUT ÉVALUATEUR : réponses fausses plausibles soumises aux défis (Q1), dans la page.
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = (ms) => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]').click()`); await p(300);
const H = '#include <stdio.h>\n#include <stdbool.h>\n#include <stdlib.h>\n#include "abr.h"\n\n';
const verdict = async () => { let r = ''; for (let i = 0; i < 80 && !r; i++) { await p(500); r = await n.js(`document.querySelector('#defi .lx-verdict')?.innerText.trim() || ''`); } return r.replace(/\s+/g, ' ').slice(0, 320); };
// questions du ch. 1
await n.aller(B + 'chapitres/01-definition.html'); await p(1000); await n.js(`location.hash = '#defi'`); await p(600);
for (const v of ['13', '5', '4', '2', '3']) {
  await n.js(`(() => { const i = document.querySelector('#defi input[name=r]'); i.value = '${v}'; i.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('#defi .lx-verdict').innerHTML = ''; })()`);
  await n.js(`document.querySelector('#defi [data-a=check]').click()`); L(`01-definition « ${v} » → ${await verdict()}`);
}
const essais = [
  ['02-recherche', 'itérative (contre-exemple du site)', 'bool appartient(Noeud *a, int cle)\n{\n    while (a != NULL) {\n        if (cle == a->cle) {\n            return true;\n        }\n        if (cle < a->cle) {\n            a = a->gauche;\n        } else {\n            a = a->droit;\n        }\n    }\n    return false;\n}\n'],
  ['02-recherche', 'récursive dans les deux sous-arbres (juste, O(n))', 'bool appartient(Noeud *a, int cle)\n{\n    if (a == NULL) {\n        return false;\n    }\n    if (a->cle == cle) {\n        return true;\n    }\n    return appartient(a->gauche, cle) || appartient(a->droit, cle);\n}\n'],
  ['02-recherche', 'oubli du test NULL', 'bool appartient(Noeud *a, int cle)\n{\n    if (cle == a->cle) {\n        return true;\n    }\n    if (cle < a->cle) {\n        return appartient(a->gauche, cle);\n    }\n    return appartient(a->droit, cle);\n}\n'],
  ['03-insertion', 'résultat non raccroché', 'Noeud *ajouter(Noeud *a, int cle)\n{\n    if (a == NULL) {\n        Noeud *n = malloc(sizeof(Noeud));\n        n->cle = cle;\n        n->gauche = NULL;\n        n->droit = NULL;\n        return n;\n    }\n    if (cle < a->cle) {\n        ajouter(a->gauche, cle);\n    } else if (cle > a->cle) {\n        ajouter(a->droit, cle);\n    }\n    return a;\n}\n'],
  ['03-insertion', 'doublons à droite', 'Noeud *ajouter(Noeud *a, int cle)\n{\n    if (a == NULL) {\n        Noeud *n = malloc(sizeof(Noeud));\n        n->cle = cle;\n        n->gauche = NULL;\n        n->droit = NULL;\n        return n;\n    }\n    if (cle < a->cle) {\n        a->gauche = ajouter(a->gauche, cle);\n    } else {\n        a->droit = ajouter(a->droit, cle);\n    }\n    return a;\n}\n'],
  ['04-parcours', 'compte les NULL', 'int nb_feuilles(Noeud *a)\n{\n    if (a == NULL) {\n        return 1;\n    }\n    return nb_feuilles(a->gauche) + nb_feuilles(a->droit);\n}\n'],
  ['04-parcours', 'compte les nœuds', 'int nb_feuilles(Noeud *a)\n{\n    if (a == NULL) {\n        return 0;\n    }\n    return 1 + nb_feuilles(a->gauche) + nb_feuilles(a->droit);\n}\n'],
  ['05-suppression', 'sans free', 'Noeud *supprimer_min(Noeud *a)\n{\n    if (a == NULL) {\n        return NULL;\n    }\n    if (a->gauche == NULL) {\n        return a->droit;\n    }\n    a->gauche = supprimer_min(a->gauche);\n    return a;\n}\n'],
  ['05-suppression', 'renvoie NULL au lieu de l\'enfant droit', 'Noeud *supprimer_min(Noeud *a)\n{\n    if (a == NULL) {\n        return NULL;\n    }\n    if (a->gauche == NULL) {\n        free(a);\n        return NULL;\n    }\n    a->gauche = supprimer_min(a->gauche);\n    return a;\n}\n'],
  ['05-suppression', 'lit a->droit après free', 'Noeud *supprimer_min(Noeud *a)\n{\n    if (a == NULL) {\n        return NULL;\n    }\n    if (a->gauche == NULL) {\n        free(a);\n        return a->droit;\n    }\n    a->gauche = supprimer_min(a->gauche);\n    return a;\n}\n'],
  ['06-final', 'bornes larges (<, >)', 'bool est_abr(Noeud *a, int min, int max)\n{\n    if (a == NULL) {\n        return true;\n    }\n    if (a->cle < min || a->cle > max) {\n        return false;\n    }\n    return est_abr(a->gauche, min, a->cle) && est_abr(a->droit, a->cle, max);\n}\n'],
  ['06-final', 'bornes non resserrées + enfants stricts', 'bool est_abr(Noeud *a, int min, int max)\n{\n    if (a == NULL) {\n        return true;\n    }\n    if (a->gauche != NULL && a->gauche->cle >= a->cle) {\n        return false;\n    }\n    if (a->droit != NULL && a->droit->cle <= a->cle) {\n        return false;\n    }\n    return est_abr(a->gauche, min, max) && est_abr(a->droit, min, max);\n}\n'],
  ['06-final', 'bornes inversées à droite', 'bool est_abr(Noeud *a, int min, int max)\n{\n    if (a == NULL) {\n        return true;\n    }\n    if (a->cle <= min || a->cle >= max) {\n        return false;\n    }\n    return est_abr(a->gauche, min, a->cle) && est_abr(a->droit, min, max);\n}\n']
];
for (const [pg, nom, code] of essais) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1000); await n.js(`location.hash = '#defi'`); await p(700);
  await n.js(`(() => { const t = document.querySelector('#defi textarea'); t.value = ${JSON.stringify(H)} + ${JSON.stringify(code)}; t.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('#defi .lx-verdict').innerHTML = ''; })()`);
  await n.js(`document.querySelector('#defi [data-a=check]').click()`);
  L(`${pg} [${nom}] → ${await verdict()}`); writeFileSync(`${OUT}/q-${pg}-${nom.split(' ')[0].replace(/\W/g, '')}.png`, await n.image());
  await n.js(`document.querySelector('.lx-win') && document.querySelector('.lx-win').remove()`);
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-questions.txt`, log.join('\n'));
