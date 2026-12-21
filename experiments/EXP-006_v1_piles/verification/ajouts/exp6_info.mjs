import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync, mkdirSync } from 'fs';
const [,, BASE, OUT, MODE] = process.argv; mkdirSync(OUT, { recursive: true });
const pages = ['01-lifo', '02-tableau', '03-limites', '04-usages', '05-chainee', '06-final'];
const p = (ms) => new Promise(r => setTimeout(r, ms));
const n = await ouvrir();
const log = [];
if (MODE === 'brut') {
  for (const w of [1280, 375]) {
    await n.taille(w, 900);
    for (const pg of ['index', ...pages.map(x => 'chapitres/' + x)]) {
      await n.aller(BASE + pg + '.html'); await p(400);
      const sw = await n.js('document.documentElement.scrollWidth');
      log.push(`${w}px ${pg} : largeur de page ${sw}`);
      if (pg === 'index' || pg.endsWith('01-lifo')) writeFileSync(`${OUT}/brut-${w}-${pg.replace('chapitres/', '')}.png`, await n.image());
    }
  }
} else {
  await n.taille(1280, 900);
  await n.aller(BASE + 'index.html'); await p(1500); writeFileSync(`${OUT}/info-carte.png`, await n.image());
  await n.js('localStorage.clear()');
  for (const pg of pages) {
    await n.aller(BASE + 'chapitres/' + pg + '.html'); await p(800);
    // révision libre pour tout ouvrir
    const ids = await n.js(`[...document.querySelectorAll('[data-etape]')].map(s => s.id + ':' + s.dataset.etape).join(' ')`);
    log.push(`${pg} : sections ${ids}`);
    await n.js(`location.hash = '#' + document.querySelector('[data-etape]').id`); await p(300);
    writeFileSync(`${OUT}/info-${pg}-cours.png`, await n.image());
    for (const hote of await n.js(`[...document.querySelectorAll('.lx-exo[id], section[data-etape=defi]')].map(e => e.id)`)) {
      const sec = await n.js(`document.getElementById('${hote}').closest('[data-etape]').id`);
      await n.js(`document.querySelectorAll('[data-etape]').forEach(s => s.hidden = false); document.getElementById('${hote}').scrollIntoView()`); await p(200);
      const ta = await n.js(`!!document.querySelector('#${hote} textarea')`);
      if (!ta) { log.push(`  ${hote} (${sec}) : pas d'éditeur (question ou suite d'appels), non joué ici`); continue; }
      const r = await n.js(`(async () => { const h = document.getElementById('${hote}');
        const corr = h.querySelector('.lx-correction pre, .lx-correction .lx-code'); const ta = h.querySelector('textarea');
        const tete = ta.value.split('\\n').filter(l => /^#include/.test(l)).join('\\n');
        const code = (corr.querySelector('code') || corr).textContent.replace(/^\\s*\\d+\\s/gm, m => m);
        ta.value = tete + '\\n\\n' + code; ta.dispatchEvent(new Event('input', { bubbles: true }));
        h.querySelector('[data-a=check]').click();
        for (let i = 0; i < 200; i++) { await new Promise(r => setTimeout(r, 50)); const v = h.querySelector('.lx-verdict'); if (v && v.textContent.trim()) return v.textContent.trim().slice(0, 160) + (document.querySelector('.lx-win') ? ' [écran de réussite]' : ''); }
        return 'pas de verdict'; })()`);
      log.push(`  ${hote} (${sec}) : correction collée sous les #include du départ → ${r}`);
      writeFileSync(`${OUT}/info-${pg}-${hote}.png`, await n.image());
    }
  }
}
log.push('erreurs JS : ' + JSON.stringify(n.erreurs || 'non relevé'));
await n.fermer(); writeFileSync(`${OUT}/journal-${MODE}.txt`, log.join('\n')); console.log(log.join('\n'));
