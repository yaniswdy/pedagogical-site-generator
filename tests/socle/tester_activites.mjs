// Teste laboratoires, vues, exercices et défis sur le site de démonstration activites/, et compare leurs programmes à GCC.
// Usage : node tests/socle/tester_activites.mjs   (écrit resultats/activites.md et activites.png ; SOCLE_NAVIGATEUR : autre navigateur, résultats affichés seulement)
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ouvrir, pause } from './navigateur.mjs';

const ICI = dirname(fileURLToPath(import.meta.url)), SITE = pathToFileURL(join(ICI, 'activites')).href + '/', TMP = mkdtempSync(join(tmpdir(), 'activites-')), groupes = [], images = [];
let echecs = 0, nf = 0;
const groupe = (t) => { groupes.push([t, []]); console.log('\n' + t); };
function verifier(nom, ok, detail = '') { if (!ok) echecs++; groupes.at(-1)[1].push([nom.replace(/\|/g, '\\|'), ok ? 'ok' : 'ÉCHEC']); console.log(ok ? '  ok     ' : '  ÉCHEC  ', nom, ok ? '' : detail); }
function gcc(src) { // -Werror : un exemple de cours doit compiler sans avertissement
  const c = join(TMP, `p${++nf}.c`), exe = c.replace('.c', '.exe'); writeFileSync(c, src);
  const r = spawnSync('gcc', ['-std=c11', '-Wall', '-Wextra', '-Werror', '-Wno-unused-but-set-variable', '-I', join(ICI, 'simulation'), c, '-o', exe], { encoding: 'utf8' });
  if (r.status) return { refus: r.stderr.slice(0, 400) };
  const x = spawnSync(exe, { encoding: 'utf8', timeout: 5000 }); return { sortie: x.stdout.replace(/\r\n/g, '\n'), code: x.status };
}

const n = await ouvrir(), T = (s) => JSON.stringify(s);
const texte = (s) => n.js(`document.querySelector(${T(s)})?.textContent ?? ''`), clic = async (s) => { if (!await n.js(`(() => { const b = document.querySelector(${T(s)}); if (!b || b.disabled) return false; b.click(); return true; })()`)) throw new Error('Bouton absent ou inactif : ' + s); };
const mettre = (s, v) => n.js(`(() => { const a = document.querySelector(${T(s)}); a.value = ${T(String(v))}; a.dispatchEvent(new Event('input')); })()`);
async function attendre(expr, ms = 9000) { for (let t = 0; t < ms; t += 50) { if (await n.js(expr).catch(() => false)) return true; await pause(50); } return false; }
const section = async (id) => { await n.js(`location.hash = '#${id}'`); await pause(120); };
const niveaux = () => n.js('Socle.Parcours.niveaux().map((l) => l.state).join(" ")');
const simuler = (src, notion) => n.js(`(() => { const m = Socle.Moteur.creer(${T(src)}, ${notion}); if (m.erreur) return m.erreur; let e, d; while ((e = m.pas())) d = e; return d.erreur || { sortie: d.sortie, code: +/renvoie (-?\\d+)\\.$/.exec(d.explication)[1] }; })()`);
const op = async (i) => { await clic(`.lx-ops [data-op="${i}"]`); await attendre('!document.querySelector(".lx-ops [data-op=\\"0\\"]").disabled || !document.querySelector(".lx-lab-pas").hidden'); };
const pile = () => n.js(`[...document.querySelectorAll('#labo .lx-slot.is-on b')].map((b) => b.textContent).reverse().join(' ')`), chaines = (z) => n.js(`document.querySelector('${z} .lx-liens-zone').getAttribute('aria-label')`);
const journal = () => n.js(`document.querySelector('.lx-log li').textContent`), traits = (z) => n.js(`[...document.querySelectorAll('${z} svg > path')].map((p) => p.dataset.lien).sort().join(' ')`);
const valider = async (z) => { await clic(`${z} [data-a=check]`); await attendre(`!!document.querySelector('${z} .lx-verdict').textContent`, 12000); return texte(`${z} .lx-verdict`); };
/* état de la pile recalculé par GCC : le programme du laboratoire, terminé par un affichage */
const memeQueGcc = async (fin) => { const src = await n.js('Activites.labo.source()'); return gcc(src.replace(/ {4}return 0;\n\}\n$/, `    printf("@");\n    ${fin}\n    return 0;\n}\n`)); };
const CH = { piles: '01-piles.html', listes: '02-listes.html', recursivite: '03-recursivite.html' };

groupe('Programmes des pages : acceptés par GCC sans avertissement, même résultat que la simulation');
await n.taille(1440, 900, true);
for (const [id, p] of Object.entries(CH)) {
  await n.aller(SITE + 'chapitres/' + p);
  const pr = await n.js(`({ code: document.querySelector('#code textarea').value, corr: [...document.querySelectorAll('#defi .lx-correction pre code, #defi .lx-correction .lx-code-body code')].map((c) => c.textContent)[0], cas: (Activites.cas || []).map((c) => c.suite) })`);
  for (const [nom, src] of [['exemple modifiable', pr.code], ...pr.cas.map((s, i) => ['correction du défi, essai ' + (i + 1), pr.corr + '\n' + s])]) {
    const s = await simuler(src, `Notions.${id}`), g = gcc(src); verifier(`${id} : ${nom}`, !g.refus && s.sortie === g.sortie && s.code === g.code, T([s, g]));
  }
}

groupe('Laboratoire des piles');
await n.aller(SITE + 'chapitres/01-piles.html'); await section('labo');
verifier('état de départ : 10 20 30', await pile() === '10 20 30');
await mettre('[data-v=v]', 42); await op(0); verifier('empiler 42 : vue, état et journal concordent', await pile() === '10 20 30 42' && /Taille4 \/ 6Sommet42/.test(await texte('#labo .lx-state')) && /empiler\(&p, 42\);p\.donnees\[3\] = 42, p\.sommet = 4/.test(await journal()), await journal() + await texte('#labo .lx-state'));
await op(2); verifier('consulter : valeur affichée, pile inchangée', await pile() === '10 20 30 42' && /affiche 42/.test(await journal()), await journal());
await op(1); verifier('dépiler : 42 retiré', await pile() === '10 20 30' && /x = 42/.test(await journal()), await journal());
for (const v of [1, 2, 3]) { await mettre('[data-v=v]', v); await op(0); }
await mettre('[data-v=v]', 99); await op(0); verifier('pile pleine : refus expliqué, rien n’est écrit', await pile() === '10 20 30 1 2 3' && /pleine/.test(await texte('#labo .lx-feedback')) && /Pleine/.test(await texte('#labo .lx-state')));
images.push(['Laboratoire : pile pleine', await n.image()]);
{ const g = await memeQueGcc('afficher_pile(&p);'); verifier('le programme construit donne la même pile avec GCC', g.sortie?.split('@')[1] === `[ ${await pile()} ]\n`, T(g)); }
await mettre('[data-v=v]', '3.5'); await op(0); verifier('valeur non entière refusée avant toute instruction', /entier/.test(await texte('#labo .lx-feedback')) && await pile() === '10 20 30 1 2 3');
await op(3); await op(1); verifier('dépiler une pile vide : refusé, instruction non gardée', /pile vide/.test(await texte('#labo .lx-feedback')) && /refusé/.test(await journal()) && !/initialiser\(&p\);\s+x = depiler/.test(await n.js('Activites.labo.source()').then((s) => s.slice(-70))), await n.js('Activites.labo.source()'));
await pause(1000); await mettre('[data-v=v]', 8); await op(0); verifier('le laboratoire continue après un refus', await pile() === '8');
await clic('[data-p=editeur]'); await pause(200);
verifier('« Modifier ce programme » ouvre le même programme dans l’éditeur', await n.js(`document.querySelector('#code textarea').value === Activites.labo.source() && !document.querySelector('#code').hidden`));
for (let i = 0; i < 60 && await texte('#code .lx-status') !== 'Terminé'; i++) await clic('#code [data-c=step]');
verifier('rejoué dans l’éditeur, il donne le même état que le laboratoire', await n.js(`[...document.querySelectorAll('#code .lx-slot.is-on b')].map((b) => b.textContent).join()`) === '8' && /p\.sommet int 1|p\.sommetint1/.test(await texte('#code .lx-vars tbody')), await texte('#code .lx-vars tbody'));

groupe('Laboratoire des listes');
await n.aller(SITE + 'chapitres/02-listes.html'); await section('labo');
verifier('départ : deux maillons reliés, deux pointeurs', /^tete → 7 → 3 → NULL ; p → 7 → 3 → NULL ; m → NULL$/.test(await chaines('#labo')) && await traits('#labo') === '2>1', await chaines('#labo') + await traits('#labo'));
await n.js(`window.vuesEtapes = []; new MutationObserver(() => vuesEtapes.push(document.querySelector('#labo .lx-liens-zone').getAttribute('aria-label'))).observe(document.querySelector('#labo .lx-liens-zone'), { attributes: true })`);
await clic('.lx-ops [data-op="1"]'); await pause(2000); images.push(['Laboratoire : insertion en cours, quatre instructions', await n.image()]);
await attendre('!document.querySelector(".lx-ops [data-op=\\"0\\"]").disabled');
verifier('insérer après p : les quatre étapes sont montrées', await n.js(`['m → ? → ?', 'm → 5 → ?', 'tete → 7 → 3 → NULL ; p → 7 → 3 → NULL ; m → 5 → 3 → NULL', 'tete → 7 → 5 → 3 → NULL'].every((t) => vuesEtapes.some((v) => v.includes(t)))`), T(await n.js('vuesEtapes')));
verifier('les flèches suivent les liens', await traits('#labo') === '2>3 3>1', await traits('#labo'));
await op(2); await op(2); await op(2); verifier('p avance jusqu’à NULL', /p → NULL/.test(await chaines('#labo')));
await op(2); verifier('avancer depuis NULL : refusé et expliqué', /`?p`? vaut NULL/.test(await texte('#labo .lx-feedback')) && /refusé/.test(await journal()), await texte('#labo .lx-feedback')); await pause(1000);
await op(3); await op(4); verifier('retirer la tête : p désigne une mémoire libérée, signalée', /p → mémoire libérée/.test(await chaines('#labo')) && /libéré/.test(await texte('#labo .lx-state')), await chaines('#labo'));
{ const g = await memeQueGcc('afficher_liste(tete);'), s = (await chaines('#labo')).split(' ; ')[0].replace('tete → ', '').replace(/→/g, '->') + '\n'; verifier('le programme construit donne la même liste avec GCC', g.sortie?.split('@')[1] === s, T([g, s])); }

groupe('Laboratoire de la récursivité');
await n.aller(SITE + 'chapitres/03-recursivite.html'); await section('labo'); await clic('.lx-ops [data-op="0"]');
const cartes = () => n.js(`[...document.querySelectorAll('#labo .lx-appels li')].map((l) => l.querySelector('code').textContent + ':' + l.querySelector('em').textContent).join(' ')`);
verifier('pas à pas : l’étudiant commande', await cartes() === 'fact(3):en cours main():en attente' && !await n.js('document.querySelector(".lx-lab-pas").hidden'), await cartes());
for (let i = 0; i < 20 && !/renvoie/.test(await cartes()); i++) await clic('[data-p=suite]');
verifier('cas d’arrêt : quatre appels empilés, le dernier renvoie 1', await cartes() === 'fact(0):renvoie 1 fact(1):en attente fact(2):en attente fact(3):en attente main():en attente', await cartes());
images.push(['Laboratoire : appels en attente', await n.image()]);
const rendus = []; for (let i = 0; i < 20 && !await n.js('document.querySelector(".lx-lab-pas").hidden'); i++) { const m = /renvoie (\d+)/.exec(await cartes()); if (m) rendus.push(m[1]); await clic('[data-p=suite]'); }
verifier('remontée : 1, 1, 2, 6, puis r = 6', rendus.join() === '1,1,2,6' && /r6/.test(await texte('#labo .lx-state')), rendus.join());
await mettre('[data-v=n]', -1); await clic('.lx-ops [data-op="0"]'); await clic('[data-p=fin]'); verifier('sans cas d’arrêt atteint : arrêt expliqué, programme inchangé', /refusée/.test(await texte('#labo .lx-feedback')) && /appels/.test(await texte('#labo .lx-feedback')), await texte('#labo .lx-feedback'));

groupe('Thèmes clair et sombre');
/* contraste texte / fond (WCAG) des vues animées, de l'éditeur et du défi, dans le thème courant */
const contraste = () => n.js(`(() => { const lum = (c) => { const [r, g, b] = c.match(/[\\d.]+/g).map(Number); return [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0); };
  const fond = (e) => { for (; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (!/rgba\\(.*, 0\\)$|transparent/.test(c)) return c; } return 'rgb(255,255,255)'; };
  return Math.min(...['#labo .lx-appels li', '#labo .lx-state dd', '#labo .lx-feedback', '#code .lx-editor', '#defi .lx-chal'].map((q) => document.querySelector(q)).filter(Boolean).map((e) => { const a = lum(getComputedStyle(e).color), b = lum(fond(e)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); })).toFixed(1); })()`);
const theme = () => n.js(`document.querySelector('.lx').getAttribute('data-theme')`);
const t0 = await theme(), c0 = await contraste(); await clic('.lx-theme'); await pause(150); const t1 = await theme(), c1 = await contraste();
verifier('bascule de thème : contraste du texte ≥ 4,5 dans les deux thèmes', t0 !== t1 && +c0 >= 4.5 && +c1 >= 4.5, `${t0} ${c0} / ${t1} ${c1}`);
images.push(['Laboratoire en thème ' + (t1 === 'archipel' ? 'sombre' : 'clair'), await n.image()]);
await n.aller(SITE + 'chapitres/01-piles.html'); verifier('thème retenu d’une page à l’autre', await theme() === t1, await theme());
await clic('.lx-theme'); await pause(150);

groupe('Exercices et défis');
await n.aller(SITE + 'index.html'); await n.js('localStorage.clear()'); await n.aller(SITE + 'chapitres/01-piles.html');
verifier('indices et correction cachés au départ', await n.js(`[...document.querySelectorAll('.lx-indice, .lx-correction')].every((d) => d.hidden) && document.querySelector('#exo [data-a=corr]').hidden`));
verifier('sans réponse : demandé, non compté', /Réponse manquante/.test(await valider('#exo')));
await n.js(`document.querySelector('#exo [value="1"]').click()`); verifier('réponse fausse : retour propre à cette erreur', /à la base/.test(await valider('#exo')));
await n.js(`document.querySelector('#exo [value="2"]').click()`); verifier('bonne réponse : rejouée, puis expliquée', /Bonne réponse.*3, puis 2/.test(await valider('#exo')) && await texte('#exo .lx-slot.is-top b') === '1');
verifier('un exercice ne valide pas le niveau', /^current locked locked$/.test(await niveaux()), await niveaux());
for (const s of ['labo', 'code', 'defi']) await section(s);
const ajouter = async (l) => { for (const x of l) if (x === null) await clic('#defi [data-n="0"]'); else { await mettre('#defi [data-v=v]', x); await clic('#defi [data-n="1"]'); } };
await ajouter([null, 50]); let v = await valider('#defi'); verifier('défi : état faux décrit précisément', /contient 4 éléments au lieu de 3/.test(v) && !/Le sommet vaut/.test(v), v);
images.push(['Défi : retour explicatif', await n.image()]);
await clic('#defi [data-a=hint]'); await clic('#defi [data-a=hint]'); verifier('indices donnés un par un', await n.js(`document.querySelectorAll('#defi .lx-hint').length`) === 2 && await n.js(`document.querySelector('#defi [data-a=corr]').hidden`));
await clic('#defi [data-a=clear]'); await ajouter([null, null, null, null]); verifier('nombre d’appels limité', await n.js(`document.querySelector('#defi [data-n="0"]').disabled`));
v = await valider('#defi'); verifier('pile vidée : expliqué', /0 élément.*vide/.test(v), v);
await clic('#defi [data-a=clear]'); await ajouter([null, null, 50]); await clic('#defi [data-a=check]'); await attendre('!!document.querySelector("#defi .lx-win")');
verifier('réussite : niveau suivant débloqué, score sans pénalité des essais faux, 2 indices (10 − 2)', await niveaux() === 'done current locked' && /8\/10/.test(await texte('#defi .lx-win')) && /Niveau 02 débloqué/.test(await texte('#defi .lx-win')), await niveaux() + await texte('#defi .lx-win'));
await pause(100); verifier('après réussite, la correction est visible sous l’écran de réussite', await n.js(`document.querySelector('#defi .lx-correction').getBoundingClientRect().top >= document.querySelector('#defi .lx-win').getBoundingClientRect().bottom`));

await n.aller(SITE + 'chapitres/02-listes.html');
await clic('#exo [data-n="2"]'); await clic('#exo [data-n="1"]'); v = await valider('#exo'); verifier('liste, exercice : erreur de maillon expliquée', /9 -> 4 -> 3 -> NULL.*où doit être p/.test(v), v);
await clic('#exo [data-a=clear]'); for (const i of [1, 0, 2]) await clic(`#exo [data-n="${i}"]`); verifier('liste, exercice : autre ordre correct accepté', /Bonne réponse/.test(await valider('#exo')));
for (const s of ['labo', 'code', 'defi']) await section(s);
const depart = await n.js(`document.querySelector('#defi textarea').value`), ecrire = (c) => mettre('#defi textarea', depart.replace('/* à compléter */', c));
v = await valider('#defi'); verifier('code incomplet : essai, attendu et obtenu affichés', /inserer_apres\(t, 5\).*attendu 7 -> 5 -> 3 -> NULL, obtenu 7 -> 3 -> NULL/.test(v), v);
await ecrire('p->suivant = m; m->suivant = p->suivant;'); v = await valider('#defi'); verifier('liens dans le mauvais ordre : boucle détectée', /boucle/.test(v), v);
await ecrire('m->suivant = p->suivant; p->suivant = m'); v = await valider('#defi'); verifier('erreur de syntaxe : ligne indiquée et marquée', /Erreur de syntaxe.*Ligne \d+/.test(v) && !!await texte('#defi .lx-ed-gutter .is-error'), v);
await ecrire('m->suivant = p ? p->suivant : NULL; p->suivant = m;'); v = await valider('#defi'); verifier('instruction non prise en charge : dite comme telle, pas comme une faute', /Non pris en charge par la simulation/.test(v), v);
verifier('rien n’a été exécuté : la vue ne garde pas l’essai précédent', await chaines('#defi') === 'Aucun pointeur' && await texte('#defi .lx-viz-label') === 'Simulation', await chaines('#defi'));
images.push(['Défi : instruction non prise en charge', await n.image()]);
await mettre('#defi textarea', depart.replace('inserer_apres', 'autre')); v = await valider('#defi'); verifier('fonction renommée : erreur située dans le programme de vérification', /Programme de vérification.*inserer_apres/.test(v), v);
verifier('correction proposée après trois erreurs', !await n.js(`document.querySelector('#defi [data-a=corr]').hidden`)); await clic('#defi [data-a=corr]'); verifier('correction lisible', /la suite reste accessible/.test(await texte('#defi .lx-correction')) && await n.js(`document.querySelector('#defi .lx-correction').open`));
await clic('#defi [data-a=clear]'); verifier('« Code de départ » rend le texte initial', await n.js(`document.querySelector('#defi textarea').value`) === depart);
await ecrire('m->suivant = p->suivant;\n    p->suivant = m;'); await clic('#defi [data-a=check]'); await pause(300); await mettre('#defi textarea', depart); await pause(1500); verifier('modifier le code pendant la vérification l’annule', await niveaux() === 'done current locked' && !await texte('#defi .lx-verdict'), await texte('#defi .lx-verdict'));
await ecrire('m->suivant = p->suivant;\n    p->suivant = m;'); await clic('#defi [data-a=check]'); await attendre('!!document.querySelector("#defi .lx-win")', 12000); verifier('code juste : niveau validé', await niveaux() === 'done done current', await niveaux());

await n.aller(SITE + 'chapitres/03-recursivite.html'); await mettre('#exo [name=r]', 3); verifier('récursivité, exercice : réponse 3 expliquée', /fact\(0\)/.test(await valider('#exo')));
for (const s of ['labo', 'code', 'defi']) await section(s);
const somme = (c) => mettre('#defi textarea', '#include <stdio.h>\n\nint somme(int n)\n{\n    ' + c + '\n}\n');
await somme('return 10;'); v = await valider('#defi'); verifier('réponse codée en dur : rejetée par un autre essai', /somme\(0\) : attendu 0, obtenu 10/.test(v), v);
await somme('int s = 0; for (int i = 1; i <= n; i++) s += i; return s;'); v = await valider('#defi'); verifier('boucle interdite dans ce défi : signalée', /for/.test(v) && /Non pris en charge/.test(v), v);
await somme('return n + somme(n - 1);'); v = await valider('#defi'); verifier('cas d’arrêt oublié : arrêt expliqué', /s’arrête/.test(v) && /appels/.test(v), v);
{ // exigences de méthode (EXP-009, Q1) : jugées par Socle.Defi.examiner, la fonction qu'utilise « Vérifier », sur les essais de ce défi
  const ex = (exig, fn, code) => n.js(`(() => { const x = Socle.Defi.examiner({ notion: Object.assign({}, Notions.recursivite, { instructions: ['si', 'fonctions'] }), cas: Activites.cas, fonction: ${JSON.stringify(fn)}, exigences: ${JSON.stringify(exig)} }, ${JSON.stringify('#include <stdio.h>\n\n' + code)}); return (x.r.erreur ? 'ERREUR ' : '') + x.raisons.join(' '); })()`);
  const ACC = (corps) => 'int somme_acc(int n, int acc)\n{\n    if (n == 0) {\n        return acc;\n    }\n    ' + corps + '\n}\n\nint somme(int n)\n{\n    return somme_acc(n, 0);\n}\n';
  const DIRECT = 'int somme(int n)\n{\n    if (n == 0) {\n        return 0;\n    }\n    return n + somme(n - 1);\n}\n';
  verifier('exigence « récursive » : solution récursive acceptée', await ex(['recursive'], 'somme', DIRECT) === '');
  verifier('exigence « récursive » : formule juste sans appel récursif refusée', /ne s’appelle pas elle-même/.test(await ex(['recursive'], 'somme', 'int somme(int n)\n{\n    return n * (n + 1) / 2;\n}\n')));
  verifier('exigence « terminale » : accumulateur et appel terminal acceptés', await ex(['recursive', 'terminale'], 'somme_acc', ACC('return somme_acc(n - 1, acc + n);')) === '');
  v = await ex(['recursive', 'terminale'], 'somme_acc', ACC('return n + somme_acc(n - 1, acc);'));
  verifier('exigence « terminale » : solution juste mais non terminale refusée, ligne indiquée', /Ligne 8 : l’appel à .*somme_acc.* n’est pas terminal/.test(v) && !/ERREUR|attendu/.test(v), v);
  verifier('exigence « terminale » : récursion directe non terminale refusée (cas d’EXP-009)', /n’est pas terminal/.test(await ex(['terminale'], 'somme', DIRECT)));
  verifier('exigences : une solution fausse reste jugée d’abord sur les essais', /attendu/.test(await ex(['terminale'], 'somme_acc', ACC('return somme_acc(n - 1, acc);'))));
}
await somme('if (n == 0) return 0; return n + somme(n - 1);'); await clic('#defi [data-a=check]'); await attendre('!!document.querySelector("#defi .lx-win")', 12000); verifier('dernier défi : cours terminé', await niveaux() === 'done done done' && /Cours terminé/.test(await texte('#defi .lx-win')), await niveaux());
images.push(['Défi réussi, relié à la progression', await n.image()]);

groupe('V2.1 : défauts constatés d’EXP-010 à EXP-013');
await n.aller(SITE + 'chapitres/01-piles.html');
await n.js(`(() => { const N = Notions.piles, m = document.querySelector('main'), A = '#include <stdio.h>\\n#include "pile.h"\\n\\nint main(void)\\n{\\n    Pile p;\\n    initialiser(&p);\\n    empiler(&p, 10);\\n';
  for (const id of ['r-labo', 'r-quest', 'r-appels', 'r-nue']) { const d = document.createElement('div'); d.id = id; d.className = 'lx-exo'; d.innerHTML = '<div class="lx-goal"><p>Énoncé</p></div>'; m.append(d); }
  window.V = { N, A }; Socle.Labo.mount(document.querySelector('#r-labo'), { titre: 'x', notion: N, avant: A, apres: '    initialiser(&p);\\n    return 0;\\n}\\n', operations: [{ titre: 'Empiler', code: 'empiler(&p, 7);' }] });
  Socle.Defi.mount(document.querySelector('#r-quest'), { notion: N, reponse: '3', retours: { 4: 'quatre' } });
  Socle.Defi.mount(document.querySelector('#r-appels'), { notion: N, avant: A, appels: [{ code: 'depiler(&p);' }], verifier: () => [] });
  Socle.Simulateur.mount(document.querySelector('#r-nue'), { notion: N, code: '#include <stdio.h>\\n\\nint main(void)\\n{\\n    int a = 3;\\n    return 0;\\n}\\n' }); })()`);
const pileDe = (z) => n.js(`[...document.querySelectorAll('${z} .lx-slot.is-on b')].map((b) => b.textContent).reverse().join(' ')`);
verifier('laboratoire dont « apres » vide la structure : état de départ visible', await pileDe('#r-labo') === '10', await pileDe('#r-labo'));
await clic('#r-labo [data-op="0"]'); await attendre('!document.querySelector(\'#r-labo [data-op="0"]\').disabled'); verifier('… et l’insertion reste visible', await pileDe('#r-labo') === '10 7', await pileDe('#r-labo'));
verifier('question sans champ dans la page : un champ est ajouté', await n.js(`document.querySelectorAll('#r-quest input[name=r]').length`) === 1);
await mettre('#r-quest [name=r]', 4); verifier('… il refuse une réponse fausse', /quatre/.test(await valider('#r-quest'))); await mettre('#r-quest [name=r]', 3); await clic('#r-quest [data-a=check]'); verifier('… et accepte la bonne', /Bonne réponse/.test(await texte('#r-quest .lx-verdict')));
verifier('question sans programme : aucune vue vide', !await n.js(`!!document.querySelector('#r-quest .lx-chal-viz')`));
verifier('valider sans aucun appel : dit quoi faire', /Ajoutez au moins un appel/.test(await valider('#r-appels')));
verifier('programme sans structure de la notion : vue cachée, variables gardées', await n.js(`document.querySelector('#r-nue .lx-ws-stack').hidden && !!document.querySelector('#r-nue .lx-vars')`));
await n.js(`(() => { const t = document.querySelector('#r-nue textarea'); t.value = V.A + '    return 0;\\n}\\n'; t.dispatchEvent(new Event('input')); })()`); await clic('#r-nue [data-c=step]');
verifier('… elle revient avec la structure, dite « non initialisée » et non vide', await n.js(`!document.querySelector('#r-nue .lx-ws-stack').hidden && /non initialisée/.test(document.querySelector('#r-nue .lx-pillar').getAttribute('aria-label')) && /\\?/.test(document.querySelector('#r-nue .lx-ptr').textContent)`), await n.js(`document.querySelector('#r-nue .lx-pillar').getAttribute('aria-label')`));
for (const l of [375, 1000]) { await n.taille(l, 800, true); const [d, w] = await n.js(`(() => { document.querySelector('.lx-chapter').textContent = 'Choisir une fonction de hachage pour des clés entières négatives'; return [document.querySelector('.lx-theme').getBoundingClientRect().left - document.querySelector('.lx-chapter').getBoundingClientRect().right, document.documentElement.scrollWidth - innerWidth]; })()`); verifier(`titre long à ${l} px : il ne recouvre pas le bouton de thème`, d >= 0 && w <= 0, `${d} ${w}`); if (l === 375) images.push(['Titre long, 375 px', await n.image()]); }
await n.taille(1440, 900, true);

groupe('Affichage, clavier et lecture sans JavaScript');
for (const [l, h] of [[390, 844], [768, 1024], [1180, 800]]) for (const [id, p] of Object.entries(CH)) {
  await n.taille(l, h, true); await n.aller(SITE + 'chapitres/' + p); const larges = [];
  for (const s of ['cours', 'labo', 'code', 'defi']) { await section(s); const w = await n.js('document.documentElement.scrollWidth - innerWidth'); if (w > 0) larges.push(s + ' +' + w); if (l === 390 && id === 'listes' && s === 'labo') images.push(['Mobile, 390 px', await n.image()]); }
  verifier(`${id}, ${l} × ${h} : pas de défilement horizontal`, !larges.length, larges.join());
}
await n.taille(1440, 900, true); await n.aller(SITE + 'chapitres/01-piles.html'); await section('labo'); await n.js(`document.querySelector('[data-v=v]').focus()`); await n.touche('Enter'); await pause(200); verifier('Entrée dans le champ lance l’opération', await pile() === '10 20 30 42', await pile());
await n.taille(1440, 900, false); await n.aller(SITE + 'chapitres/01-piles.html'); await section('labo'); await op(1); await op(0); await op(1); await pause(1000);
verifier('animations actives : état final juste, aucun élément animé oublié (pile)', await pile() === '10 20' && await n.js(`!document.querySelector('#labo .lx-fly')`), await pile());
await n.aller(SITE + 'chapitres/02-listes.html'); await section('labo'); await op(4); await op(0); await pause(1000);
verifier('animations actives : maillon retiré effacé, nouveau maillon en place (liste)', await n.js(`[...document.querySelectorAll('#labo .lx-noeud')].map((x) => x.querySelector('b').textContent + getComputedStyle(x).left).sort().join()`) === '3124px,50px', await n.js(`[...document.querySelectorAll('#labo .lx-noeud')].map((x) => x.querySelector('b').textContent + getComputedStyle(x).left).sort().join()`));
verifier('aucune erreur JavaScript', !n.erreurs.length, n.erreurs.join(' | '));
await n.cdp('Emulation.setScriptExecutionDisabled', { value: true });
for (const [id, p] of Object.entries(CH)) {
  await n.cdp('Page.navigate', { url: SITE + 'chapitres/' + p }); await pause(600); const { root } = await n.cdp('DOM.getDocument', { depth: -1 }), { outerHTML: h } = await n.cdp('DOM.getOuterHTML', { nodeId: root.nodeId });
  verifier(`${id} : énoncés, indices, corrections, explication du laboratoire et code présents`, !/hidden/.test(h) && (h.match(/lx-correction/g) || []).length === 2 && /Ce que fait chaque opération/.test(h) && /<pre data-fichier="main.c">/.test(h) && !/<button/.test(h));
}
await n.cdp('Emulation.setScriptExecutionDisabled', { value: false });

if (!process.env.SOCLE_NAVIGATEUR) {
  writeFileSync(join(TMP, 'planche.html'), '<meta charset="utf-8"><style>body{margin:10px;font:14px sans-serif;display:grid;grid-template-columns:1fr 1fr;gap:10px}img{width:100%;display:block;max-height:560px;object-fit:contain;object-position:left top}</style>' + images.map(([x, i]) => `<div>${x}<img src="data:image/png;base64,${i.toString('base64')}"></div>`).join(''));
  await n.taille(1800, Math.ceil(images.length / 2) * 590 + 10); await n.aller(pathToFileURL(join(TMP, 'planche.html')).href); writeFileSync(join(ICI, 'resultats/activites.png'), await n.image());
  writeFileSync(join(ICI, 'resultats/activites.md'), `# Résultats des tests des laboratoires et des défis\n\nProduit par \`node tests/socle/tester_activites.mjs\`, sous Edge et avec GCC. **${echecs ? echecs + ' échec(s)' : 'Aucun échec'}.** Captures : [activites.png](activites.png).\n` + groupes.map(([g, l]) => `\n## ${g}\n\n| Vérification | Résultat |\n|---|---|\n` + l.map((x) => `| ${x.join(' | ')} |`).join('\n') + '\n').join(''));
}
await n.fermer(); rmSync(TMP, { recursive: true, force: true }); console.log(echecs ? `\n${echecs} échec(s)` : '\nTout est conforme'); process.exit(echecs ? 1 : 0);
