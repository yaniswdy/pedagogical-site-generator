// AJOUT ÉVALUATEUR : modifications proposées au ch. 4 (infixe, postfixe), exécutées jusqu'à l'état « Terminé ».
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs'; const [,, B, OUT, ordre] = process.argv; const p = ms => new Promise(r => setTimeout(r, ms));
const n = await ouvrir(); await n.taille(1280, 900); await n.aller(B + 'index.html'); await p(700); await n.js(`document.querySelector('[data-a=libre]').click()`);
await n.aller(B + 'chapitres/04-parcours.html'); await n.js(`location.hash = '#code'`); await p(500);
const r = await n.js(`(() => { const t = document.querySelector('#code textarea'); let s = t.value; const P = '    printf("%d\\\\n", a->cle);\\n', c = '    afficher_prefixe(a->${ordre === 'infixe' ? 'gauche' : 'droit'});\\n'; const ok = s.includes(P) && s.includes(c); s = s.replace(P, '').replace(c, c + P); t.value = s; t.dispatchEvent(new Event('input', { bubbles: true })); const v = document.querySelector('#code input[type=range]'); v.value = v.max; v.dispatchEvent(new Event('input', { bubbles: true })); return ok; })()`);
await n.js(`[...document.querySelectorAll('#code button')].find(b => /Exécuter/.test(b.textContent)).click()`);
let t = '', k = 0; for (; k < 90 && !/Terminé/.test(t); k++) { await p(700); t = await n.js(`document.querySelector('#code').innerText.replace(/\\s+/g, ' ')`); }
const L = `${ordre} : modification appliquée ${r} ; ${/Terminé/.test(t) ? 'terminé' : 'NON terminé'} ; console ${t.match(/non compilé\) (.{0,90})/)?.[1]} ; erreurs JS ${JSON.stringify(n.erreurs)}`;
console.log(L); writeFileSync(`${OUT}/journal-ch4-${ordre}.txt`, L + '\n'); await n.fermer();
