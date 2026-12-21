// AJOUT ÉVALUATEUR : à 375 px, le titre de l'en-tête recouvre-t-il le bouton de thème ? (U2, D3)
import { ouvrir } from 'file:///C:/Users/merab/OneDrive/Desktop/Projet-S3/pedagogical-site-generator/tests/socle/navigateur.mjs';
import { writeFileSync } from 'fs';
const [,, B, OUT] = process.argv, log = [], n = await ouvrir(); await n.taille(375, 400, false, 2);
for (const pg of ['01-principe', '02-fonctions', '03-chainage', '04-sondage', '05-suppression', '06-bilan']) {
  await n.aller(B + `chapitres/${pg}.html`); await new Promise(r => setTimeout(r, 700));
  log.push(`${pg} : ` + await n.js(`(() => { const t = document.querySelector('header .lx-chapter'), b = document.querySelector('.lx-theme').getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(t); const d = r.getBoundingClientRect().right; return 'fin du titre ' + Math.round(d) + ' px, début du bouton de thème ' + Math.round(b.left) + ' px → ' + (d > b.left ? 'RECOUVREMENT de ' + Math.round(d - b.left) + ' px' : 'ok'); })()`));
  if (pg === '02-fonctions') writeFileSync(`${OUT}/375-titre-ch2.png`, await n.image());
}
await n.fermer(); console.log(log.join('\n')); writeFileSync(`${OUT}/journal-titre375.txt`, log.join('\n'));
