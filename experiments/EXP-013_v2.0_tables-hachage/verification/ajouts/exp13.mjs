// AJOUT ÉVALUATEUR : EXP-013 rejouée dans Edge. Usage : node exp13.mjs <mode> <file:///…/site/> <captures> [lot]
// lot : filtre facultatif (chapitre ou largeur) pour couper un mode long
// modes : questions (Q1, Q2), code (Q1, Q2), labo (L1, L2, Y2), simu (Y2, Y3), parcours (R1, R2, N2), aspect (U2, U3, D3, N3)
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { mkdtempSync, writeFileSync } from 'fs'; import { join } from 'path'; import { tmpdir } from 'os';
const [,, MODE, B, OUT, LOT = ''] = process.argv; const garde = x => new RegExp(LOT).test(x); const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const P = ['01-principe', '02-fonctions', '03-chainage', '04-sondage', '05-suppression', '06-bilan'];
const prof = mkdtempSync(join(tmpdir(), 'exp13-')); let n = await ouvrir(prof); await n.taille(1280, 900);
const net = s => (s || '').replace(/\s+/g, ' ').trim();
const cap = async nom => writeFileSync(`${OUT}/${nom}.png`, await n.image());
const libre = async () => { await n.aller(B + 'index.html'); await p(900); await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(300); };
const aller = async (pg, h) => { await n.aller(B + `chapitres/${pg}.html`); await p(900); if (h) { await n.js(`location.hash = '${h}'`); await p(600); } };
const verdict = async (sel, max = 80) => { let r = ''; for (let i = 0; i < max && !r; i++) { await p(300); r = await n.js(`document.querySelector('${sel} .lx-verdict')?.innerText.trim() || ''`); } return net(r).slice(0, 420) || '(aucun message)'; };
const vider = sel => n.js(`(() => { const v = document.querySelector('${sel} .lx-verdict'); if (v) v.innerHTML = ''; document.querySelector('.lx-win')?.remove(); })()`);
const taper = (sel, v) => n.js(`(() => { const t = document.querySelector('${sel}'); t.value = ${JSON.stringify(v)}; t.dispatchEvent(new Event('input', { bubbles: true })); t.dispatchEvent(new Event('change', { bubbles: true })); })()`);
const valider = sel => n.js(`document.querySelector('${sel} [data-a=check]').click()`);
const vue = sel => n.js(`(() => { const w = document.querySelector('${sel} .lx-mem'); return w ? w.querySelector('p').innerText + ' [' + [...w.querySelectorAll('li')].map(l => l.querySelector('b').innerText).join(' ') + ']' : 'pas de vue'; })()`);
// la section entière d'une question : tout ce qui permettrait de saisir une réponse
const saisie = sel => n.js(`(() => { const s = document.querySelector('${sel}').closest('section'); return 'champs name=r : ' + s.querySelectorAll('[name=r]').length + ' ; input/textarea/select/contenteditable dans la section : ' + s.querySelectorAll('input,textarea,select,[contenteditable=true]').length + ' ; boutons visibles : ' + [...s.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.innerText.trim()).join(' | '); })()`);

if (MODE === 'questions') {
  await libre();
  for (const [pg, sec, sel] of [['01-principe', null, '#exo-case'], ['01-principe', '#defi', '#defi'], ['03-chainage', null, '#exo-tete'], ['03-chainage', '#defi', '#defi'], ['04-sondage', null, '#exo-13'], ['05-suppression', null, '#exo-naif'], ['06-bilan', null, '#exo-redim']]) {
    await aller(pg); const id = await n.js(`document.querySelector('${sel}').closest('[data-etape]').id`); await n.js(`location.hash = '#${id}'`); await p(500);
    L(`${pg} ${sel} : ${await saisie(sel)}`); await valider(sel); L(`  Valider → ${await verdict(sel)}`);
    await n.js(`document.querySelector('${sel}').scrollIntoView({ block: 'center' })`); await p(250); await cap(`q-${pg}${sel.replace('#', '-')}`);
  }
  // contre-épreuve : le champ manquant est la seule cause (champ ajouté dans la page ouverte, site non modifié)
  await aller('01-principe', '#defi'); await n.js(`document.querySelector('#defi .lx-goal').insertAdjacentHTML('beforeend', '<input name="r">')`);
  for (const r of ['101', '114', '2', '100', '93', '107']) { await taper('#defi [name=r]', r); await vider('#defi'); await valider('#defi'); L(`  [CONTRE-ÉPREUVE, champ ajouté à la main] « ${r} » → ${await verdict('#defi')}`); }
}
if (MODE === 'code') {
  await libre();
  const T = '#include <stdbool.h>\n#include <stdio.h>\n#include "hachage.h"\n\n', S = '#include <stdio.h>\n\n';
  const ep = corps => T + `bool est_present(Table *t, int cle)\n{\n${corps}}\n`, ns = corps => T + `int nombre_sondages(Table *t, int cle)\n{\n${corps}}\n`, ind = c => S + `int indice(int cle, int m)\n{\n${c}}\n`;
  const E = [['02-fonctions', 'correction', 'CORR'], ['02-fonctions', 'code de départ', 'DEPART'],
    ['02-fonctions', '-cle % m (valeur absolue)', ind('    if (cle < 0) {\n        cle = -cle;\n    }\n    return cle % m;\n')],
    ['02-fonctions', 'ajoute toujours m si cle < 0 (faux pour -7)', ind('    if (cle < 0) {\n        return cle % m + m;\n    }\n    return cle % m;\n')],
    ['02-fonctions', '7 en dur', ind('    int r = cle % 7;\n    if (r < 0) {\n        r += 7;\n    }\n    return r;\n')],
    ['02-fonctions', 'variante juste ((cle % m) + m) % m', ind('    return ((cle % m) + m) % m;\n')],
    ['05-suppression', 'correction', 'CORR'], ['05-suppression', 'code de départ', 'DEPART'],
    ['05-suppression', 'appelle chercher (interdit)', ep('    return chercher(t, cle);\n')],
    ['05-suppression', 's’arrête sur SUPPRIME', ep('    int d = hacher(cle);\n    for (int k = 0; k < CAPACITE; k++) {\n        int c = lire_case(t, (d + k) % CAPACITE);\n        if (c == cle) {\n            return true;\n        }\n        if (c < 0) {\n            return false;\n        }\n    }\n    return false;\n')],
    ['05-suppression', 'modulo oublié', ep('    int d = hacher(cle);\n    for (int k = 0; k < CAPACITE; k++) {\n        int c = lire_case(t, d + k);\n        if (c == cle) {\n            return true;\n        }\n        if (c == VIDE) {\n            return false;\n        }\n    }\n    return false;\n')],
    ['05-suppression', 'while sans borne (boucle infinie si pleine)', ep('    int i = hacher(cle);\n    while (lire_case(t, i) != VIDE) {\n        if (lire_case(t, i) == cle) {\n            return true;\n        }\n        i = (i + 1) % CAPACITE;\n    }\n    return false;\n')],
    ['05-suppression', 'parcours de toutes les cases depuis 0 (juste en résultat, sans hachage)', ep('    for (int i = 0; i < CAPACITE; i++) {\n        if (lire_case(t, i) == cle) {\n            return true;\n        }\n    }\n    return false;\n')],
    ['06-bilan', 'correction', 'CORR'], ['06-bilan', 'code de départ', 'DEPART'],
    ['06-bilan', 'case d’arrêt VIDE non comptée', ns('    int d = hacher(cle);\n    int n = 0;\n    for (int k = 0; k < CAPACITE; k++) {\n        int c = lire_case(t, (d + k) % CAPACITE);\n        if (c == VIDE) {\n            return n;\n        }\n        n++;\n        if (c == cle) {\n            return n;\n        }\n    }\n    return n;\n')],
    ['06-bilan', 'SUPPRIME non compté', ns('    int d = hacher(cle);\n    int n = 0;\n    for (int k = 0; k < CAPACITE; k++) {\n        int c = lire_case(t, (d + k) % CAPACITE);\n        if (c != SUPPRIME) {\n            n++;\n        }\n        if (c == cle || c == VIDE) {\n            return n;\n        }\n    }\n    return n;\n')],
    ['06-bilan', 'table pleine : renvoie 8', ns('    int d = hacher(cle);\n    for (int k = 0; k < CAPACITE; k++) {\n        int c = lire_case(t, (d + k) % CAPACITE);\n        if (c == cle || c == VIDE) {\n            return k + 1;\n        }\n    }\n    return CAPACITE + 1;\n')],
    ['06-bilan', 'variante juste (k + 1)', ns('    int d = hacher(cle);\n    for (int k = 0; k < CAPACITE; k++) {\n        int c = lire_case(t, (d + k) % CAPACITE);\n        if (c == cle || c == VIDE) {\n            return k + 1;\n        }\n    }\n    return CAPACITE;\n')]];
  let av = '', k = 0;
  for (const [pg, nom, code] of E.filter(e => garde(e[0]))) {
    k = pg === av ? k + 1 : 0; av = pg; await aller(pg, '#defi'); const dep = await n.js(`document.querySelector('#defi textarea').value`);
    const src = code === 'DEPART' ? dep : code === 'CORR' ? await n.js(`document.querySelector('#defi .lx-correction pre').textContent`) : code;
    await taper('#defi textarea', src); await vider('#defi'); await valider('#defi'); L(`${pg} [${nom}] → ${await verdict('#defi', 130)}`); await cap(`q-${pg}-code${k}`);
  }
  for (const [nom, vs] of [['correction 10, 11, 3', [10, 11, 3]], ['variante 10, 17, 3', [10, 17, 3]], ['3 d’abord', [3, 10, 11]], ['10, 3', [10, 3]], ['cases 3, 4, 5 prises', [10, 17, 24]], ['5, 10, 3 : 3 en case 4', [5, 10, 3]], ['aucun appel', []]].filter(() => garde('04-sondage'))) {
    await aller('04-sondage', '#defi');
    for (const v of vs) { await taper('#defi [data-v=v]', v); await n.js(`document.querySelector('#defi [data-n]').click()`); await p(120); }
    await vider('#defi'); await valider('#defi'); L(`04-sondage [${nom}] → ${await verdict('#defi', 30)} ; vue : ${await vue('#defi')}`); if (vs.length) await cap(`q-04-${vs.join('-')}`);
  }
}
if (MODE === 'labo') {
  await libre();
  const etat = async () => `vue ${await vue('#labo')} || ${net(await n.js(`document.querySelector('#labo').innerText.split('Réinitialiser').slice(1).join(' ')`)).slice(0, 520)}`;
  const joue = async (pg, ops) => {
    await aller(pg, '#labo'); L(`== ${pg}, au départ : ${await etat()}`);
    for (const [t, v, img] of ops) {
      if (v !== undefined && v !== null) await taper('#labo input', v);
      await n.js(`[...document.querySelectorAll('#labo button')].find(b => b.innerText.trim().startsWith('${t}')).click()`); await p(1300);
      L(`  ${t} ${v ?? ''} → ${await etat()}`); if (img) { await n.js(`document.querySelector('#labo').scrollIntoView()`); await p(200); await cap(`labo-${pg}-${img}`); }
    }
  };
  const I = (v, i) => ['Insérer', v, i], C = (v, i) => ['Chercher', v, i], S = (v, i) => ['Supprimer', v, i];
  await joue('04-sondage', [I(10), I(17), I(24, 'trois-collisions'), C(31), I(17, 'doublon-refus'), I(6), I(13, 'retour-case-0'), I(1), I(2, 'pleine'), I(99, 'pleine-refus'), C(99), ['Réinitialiser'], I(150, 'hors-borne')]);
  await joue('05-suppression', [S(17, 'supprime-17'), C(24), I(31, 'insere-31'), I(24, 'refus-24'), S(50), S(10), S(31), S(24, 'tout-supprime'), C(10), I(0), ['Réinitialiser']]);
}
if (MODE === 'simu') {
  await libre();
  const etat = async () => { const q = s => n.js(`(document.querySelector('#code ${s}')?.innerText || '')`); return `vue ${await vue('#code')} || ${net(await q('.lx-ws-explain')).slice(0, 230)} || console : ${net(await q('.lx-ws-console')).slice(-70)}`; };
  const bouton = re => n.js(`(() => { const b = [...document.querySelectorAll('#code button')].find(b => ${re}.test(b.innerText)); if (!b || b.disabled || !b.offsetParent) return false; b.click(); return true; })()`);
  for (const [pg, caps] of [['01-principe', [6]], ['02-fonctions', [5]], ['04-sondage', [5, 7]], ['05-suppression', [6, 9]]].filter(e => garde(e[0]))) {
    await aller(pg, '#code'); L(`== ${pg}, pas à pas`); let i = 1;
    for (; i <= 45; i++) { if (!await bouton('/Pas à pas/')) break; await p(260); L(`  pas ${i} : ${await etat()}`); if (caps.includes(i)) { await n.js(`document.querySelector('#code').scrollIntoView()`); await cap(`y2-${pg}-pas${i}`); } }
    L(`  fin après ${i - 1} pas`);
  }
  const mod = async (pg, nom, f) => { if (!garde(pg)) return;
    await aller(pg, '#code'); const src = await n.js(`document.querySelector('#code textarea').value`), neuf = f(src); if (neuf === src) return L(`  [${nom}] REMPLACEMENT IMPOSSIBLE`);
    await taper('#code textarea', neuf); await bouton('/Exécuter/'); let a = '', st = 0; for (let k = 0; k < 60 && st < 4; k++) { await p(700); const e = await etat(); st = e === a ? st + 1 : 0; a = e; }
    L(`  [${pg} — ${nom}] ${a} || message : ${net(await n.js(`[...document.querySelectorAll('#code .lx-verdict, #code [role=alert], #code .lx-ws-status')].map(e => e.innerText).join(' ')`)).slice(0, 300)}`);
  };
  L('== modifications proposées par le texte ou erreurs plausibles');
  await mod('01-principe', 'cle += 7', s => s.replace('cle += 4', 'cle += 7')); await mod('01-principe', 'cle += 14', s => s.replace('cle += 4', 'cle += 14'));
  await mod('02-fonctions', '-14', s => s.replace('int r = -10', 'int r = -14')); await mod('02-fonctions', '-1', s => s.replace('int r = -10', 'int r = -1'));
  const pf = x => s => s.replace(/(\n\s*printf)/, `\n    ${x}$1`);
  await mod('04-sondage', 'inserer 20', pf('inserer(&t, 20);'));
  await mod('04-sondage', '20 puis deux autres clés, 1 et 2, puis une de plus', pf('inserer(&t, 20);\n    printf("%d\\n", inserer(&t, 1));\n    printf("%d\\n", inserer(&t, 2));\n    printf("%d\\n", inserer(&t, 4));'));
  await mod('04-sondage', 'initialiser supprimé', s => s.replace(/\n\s*initialiser\(&t\);/, ''));
  await mod('04-sondage', 'lecture directe t.cles[3]', pf('printf("%d\\n", t.cles[3]);'));
  await mod('05-suppression', 'supprimer 10 puis chercher 24 à la fin', s => s.replace(/(\n\s*return 0;)/, '\n    supprimer(&t, 10);\n    printf("%d\\n", chercher(&t, 24));$1'));
  await mod('05-suppression', 'supprimer 10 juste après supprimer 17', s => s.replace(/(\n\s*supprimer\(&t, 17\);[^\n]*)/, '$1\n    supprimer(&t, 10);'));
}
if (MODE === 'parcours') {
  const carte = () => n.js(`[...document.querySelectorAll('button')].map(b => b.getAttribute('aria-label') || b.innerText).filter(s => /^Niveau/.test(s)).map(s => s.replace(/^Niveau (\\d+), .*, /, '$1:')).join(' ')`);
  await n.aller(B + 'index.html'); await p(1300); L('profil neuf : ' + await carte()); await cap('r-carte-neuve');
  for (const [i, pg] of P.entries()) {
    await aller(pg); L(`${pg} ouvert par son adresse : « ${net(await n.js('document.body.innerText')).slice(0, 130)} »`);
    for (const id of await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id)`)) { await n.js(`location.hash = '#${id}'`); await p(250); }
    if (pg === '04-sondage') for (const v of [10, 11, 3]) { await taper('#defi [data-v=v]', v); await n.js(`document.querySelector('#defi [data-n]').click()`); await p(120); }
    else if (/^0[256]/.test(pg)) await taper('#defi textarea', await n.js(`document.querySelector('#defi .lx-correction pre').textContent`));
    else L('  réponse impossible à saisir : ' + await saisie('#defi'));
    await valider('#defi'); L('  verdict : ' + (await verdict('#defi', 130)).slice(0, 110)); await p(2500); await cap(`r-defi-${i + 1}`);
    L(`  fin de niveau : ${net(await n.js(`document.querySelector('.lx-win')?.innerText || '(aucune)'`)).slice(0, 160)}`);
    await n.aller(B + 'index.html'); await p(1000); L('  carte : ' + await carte()); if (i === 0) await cap('r-carte-apres-defi-1');
  }
  await cap('r-carte-fin'); await n.fermer(true); n = await ouvrir(prof); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1300); L('après fermeture et réouverture : ' + await carte());
  await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(500); L('révision libre : ' + await carte());
  await aller('05-suppression'); const actif = () => n.js(`(() => { const e = document.activeElement; if (!e || e === document.body) return 'body'; const s = getComputedStyle(e); const v = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none'; return e.tagName + ' « ' + (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\\s+/g,' ').slice(0, 40) + ' »' + (v ? '' : ' [FOCUS NON VISIBLE]'); })()`);
  L('== N2 clavier, ch. 05'); for (let i = 1; i <= 16; i++) { await n.touche('Tab'); await p(80); L(`  Tab ${i} : ${await actif()}`); }
  await n.js(`[...document.querySelectorAll('a')].find(a => /Suivant/.test(a.innerText) && a.offsetParent)?.focus()`); await n.touche('Enter'); await p(400); L(`  Entrée sur Suivant → ${await n.js('location.hash')}`);
}
if (MODE === 'aspect') {
  for (const w of [1280, 375].filter(garde)) for (const theme of ['clair', 'sombre']) {
    await n.taille(w, 900); await libre(); if (theme === 'clair') { L(`${w}px index : largeur ${await n.js('document.documentElement.scrollWidth')}`); await cap(`${w}-index`); }
    for (const pg of P) {
      await aller(pg); if ((theme === 'sombre') !== /archipel$/.test(await n.js(`document.querySelector('[data-theme]')?.getAttribute('data-theme') || ''`))) { await n.js(`document.querySelector('.lx-theme').click()`); await p(250); }
      let max = 0; const hors = [], F = '.lx-figure svg, figure svg';
      for (const s of await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id)`)) {
        await n.js(`location.hash = '#${s}'`); await p(300);
        const r = await n.js(`(() => { const W = document.documentElement.clientWidth; return { sw: document.documentElement.scrollWidth, l: [...document.querySelectorAll('main *')].filter(e => e.getBoundingClientRect().right > W + 1 && e.offsetParent && !e.closest('pre,.lx-code,.lx-scroll,table')).slice(0, 3).map(e => e.tagName + '.' + e.className) }; })()`); max = Math.max(max, r.sw); hors.push(...r.l);
        const k = await n.js(`[...document.querySelectorAll('#${s} svg[role=img]')].filter(e => e.closest('figure,.lx-figure')).length`);
        for (let i = 0; i < k; i++) { const m = await n.js(`(() => { const e = [...document.querySelectorAll('#${s} svg[role=img]')].filter(e => e.closest('figure,.lx-figure'))[${i}]; e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); const t = [...e.querySelectorAll('text')].map(x => parseFloat(getComputedStyle(x).fontSize) * b.width / (e.viewBox.baseVal.width || b.width)); return Math.round(b.width) + ' px, texte min ' + Math.min(...t).toFixed(1) + ' px'; })()`); await p(200);
          if (w === 375 && theme === 'clair') L(`  375 px, figure ${pg}#${s}-${i + 1} : ${m}`); if (w === 1280 || theme === 'clair') await cap(`fig${w}-${theme}-${pg}-${s}-${i + 1}`); }
      }
      await n.js(`location.hash = ''; scrollTo(0, 0)`); if (w === 375) await cap(`${w}-${theme}-${pg}`);
      L(`${w}px ${theme} ${pg} : largeur max ${max}${hors.length ? ', hors cadre : ' + [...new Set(hors)].join(' ') : ''}`);
    }
  }
  L('erreurs JS (aspect) : ' + JSON.stringify(n.erreurs)); await n.fermer(); n = await ouvrir(); await n.taille(1280, 900); await n.cdp('Emulation.setScriptExecutionDisabled', { value: true });
  for (const pg of ['index', ...P.map(x => 'chapitres/' + x)]) { await n.aller(B + pg + '.html'); await p(400);
    L(`sans JS ${pg} : ` + JSON.stringify(await n.js(`({ sections: document.querySelectorAll('[data-etape]').length, cachees: [...document.querySelectorAll('[data-etape]')].filter(s => !s.offsetParent).length, svg: [...document.querySelectorAll('svg')].filter(s => s.getBoundingClientRect().width > 0).length + '/' + document.querySelectorAll('svg').length, corrections: document.querySelectorAll('details.lx-correction').length, liens: document.querySelectorAll('a[href$=".html"]').length })`))); if (/index|01|05/.test(pg)) await cap('sansjs-' + pg.replace('chapitres/', '')); }
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-${MODE}${LOT && '-' + LOT.replace(/\W+/g, '_')}.txt`, log.join('\n'));
