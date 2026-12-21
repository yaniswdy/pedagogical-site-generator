// AJOUT ÉVALUATEUR : aspect (2 largeurs, 2 thèmes, captures des figures) et pages sans JavaScript (U2, U3, U4, D3, N3) ; adapté d'EXP-011 (figures : svg dans figure ou .lx-figure, pour exclure les vues des simulateurs).
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, BASE, OUT] = process.argv;
const P = ['01-intuition', '02-circulaire', '03-operations', '04-abstrait', '05-chainee', '06-final'];
const p = (ms) => new Promise(r => setTimeout(r, ms));
const log = []; const L = (s) => { log.push(s); console.log(s); };
let n = await ouvrir();
// A. aspect : 2 largeurs x 2 thèmes
for (const w of [1280, 375]) for (const theme of ['clair', 'sombre']) {
  await n.taille(w, 900);
  await n.aller(BASE + 'index.html'); await p(1500);
  if (theme === 'clair') { L(`${w}px index : largeur ${await n.js('document.documentElement.scrollWidth')}`); writeFileSync(`${OUT}/${w}-index.png`, await n.image()); }
  await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(300);
  for (const pg of P) {
    await n.aller(BASE + 'chapitres/' + pg + '.html'); await p(900);
    const t = await n.js(`document.querySelector('[data-theme]')?.getAttribute('data-theme')||''`);
    if ((theme === 'sombre') !== /archipel$/.test(t)) { await n.js(`document.querySelector('.lx-theme').click()`); await p(300); }
    const secs = await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id)`);
    let maxw = 0, larges = [];
    for (const s of secs) {
      await n.js(`location.hash = '#${s}'`); await p(400);
      const r = await n.js(`(() => { const W = document.documentElement.clientWidth; return { sw: document.documentElement.scrollWidth, l: [...document.querySelectorAll('main *')].filter(e => e.getBoundingClientRect().right > W + 1 && e.offsetParent && !e.closest('pre,.lx-code,.lx-scroll,table')).slice(0, 3).map(e => e.tagName + '.' + e.className) }; })()`);
      maxw = Math.max(maxw, r.sw); larges.push(...r.l);
      if (s === secs[0]) writeFileSync(`${OUT}/${w}-${theme}-${pg}.png`, await n.image());
      if (w === 1280) { const k = await n.js(`[...document.querySelectorAll('#${s} figure svg, #${s} .lx-figure svg')].length`);
        for (let i = 0; i < k; i++) { await n.js(`document.querySelectorAll('#${s} figure svg, #${s} .lx-figure svg')[${i}].scrollIntoView({block:'center'})`); await p(250); writeFileSync(`${OUT}/fig-${theme}-${pg}-${s}-${i + 1}.png`, await n.image()); } }
    }
    L(`${w}px ${theme} ${pg} : thème ${await n.js(`document.querySelector('[data-theme]')?.getAttribute('data-theme')`)}, largeur max ${maxw}${larges.length ? ', hors cadre : ' + [...new Set(larges)].join(' ') : ''}`);
  }
}
L('erreurs JS (aspect) : ' + JSON.stringify(n.erreurs)); await n.fermer();
// D. sans JavaScript
n = await ouvrir(); await n.taille(1280, 900); await n.cdp('Emulation.setScriptExecutionDisabled', { value: true });
for (const pg of ['index', 'chapitres/01-intuition', 'chapitres/02-circulaire', 'chapitres/05-chainee']) {
  await n.aller(BASE + pg + '.html'); await p(800);
  const r = await n.js(`({ sections: document.querySelectorAll('[data-etape]').length, cachees: [...document.querySelectorAll('[data-etape]')].filter(s => !s.offsetParent).length, svg: [...document.querySelectorAll('svg')].filter(s => s.getBoundingClientRect().width > 0).length + '/' + document.querySelectorAll('svg').length, corrections: document.querySelectorAll('details.lx-correction').length, liens: document.querySelectorAll('a[href$=".html"]').length })`);
  L(`sans JS ${pg} : ${JSON.stringify(r)}`); writeFileSync(`${OUT}/sansjs-${pg.replace('chapitres/', '')}.png`, await n.image());
}
await n.fermer(); writeFileSync(`${OUT}/journal-navigateur.txt`, log.join('\n'));
