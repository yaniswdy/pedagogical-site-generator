// AJOUT ÉVALUATEUR : simulateurs pas à pas (Y2, Y3), modifications suggérées par le texte, clavier (N2).
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv; const p = ms => new Promise(r => setTimeout(r, ms)); const log = []; const L = s => { log.push(s); console.log(s); };
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(1000); await n.js(`document.querySelector('[data-a=libre]')?.click()`); await p(300);
const etat = () => n.js(`(() => { const w = document.querySelector('#code'); const q = s => (w.querySelector(s)?.innerText || '').trim().replace(/\\s+/g, ' ');
  const cur = w.querySelector('[class*=is-cur], [class*=current], [aria-current]'); const vues = [...w.querySelectorAll('.lx-pillar')].map(e => e.getAttribute('aria-label')).join(' / ');
  return 'ligne: ' + (cur ? cur.innerText.trim().slice(0, 70) : '-') + ' || vue: ' + vues + ' || ' + q('.lx-ws-explain').slice(0, 200) + ' || console: ' + q('.lx-ws-console').slice(-60); })()`);
const bouton = re => n.js(`(() => { const b = [...document.querySelectorAll('#code button')].find(b => ${re}.test(b.innerText)); if (!b || b.disabled || !b.offsetParent) return false; b.click(); return true; })()`);
async function pas(pg, max, caps) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1300); await n.js(`location.hash = '#code'`); await p(800);
  L(`== Y2 ${pg}`); let i = 1;
  for (; i <= max; i++) { if (!await bouton('/Pas à pas/')) { L(`  plus de pas après ${i - 1}`); break; } await p(350); L(`  pas ${i} : ${await etat()}`); if (caps.includes(i)) { await n.js(`document.querySelector('#code').scrollIntoView()`); writeFileSync(`${OUT}/y2-${pg}-pas${i}.png`, await n.image()); } }
}
async function modifier(pg, nom, f) {
  await n.aller(B + `chapitres/${pg}.html`); await p(1300); await n.js(`location.hash = '#code'`); await p(800);
  const src = await n.js(`document.querySelector('#code textarea').value`); const neuf = f(src);
  if (neuf === src) { L(`  [${pg} ${nom}] remplacement impossible`); return; }
  await n.js(`(() => { const t = document.querySelector('#code textarea'); t.value = ${JSON.stringify(neuf)}; t.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  await bouton('/Exécuter/'); let av = '', st = 0; for (let k = 0; k < 90 && st < 4; k++) { await p(1000); const e = await etat(); st = e === av ? st + 1 : 0; av = e; }
  L(`  [${pg} — ${nom}] ${await etat()} || message: ${await n.js(`(document.querySelector('#code .lx-verdict, #code [role=alert], #code .lx-ws-status')?.innerText || '').replace(/\\s+/g, ' ').slice(0, 260)`)}`);
  await n.js(`document.querySelector('#code').scrollIntoView()`); writeFileSync(`${OUT}/y2-${pg}-${nom.split(' ')[0]}.png`, await n.image());
}
if (!process.argv[4]) { await pas('01-utiliser', 30, [6, 12]);
await pas('03-contrat', 80, [20, 60]);
await pas('04-client', 60, [10, 30]); }
L('== modifications proposées par le texte');
await modifier('01-utiliser', 'sans-init (ligne pile_initialiser supprimée)', s => s.replace(/\n\s*pile_initialiser\(&p\);/, ''));
await modifier('01-utiliser', 'quatre-depiler en fin', s => s.replace(/(\n\s*return 0;)/, '\n    pile_depiler(&p);\n    pile_depiler(&p);\n    pile_depiler(&p);\n    pile_depiler(&p);$1'));
await modifier('03-contrat', 'for-7 au lieu de while', s => s.replace(/while \(!pile_est_vide\(&p\)\) \{/, 'for (i = 0; i < 7; i++) {'));
await modifier('04-client', 'b-pleine (six éléments sur b)', s => s.replace(/(pile_initialiser\(&b\);)/, '$1\n    pile_empiler(&b, 7);\n    pile_empiler(&b, 7);\n    pile_empiler(&b, 7);\n    pile_empiler(&b, 7);\n    pile_empiler(&b, 7);\n    pile_empiler(&b, 7);'));
await modifier('04-client', 'sans-garde (pile_est_pleine retirée, b pleine)', s => s.replace(' && !pile_est_pleine(destination)', '').replace(/(pile_initialiser\(&b\);)/, '$1\n    pile_empiler(&b, 7);\n    pile_empiler(&b, 7);\n    pile_empiler(&b, 7);\n    pile_empiler(&b, 7);\n    pile_empiler(&b, 7);\n    pile_empiler(&b, 7);'));
await modifier('03-contrat', 'tableau (instruction non prise en charge)', s => s.replace('int i;', 'int i;\n    int t[3];'));
if (!process.argv[4]) {
// N2 clavier
await n.aller(B + 'chapitres/04-client.html'); await p(1300);
const touche = async (key, code, kc) => { await n.cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: kc }); if (key === 'Enter') await n.cdp('Input.dispatchKeyEvent', { type: 'char', text: '\r' }); await n.cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: kc }); await p(150); };
const actif = () => n.js(`(() => { const e = document.activeElement; if (!e || e === document.body) return 'body'; const s = getComputedStyle(e); const vis = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none'; return e.tagName + ' « ' + (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\\s+/g,' ').slice(0, 40) + ' »' + (vis ? '' : ' [FOCUS NON VISIBLE]'); })()`);
L('== N2 ch. 04 : Tab'); for (let i = 1; i <= 16; i++) { await touche('Tab', 'Tab', 9); L(`  Tab ${i} : ${await actif()}`); }
await n.js(`[...document.querySelectorAll('a')].find(a => /Suivant/.test(a.innerText) && a.offsetParent)?.focus()`); await touche('Enter', 'Enter', 13); await p(400); L(`  Entrée sur Suivant → ${await n.js('location.hash')}`);
}
L('erreurs JS : ' + JSON.stringify(n.erreurs)); await n.fermer(); writeFileSync(`${OUT}/journal-${process.argv[4] || 'n2-y2'}.txt`, log.join('\n'));
