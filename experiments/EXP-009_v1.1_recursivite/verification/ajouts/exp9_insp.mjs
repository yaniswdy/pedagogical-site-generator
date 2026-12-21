import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, BASE, OUT] = process.argv;
const P = ['01-principe', '02-pile', '03-terminaison', '04-multiple', '05-terminale', '06-listes'];
const Q = { '02-pile': ['3210321', '3210123'], '04-multiple': ['14', '15'] };
const p = (ms) => new Promise(r => setTimeout(r, ms));
const log = []; const L = (s) => { log.push(s); console.log(s); };
const attendre = async (n, expr, ms = 15000) => { for (let t = 0; t < ms; t += 100) { const v = await n.js(expr); if (v) return v; await p(100); } return null; };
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
      if (w === 1280) { const k = await n.js(`[...document.querySelectorAll('#${s} svg[role=img]')].length`);
        for (let i = 0; i < k; i++) { await n.js(`document.querySelectorAll('#${s} svg[role=img]')[${i}].scrollIntoView({block:'center'})`); await p(250); writeFileSync(`${OUT}/fig-${theme}-${pg}-${s}-${i + 1}.png`, await n.image()); } }
    }
    L(`${w}px ${theme} ${pg} : thème ${await n.js(`document.querySelector('[data-theme]')?.getAttribute('data-theme')`)}, largeur max ${maxw}${larges.length ? ', hors cadre : ' + [...new Set(larges)].join(' ') : ''}`);
  }
}
L('erreurs JS (aspect) : ' + JSON.stringify(n.erreurs)); await n.fermer();
// C. parcours complet sur un profil neuf
n = await ouvrir(); await n.taille(1280, 900);
const etat = async () => { await n.aller(BASE + 'index.html'); await p(1500); return n.js(`(() => { const d = JSON.parse(localStorage.getItem(Socle.Parcours.cle) || 'null'); return JSON.stringify(d); })()`); };
L('départ : ' + await etat());
for (const pg of P) {
  await n.aller(BASE + 'chapitres/' + pg + '.html'); await p(900);
  await n.js(`location.hash = '#defi'`); await p(600);
  const ok = await n.js(`!!document.querySelector('#defi [data-a=check]')`);
  if (!ok) { L(`${pg} : défi inaccessible (${await n.js(`document.querySelector('#defi')?.innerText.slice(0,120)`)})`); continue; }
  if (Q[pg]) {
    const rep = async (v) => { await n.js(`(() => { const i = document.querySelector('#defi input:not([type=hidden])'); i.value = '${'${v}'}'; i.dispatchEvent(new Event('input', { bubbles: true })); })()`); };
    await rep(Q[pg][0]); await n.js(`document.querySelector('#defi [data-a=check]').click()`);
    L(`${pg} réponse fausse « ${Q[pg][0]} » → ${(await attendre(n, `document.querySelector('#defi .lx-verdict')?.innerText.trim()`))?.replace(/\s+/g, ' ').slice(0, 220)}`);
    await rep(Q[pg][1]);
  } else {
    const dep = await n.js(`document.querySelector('#defi textarea').value`);
    await n.js(`document.querySelector('#defi [data-a=check]').click()`);
    L(`${pg} code de départ → ${(await attendre(n, `document.querySelector('#defi .lx-verdict')?.innerText.trim()`))?.replace(/\s+/g, ' ').slice(0, 220)}`);
    await n.js(`(() => { const t = document.querySelector('#defi textarea'); t.value = document.querySelector('#defi .lx-correction pre').textContent; t.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  }
  await n.js(`document.querySelector('#defi .lx-verdict') && (document.querySelector('#defi .lx-verdict').innerHTML = '')`);
  await n.js(`document.querySelector('#defi [data-a=check]').click()`);
  const v = await attendre(n, `document.querySelector('.lx-win') ? 'ÉCRAN DE RÉUSSITE : ' + document.querySelector('.lx-win').innerText.trim() : ''`, 20000);
  L(`${pg} correction → ${v ? v.replace(/\s+/g, ' ').slice(0, 200) : 'pas de réussite : ' + (await n.js(`document.querySelector('#defi .lx-verdict')?.innerText`))?.slice(0, 200)}`);
  if (pg === '01-principe') writeFileSync(`${OUT}/parcours-defi1-reussi.png`, await n.image());
  L(`  progression : ${await etat()}`);
}
writeFileSync(`${OUT}/parcours-carte-fin.png`, await n.image());
L('erreurs JS (parcours) : ' + JSON.stringify(n.erreurs)); await n.fermer(true);
// D. sans JavaScript
n = await ouvrir(); await n.taille(1280, 900); await n.cdp('Emulation.setScriptExecutionDisabled', { value: true });
for (const pg of ['index', 'chapitres/02-pile', 'chapitres/04-multiple', 'chapitres/06-listes']) {
  await n.aller(BASE + pg + '.html'); await p(800);
  const r = await n.js(`({ sections: document.querySelectorAll('[data-etape]').length, cachees: [...document.querySelectorAll('[data-etape]')].filter(s => !s.offsetParent).length, svg: [...document.querySelectorAll('svg')].filter(s => s.getBoundingClientRect().width > 0).length + '/' + document.querySelectorAll('svg').length, corrections: document.querySelectorAll('details.lx-correction').length, liens: document.querySelectorAll('a[href$=".html"]').length })`);
  L(`sans JS ${pg} : ${JSON.stringify(r)}`); writeFileSync(`${OUT}/sansjs-${pg.replace('chapitres/', '')}.png`, await n.image());
}
await n.fermer(); writeFileSync(`${OUT}/journal-navigateur.txt`, log.join('\n'));
