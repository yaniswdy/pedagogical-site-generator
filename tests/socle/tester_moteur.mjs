// Compare le moteur de simulation à GCC, vérifie ses refus et ses garde-fous, puis son affichage.
// Usage : node tests/socle/tester_moteur.mjs   (écrit resultats/moteur.md et moteur.png ; demande gcc dans le PATH)
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ouvrir, pause } from './navigateur.mjs';

const ICI = dirname(fileURLToPath(import.meta.url)), JS = join(ICI, '../../.claude/skills/generating-pedagogical-sites/assets/socle/js'), SIM = join(ICI, 'simulation');
for (const f of [join(JS, 'moteur.js'), join(SIM, 'notions.js'), join(SIM, 'programmes.js')]) await import(pathToFileURL(f).href);
const { Moteur } = globalThis.Socle, { Notions, Programmes } = globalThis;
const TMP = mkdtempSync(join(tmpdir(), 'moteur-')), groupes = [];
let echecs = 0, nf = 0;
const groupe = (t) => { groupes.push([t, []]); console.log('\n' + t); };
function verifier(nom, ok, detail = '') {
  if (!ok) { echecs++; console.log('  ÉCHEC  ' + nom + '  ' + detail); }
  groupes.at(-1)[1].push([nom.replace(/\|/g, '\\|'), ok ? 'ok' : 'ÉCHEC']); return ok;
}
const bilan = () => console.log('  ' + groupes.at(-1)[1].filter((x) => x[1] === 'ok').length + ' ok');
function compiler(src, ...opt) {
  const c = join(TMP, `p${++nf}.c`), exe = c.replace('.c', '.exe'); writeFileSync(c, src);
  const r = spawnSync('gcc', ['-std=c11', ...opt, '-I', SIM, c, '-o', exe], { encoding: 'utf8' }); return { ok: r.status === 0, exe, msg: r.stderr };
}
function lancer(exe, ...args) { const r = spawnSync(exe, args, { encoding: 'utf8', timeout: 5000, maxBuffer: 1 << 26 }); return { sortie: r.stdout.replace(/\r\n/g, '\n'), code: r.status }; }
function simuler(src, notion, reglages) { // va jusqu'au bout ; code = valeur renvoyée par main
  const m = Moteur.creer(src, notion, reglages); if (m.erreur) return { erreur: m.erreur };
  let e, d; while ((e = m.pas())) d = e;
  return d.erreur ? { erreur: d.erreur, sortie: d.sortie } : { sortie: d.sortie, code: +/renvoie (-?\d+)\.$/.exec(d.explication)[1], etapes: d.numero, fuites: d.fuites };
}

groupe('Programmes C : même sortie et même code de retour que GCC');
for (const [notion, nom, src] of Programmes) {
  const c = compiler(src, '-Wall', '-Wextra', '-Werror', '-Wno-parentheses', '-Wno-bool-compare', '-Wno-dangling-else');
  if (!verifier(`${notion}, « ${nom} » : accepté par GCC`, c.ok, c.msg)) continue;
  const g = lancer(c.exe), s = simuler(src, Notions[notion]);
  verifier(`${notion}, « ${nom} » : résultat identique (${s.etapes} étapes)`, s.sortie === g.sortie && s.code === g.code, JSON.stringify([s, g]));
}
bilan();

/* Programmes tirés au hasard (graine fixe) : ce que le moteur accepte et termine doit donner le résultat de GCC, avec et sans optimisation */
groupe('Programmes aléatoires');
let graine = 20261219;
const h = (n) => { graine = (Math.imul(graine, 1103515245) + 12345) >>> 0; return (graine >>> 8) % n; }, un = (l) => l[h(l.length)];
const AIDES = 'int fact(int n) { if (n <= 0) return 1; return n * fact(n - 1); }\nint pgcd(int a, int b) { if (b == 0) return a; return pgcd(b, a % b); }\nint max(int a, int b) { if (a > b) return a; else return b; }\n';
function expr(v, p) {
  if (!p || !h(4)) return h(3) ? un(v) : String(h(h(5) ? 12 : 70000));
  const a = () => expr(v, p - 1);
  return un([() => `${a()} + ${a()}`, () => `${a()} - ${a()}`, () => `${a()} * ${a()}`, () => `(${a()}) / (${a()})`, () => `${a()} % ${a()}`, () => `(${a()})`, () => `-${un(v)}`, () => `!(${a()})`,
    () => `(${a()} ${un(['<', '<=', '>', '>=', '==', '!='])} ${a()})`, () => `(${a()} ${un(['&&', '||'])} ${a()})`, () => `max(${a()}, ${a()})`, () => `pgcd(${a()}, ${a()})`, () => `fact(${h(9)})`, () => 'p.sommet', () => 'est_vide(&p)'])();
}
/* w : variables modifiables, v : variables lisibles */
function instr(v, p, w = ['a', 'b', 'c']) {
  const e = () => expr(v, 2), corps = (v2, w2) => `{ ${Array.from({ length: 1 + h(3) }, () => instr(v2, p - 1, w2)).join(' ')} }`;
  const base = [() => `${un(w)} = ${e()};`, () => `${un(w)} ${un(['+=', '-=', '*=', '/=', '%='])} ${e()};`, () => `${un(w)}${un(['++', '--'])};`, () => `printf("%d %d\\n", ${e()}, ${e()});`, () => `empiler(&p, ${e()});`,
    () => `if (!est_vide(&p)) ${un(w)} = depiler(&p);`, () => 'afficher_pile(&p);'];
  const blocs = [() => `if (${e()}) ${corps(v, w)} else ${corps(v, w)}`, () => `for (int i = 0; i < ${1 + h(4)}; i++) ${corps([...v, 'i'], w)}`, () => `{ int b = ${expr(['a', 'c'], 2)}; ${instr(v, p - 1, w)} }`,
    () => `while (a > 0) { a /= 2; ${instr(v, 0, w.filter((x) => x !== 'a'))} if (c > 50) break; }`];
  return un(p ? [...base, ...blocs] : base)();
}
const N = { ...Notions.piles, instructions: ['si', 'boucles', 'fonctions'] }, gardes = [], arrets = [], refus = {};
for (let i = 0; i < 1500; i++) {
  const corps = `{\n  int a = ${h(20)}, b = ${h(2) ? '-' : ''}${h(10)}, c = ${h(9)};\n  Pile p; initialiser(&p);\n  ${Array.from({ length: 4 + h(8) }, () => instr(['a', 'b', 'c'], 2)).join('\n  ')}\n  afficher_pile(&p);\n  printf("%d %d %d\\n", a, b, c);\n  return a;\n}\n`;
  const s = simuler('#include <stdio.h>\n#include "pile.h"\n' + AIDES + 'int main(void)\n' + corps, N);
  if (!s.erreur) { gardes.push([corps, s]); continue; }
  arrets.push([corps, s]); const g = s.erreur.genre; refus[g] = (refus[g] || 0) + 1;
  if (g !== 'execution' && g !== 'limite') verifier('programme aléatoire ' + i + ' : refusé à tort', false, JSON.stringify(s.erreur) + corps);
}
const tout = '#include <stdio.h>\n#include "pile.h"\n' + AIDES + gardes.map(([c], i) => `int prog${i}(void)\n${c}`).join('') + 'int main(void)\n{\n' + gardes.map((_, i) => `printf("\\x01"); printf("\\x02%d", prog${i}());\n`).join('') + '}\n';
for (const o of ['-O0', '-O2']) {
  const c = compiler(tout, o), r = c.ok ? lancer(c.exe).sortie.split('\x01').slice(1) : [];
  const faux = gardes.findIndex(([, s], i) => r[i] !== s.sortie + '\x02' + s.code);
  verifier(`${gardes.length} programmes terminés par le moteur : tous identiques à GCC ${o}`, c.ok && faux < 0, c.ok ? faux >= 0 && gardes[faux][0] + JSON.stringify([gardes[faux][1], r[faux]]) : c.msg.slice(0, 600));
}
/* Arrêts : GCC compile des pièges sur les comportements indéfinis ; le programme réel doit s'interrompre au même endroit, après la même sortie */
{
  const tous = [...arrets, ...gardes.slice(0, 100)], src = '#include <stdio.h>\n#include <stdlib.h>\n#include "pile.h"\n' + AIDES + tous.map(([c], i) => `int prog${i}(void)\n${c}`).join('') +
    `int main(int argc, char **argv)\n{\nint (*t[])(void) = { ${tous.map((_, i) => 'prog' + i)} };\nsetvbuf(stdout, NULL, _IONBF, 0);\nif (argc > 1) t[atoi(argv[1])]();\nprintf("\\x03");\nreturn 0;\n}\n`;
  const c = compiler(src, '-O0', '-fsanitize=undefined', '-fsanitize-trap=undefined'), faux = [];
  /* un dépassement entre constantes est signalé par GCC dès la compilation : même ligne que celle du moteur */
  const signalees = new Set([...c.msg.matchAll(/\.c:(\d+):.*-Woverflow/g)].map((x) => +x[1])), debut = []; let l = 4 + AIDES.split('\n').length - 1, constants = 0;
  tous.forEach(([corps], i) => { debut[i] = l + 1; l += corps.split('\n').length; });
  if (c.ok) tous.forEach(([, s], i) => { const r = lancer(c.exe, String(i)); if (r.sortie !== s.sortie + (s.erreur ? '' : '\x03')) { if (s.erreur && signalees.has(debut[i] + s.erreur.ligne - 7)) constants++; else faux.push(i); } });
  verifier(`${arrets.length} programmes arrêtés par le moteur : GCC y détecte aussi un comportement indéfini (${arrets.length - constants} à l’exécution, après exactement la même sortie ; ${constants} dès la compilation, sur la même ligne)`, c.ok && !faux.some((i) => i < arrets.length), c.ok ? faux.length && tous[faux[0]][0] + JSON.stringify([tous[faux[0]][1], lancer(c.exe, String(faux[0]))]) : c.msg.slice(0, 500));
  verifier('100 programmes acceptés : GCC n’y détecte aucun comportement indéfini', c.ok && !faux.some((i) => i >= arrets.length));
}
const arretes = Object.entries(refus).map(([g, n]) => `${n} « ${g} »`).join(', ');
groupes.at(-1)[1].push([`Autres programmes tirés, arrêtés avec un message (division par zéro, dépassement…) et donc sans résultat final à comparer : ${arretes}`, 'information']); console.log('  arrêtés : ' + arretes); bilan();

/* Refus à l'analyse. C correct : GCC l'accepte et le moteur dit « non pris en charge ». Programme faux : GCC le refuse aussi. */
const P = (t) => `#include <stdio.h>\n#include <stdlib.h>\n#include "pile.h"\nint main(void)\n{\n${t}\n}\n`, L = (t, avant = '') => `#include <stdio.h>\n#include "liste.h"\n${avant}\nint main(void)\n{\n${t}\n}\n`;
function refuse(nom, src, notion, genre, ligne, gccAccepte) {
  const e = Moteur.creer(src, notion).erreur || {}, c = compiler(src, '-fsyntax-only', ...(gccAccepte ? [] : ['-Wall', '-Wextra', '-Werror', '-pedantic-errors']));
  verifier(nom, e.genre === genre && e.ligne === ligne && e.message.length > 15 && c.ok === gccAccepte, JSON.stringify(e) + ' gcc accepte : ' + c.ok + ' ' + c.msg.slice(0, 200));
}
groupe('Instructions non prises en charge : du C correct, refusé avec un message');
for (const [nom, t] of [['tableau', 'int t[3];'], ['`char`', 'char c = 65;'], ['`double`', 'double d = 1.5;'], ['`switch`', 'switch (1) { default: ; }'], ['`do … while`', 'do { } while (0);'], ['`continue`', 'for (int i = 0; i < 2; i++) { continue; }'],
  ['`? :`', 'int a = 1 ? 2 : 3;'], ['`&` bit à bit', 'int a = 6 & 3;'], ['`<<`', 'int a = 1 << 3;'], ['conversion `(int)`', 'int a = (int) 3;'], ['affectation dans une condition', 'int a = 0; if ((a = 1)) { }'], ['affectations en chaîne', 'int a, b; a = b = 2;'],
  ['`i++` dans une expression', 'int i = 0; int j = i++;'], ['`++i` seul', 'int i = 0; ++i;'], ['`const`', 'const int a = 1;'], ['`sizeof` seul', 'int a = sizeof(int);'], ['pointeur vers `int`', 'int a = 1; int *q = &a;'], ['déréférencement', 'Pile p; (*(&p)).sommet = 0;'],
  ['lecture d’un tableau de structure', 'Pile p; initialiser(&p); int a = p.donnees[0];'], ['copie de structure', 'Pile p, q; initialiser(&p); q = p;'], ['initialisation de structure', 'Pile p = {0};'], ['nombre octal', 'int a = 010;'], ['nombre hexadécimal', 'int a = 0x1F;'],
  ['`%s` dans `printf`', 'printf("%s", "a");'], ['format `%5d`', 'printf("%5d", 3);'], ['`scanf`', 'int a; scanf("%d", &a);'], ['virgule entre expressions', 'int a, b; a = 1, b = 2;'], ['instruction sans effet', '3 + 4;'], ['`malloc` hors de l’activité', 'Pile *p = malloc(sizeof(Pile));'],
  ['ordre d’évaluation non fixé par le C', 'Pile p; initialiser(&p); empiler(&p, 1); empiler(&p, 2); int a = depiler(&p) - depiler(&p);'], ['ordre non fixé dans `printf`', 'Pile p; initialiser(&p); empiler(&p, 1); printf("%d %d", p.sommet, depiler(&p));']])
  refuse(nom, P(t), Notions.piles, 'non-pris-en-charge', 6, true);
refuse('fonction, dans une activité limitée à `main`', '#include "pile.h"\nint f(void) { return 1; }\nint main(void) { return f(); }', Notions.piles, 'non-pris-en-charge', 2, true);
refuse('`#define`', '#define X 3\nint main(void) { return X; }', Notions.piles, 'non-pris-en-charge', 1, true);
refuse('variable globale', 'int g;\nint main(void) { return 0; }', Notions.piles, 'non-pris-en-charge', 1, true);
refuse('en-tête inconnu', '#include <math.h>\nint main(void) { return 0; }', Notions.piles, 'non-pris-en-charge', 1, true);
refuse('définition de structure', '#include "liste.h"\nstruct A { int x; };\nint main(void) { return 0; }', Notions.listes, 'non-pris-en-charge', 2, true);
refuse('pointeur de pointeur', L('Maillon *t = NULL; Maillon **q = &t;'), Notions.listes, 'non-pris-en-charge', 6, true);
refuse('ordre non fixé, effet caché dans une fonction', L('return f(1) - f(2);', 'int f(int n) { printf("%d", n); return n; }'), Notions.listes, 'non-pris-en-charge', 6, true);
bilan();

groupe('Programmes faux : refusés par le moteur comme par GCC');
for (const [nom, t, genre, l = 6] of [['point-virgule oublié', 'int a = 1\nreturn a;', 'syntaxe'], ['parenthèse oubliée', 'int a = (1 + 2;\nreturn a;', 'syntaxe'], ['accolade oubliée', 'if (1) {', 'syntaxe', 8], ['expression incomplète', 'int a = 1 + ;', 'syntaxe'], ['commentaire non fermé', '/* oups', 'syntaxe'],
  ['variable non déclarée', 'x = 3;', 'invalide'], ['double déclaration', 'int a = 1; int a = 2; return a;', 'invalide'], ['fonction inconnue', 'avancer(3);', 'invalide'], ['mauvais nombre d’arguments', 'Pile p; empiler(&p);', 'invalide'], ['mauvais type d’argument', 'Pile p; empiler(3, 4);', 'invalide'],
  ['`&` oublié', 'Pile p; initialiser(p);', 'invalide'], ['champ inconnu', 'Pile p; p.taille = 0;', 'invalide'], ['`->` au lieu de `.`', 'Pile p; p->sommet = 0;', 'invalide'], ['valeur d’une fonction `void`', 'Pile p; int a = initialiser(&p);', 'invalide'], ['`%d` sans valeur', 'printf("%d");', 'invalide'],
  ['`break` hors boucle', 'break;', 'invalide'], ['`else` sans `if`', 'else { }', 'syntaxe'], ['affectation à une valeur', '3 = 4;', 'invalide']])
  refuse(nom, P(t), Notions.piles, genre, l, false);
refuse('`stdio.h` oublié', 'int main(void)\n{\nprintf("a");\n}', Notions.recursivite, 'invalide', 3, false);
refuse('fonction utilisée avant sa déclaration', 'int main(void) { return f(1); }\nint f(int n) { return n; }', Notions.recursivite, 'invalide', 1, false);
refuse('`return` sans valeur', 'int f(void) { return; }\nint main(void) { return f(); }', Notions.recursivite, 'invalide', 1, false);
refuse('pointeur affecté à un entier', L('Maillon *t = NULL; int a = t;'), Notions.listes, 'invalide', 6, false);
bilan();

groupe('Opérations invalides à l’exécution (comportement indéfini en C, donc non comparable à GCC)');
for (const [nom, notion, src, motif] of [['dépiler une pile vide', 'piles', P('Pile p; initialiser(&p); int x = depiler(&p);'), /pile vide/], ['pile non initialisée', 'piles', P('Pile p; empiler(&p, 1);'), /avant `initialiser`/], ['variable non initialisée', 'piles', P('int a; int b = a;'), /indéterminé/],
  ['division par zéro', 'piles', P('int a = 0; int b = 3 / a;'), /Division par zéro/], ['reste par zéro', 'piles', P('int a = 0; int b = 3 % a;'), /Division par zéro/], ['dépassement d’un `int`', 'piles', P('int a = 2147483647; a++;'), /capacité d.un `int`/],
  ['pointeur `NULL`', 'listes', L('Maillon *t = NULL; t->valeur = 3;'), /`t` vaut `NULL`/], ['mémoire déjà libérée', 'listes', L('Maillon *t = malloc(sizeof(Maillon)); t->valeur = 1; free(t); printf("%d", t->valeur);'), /existe plus/], ['double `free`', 'listes', L('Maillon *t = malloc(sizeof(Maillon)); free(t); free(t);'), /déjà été libérée/],
  ['`free` d’une variable locale', 'listes', L('Maillon m; free(&m);'), /obtenue par `malloc`/], ['champ non initialisé', 'listes', L('Maillon *t = malloc(sizeof(Maillon)); Maillon *s = t->suivant;'), /indéterminé/], ['adresse d’une variable disparue', 'listes', L('Maillon *t = f(); t->valeur = 1;', 'Maillon *f(void) { Maillon m; return &m; }'), /existe plus/],
  ['liste qui boucle', 'listes', L('Maillon *t = NULL; inserer_tete(&t, 1); t->suivant = t; afficher_liste(t);'), /boucle sur elle-même/], ['`return` manquant', 'recursivite', 'int f(int n) { if (n) return 1; }\nint main(void) { return f(0); }', /sans `return`/]]) {
  const s = simuler(src, Notions[notion]); verifier(nom, s.erreur?.genre === 'execution' && motif.test(s.erreur.message) && s.erreur.ligne > 0, JSON.stringify(s));
}
const perte = simuler(L('Maillon *t = NULL; inserer_tete(&t, 1); inserer_tete(&t, 2); t = NULL;'), Notions.listes);
verifier('mémoire jamais libérée : signalée à la fin', perte.fuites === 2, JSON.stringify(perte)); bilan();

groupe('Garde-fous');
const R = (f, t) => `#include <stdio.h>\n${f}\nint main(void) { ${t} }`;
for (const [nom, s, r] of [['boucle infinie arrêtée', R('', 'while (1) { }')], ['`for (;;)` arrêté', R('', 'for (;;) ;')], ['récursion sans cas d’arrêt arrêtée', R('int f(int n) { return f(n + 1); }', 'return f(0);')], ['limite d’étapes réglable', R('', 'for (int i = 0; i < 100; i++) ;'), { etapes: 50 }],
  ['expression trop imbriquée', R('', 'int a = ' + '('.repeat(5000) + '1' + ')'.repeat(5000) + ';')], ['programme trop long', R('', 'int a = 1;' + ' '.repeat(30000))]]) {
  const t = performance.now(), x = simuler(s, Notions.recursivite, r), ms = Math.round(performance.now() - t); verifier(nom, x.erreur?.genre === 'limite' && ms < 3000, ms + ' ms ' + JSON.stringify(x));
}
const pieges = ['alert(1)', 'window.pirate = 1', 'globalThis.pirate = 1', 'constructor.constructor("globalThis.pirate = 1")()', 'eval("globalThis.pirate = 1")', '(() => { globalThis.pirate = 1 })()', '`${globalThis.pirate = 1}`', '__proto__.x = 1', 'toString()', 'int __proto__ = 3; return __proto__', 'int constructor = 4; return constructor'];
const rep = pieges.map((p) => { try { return simuler(R('', p + ';'), Notions.recursivite); } catch (e) { return { exception: e.message }; } });
verifier('texte JavaScript saisi : jamais exécuté, toujours refusé avec un message', rep.slice(0, 9).every((r) => r.erreur) && globalThis.pirate === undefined, JSON.stringify(rep));
verifier('noms sensibles en JavaScript : de simples variables', rep[9].code === 3 && rep[10].code === 4, JSON.stringify(rep.slice(9)));
verifier('aucun `eval`, `new Function` ni minuterie à texte dans le socle', readdirSync(JS).every((f) => !/\beval\s*\(|\bnew\s+Function\b|set(Timeout|Interval)\s*\(\s*['"`]/.test(readFileSync(join(JS, f), 'utf8'))));
bilan();

groupe('Suivi des états');
{
  const tracer = (m) => { const l = []; let e; while ((e = m.pas())) l.push(e); return l; }, m = Moteur.creer(Programmes[0][2], Notions.piles), a = tracer(m);
  const emp = a.find((e) => /empiler\(&p, 20\)/.test(Programmes[0][2].split('\n')[e.ligne - 1]));
  verifier('empiler 20 : les changements sont exactement `donnees[1]` et `sommet`', JSON.stringify(emp.changements) === '["0/p.donnees[1]","0/p.sommet"]', JSON.stringify(emp.changements));
  verifier('après la fin, plus aucune étape', m.pas() === null);
  m.reinitialiser(); verifier('réinitialiser puis rejouer donne exactement les mêmes étapes', JSON.stringify(tracer(m)) === JSON.stringify(a));
  m.reinitialiser(); m.pas(); const e1 = m.pas(), fige = JSON.stringify(e1); m.pas(); m.pas(); verifier('un état déjà reçu ne change plus ensuite', JSON.stringify(e1) === fige);
  const f = tracer(Moteur.creer(Programmes[2][2], Notions.recursivite)), suite = f.filter((e) => e.genre === 'appel' || e.genre === 'retour').map((e) => (e.genre === 'appel' ? '+' : '-') + e.appels.at(-1).titre).join(' ');
  verifier('factorielle : appels et retours dans l’ordre', suite === '+fact(4) +fact(3) +fact(2) +fact(1) +fact(0) -fact(0) -fact(1) -fact(2) -fact(3) -fact(4)', suite);
  verifier('factorielle : chaque retour annonce la bonne valeur', f.filter((e) => e.genre === 'retour').map((e) => /renvoie (\d+)/.exec(e.explication)[1]).join() === '1,1,2,6,24');
  const ins = tracer(Moteur.creer(Programmes[1][2], Notions.listes)).find((e) => e.explication.startsWith('`tete->suivant` reçoit'));
  verifier('liste : relier un maillon ne change que le champ `suivant` concerné', JSON.stringify(ins.changements) === '["#2.suivant"]', JSON.stringify(ins.changements));
}
bilan();

groupe('Forme du programme (exigences de méthode des défis) : conformes et contre-exemples justes mais interdits');
{ // la forme dit comment la fonction est écrite, pas qu'elle est juste : chaque programme est d'abord comparé à GCC
  const R = Notions.recursivite, G = '\nint main(void)\n{\n    g(3);\n    return 0;\n}\n', M = '\nint main(void)\n{\n    printf("%d\\n", f(5));\n    return 0;\n}\n', I = '#include <stdio.h>\n';
  const cas = [
    ['terminale avec accumulateur (conforme)', 'f_acc', I + 'int f_acc(int n, int acc)\n{\n    if (n <= 1) {\n        return acc;\n    }\n    return f_acc(n - 1, n * acc);\n}\nint f(int n)\n{\n    return f_acc(n, 1);\n}' + M, (r) => r.appels.length === 1 && r.appels.every((x) => x.terminal) && !r.boucles.length],
    ['procédure : appel en dernière instruction (conforme)', 'g', I + 'void g(int n)\n{\n    if (n == 0) {\n        return;\n    }\n    printf("%d\\n", n);\n    g(n - 1);\n}' + G, (r) => r.appels.length === 1 && r.appels[0].terminal, '3\n2\n1\n'],
    ['récursive non terminale (contre-exemple de « terminale »)', 'f', I + 'int f(int n)\n{\n    if (n <= 1) {\n        return 1;\n    }\n    return n * f(n - 1);\n}' + M, (r) => r.appels.length === 1 && !r.appels[0].terminal && r.appels[0].ligne === 7],
    ['procédure : appel suivi d’une instruction (contre-exemple de « terminale »)', 'g', I + 'void g(int n)\n{\n    if (n == 0) {\n        return;\n    }\n    printf("%d\\n", n);\n    g(n - 1);\n    n = 0;\n}' + G, (r) => r.appels.length === 1 && !r.appels[0].terminal, '3\n2\n1\n'],
    ['boucle (contre-exemple de « récursive » et « sans-boucle »)', 'f', I + 'int f(int n)\n{\n    int r = 1;\n    while (n > 1) {\n        r = r * n;\n        n = n - 1;\n    }\n    return r;\n}' + M, (r) => !r.appels.length && r.boucles.length === 1],
    ['limite connue : la récursion croisée (f → aux → f) n’est pas vue comme un appel de f à elle-même', 'f', I + 'int aux(int n);\nint f(int n)\n{\n    return aux(n);\n}\nint aux(int n)\n{\n    if (n <= 1) {\n        return 1;\n    }\n    return n * f(n - 1);\n}' + M, (r) => !r.appels.length && r.appelees.includes('aux') && r.appelees.includes('f')],
  ];
  for (const [nom, fn, src, attendu, sortie = '120\n'] of cas) {
    const c = compiler(src, '-Wall', '-Wextra', '-Werror'), s = simuler(src, R), g = c.ok && lancer(c.exe);
    verifier(`${nom} : juste (même sortie que GCC)`, c.ok && !s.erreur && s.sortie === g.sortie && g.sortie === sortie, c.msg + JSON.stringify(s.erreur || s.sortie));
    const r = Moteur.forme(src, R, fn); verifier(`${nom} : forme reconnue`, !!r && attendu(r), JSON.stringify(r));
  }
  verifier('programme refusé par le moteur : pas de forme (les cas le signalent déjà)', Moteur.forme('int main(void) { int x = 2 << 1; return x; }', R, 'f') === null);
}
bilan();

groupe('Affichage synchronisé (Edge)');
const n = await ouvrir(), PAGE = pathToFileURL(join(SIM, 'index.html')).href, images = [];
const t = (s) => n.js(`document.querySelector(${JSON.stringify(s)})?.textContent ?? ''`), bouton = (b) => n.js(`document.querySelector('[data-c=${b}]').click()`), etat = () => t('.lx-status');
const lignes = () => n.js(`[...document.querySelectorAll('.lx-vars tbody tr')].map((r) => [...r.cells].map((c) => c.textContent).join(' ') + (r.className === 'is-changed' ? ' *' : '')).join(' ; ')`);
const chaines = () => n.js(`document.querySelector('.lx-liens-zone').getAttribute('aria-label')`);
const saisir = (c) => n.js(`(() => { const a = document.querySelector('textarea'); a.value = ${JSON.stringify(c)}; a.dispatchEvent(new Event('input')); })()`);
const pas = async (k) => { for (let i = 0; i < k; i++) await bouton('step'); };
await n.taille(1440, 900, true); await n.aller(PAGE); await pas(4);
verifier('pas à pas : ligne surlignée, variable et explication correspondent', await t('.lx-ed-gutter .is-active') === '10' && await lignes() === 'p.sommet int 2 *' && /Écrit 20 dans donnees\[1\]/.test(await t('.lx-explain')), [await t('.lx-ed-gutter .is-active'), await lignes(), await t('.lx-explain')].join(' / '));
verifier('la vue de la pile suit', await n.js(`document.querySelectorAll('.lx-slot.is-on').length`) === 2 && await t('.lx-slot.is-top b') === '20');
await pas(2); images.push(['Pile, après depiler', await n.image()]);
verifier('la simulation annonce qu’elle n’est pas une compilation', /n.est pas compilé/.test(await t('.lx-sim-banner')) && /non compilé/.test(await t('.lx-console')) && /sortie simulée/.test(await t('.lx-ws-console')));
verifier('la liste de ce qui est pris en charge vient de l’activité', /bool empiler\(Pile \*, int\)/.test(await t('.lx-sim-banner details')) && !/malloc/.test(await t('.lx-sim-banner details')));
await bouton('reset'); verifier('réinitialiser vide la console, les variables et la vue', await etat() === 'Prêt' && !(await t('.lx-console')) && await n.js(`document.querySelectorAll('.lx-slot.is-on, .is-active').length`) === 0);
await n.js(`(() => { const c = document.querySelector('.lx-speed input'); c.value = 3; c.dispatchEvent(new Event('input')); })()`);
await bouton('run'); await pause(1200); await bouton('pause'); const fige = await t('.lx-ed-gutter .is-active'); await pause(800);
verifier('pause : l’exécution s’arrête où elle en est', await etat() === 'En pause' && +fige > 6 && fige === await t('.lx-ed-gutter .is-active'), fige);
await bouton('run'); for (let i = 0; i < 80 && await etat() !== 'Terminé'; i++) await pause(100);
verifier('reprise jusqu’à la fin, sortie complète', await etat() === 'Terminé' && /retire : 30\nsommet : 35/.test(await t('.lx-console')), await t('.lx-console'));
await saisir(P('Pile p;\ninitialiser(&p);\nint y = 2 << 1;')); verifier('modifier le code remet la simulation à zéro', await etat() === 'Prêt');
await bouton('run'); verifier('instruction non prise en charge : ligne marquée, message, rien n’est exécuté', await t('.lx-ed-gutter .is-error') === '8' && /non pris en charge/.test(await t('.lx-console')) && /<</.test(await t('.lx-explain')) && /Aucune variable/.test(await lignes()), await t('.lx-explain'));
images.push(['Instruction non prise en charge', await n.image()]);
await saisir(P('Pile p;\ninitialiser(&p);\ndepiler(&p);')); await pas(3);
verifier('opération invalide : arrêt sur la ligne fautive', await etat() === 'Arrêt sur erreur' && await t('.lx-ed-gutter .is-error') === '8' && /pile vide/.test(await t('.lx-explain')));
await saisir('<img src=x onerror="window.pirate=1">'); await bouton('run'); await pause(200); verifier('du HTML saisi reste du texte', await n.js(`window.pirate === undefined && !document.querySelector('.lx-ws img')`));
await n.aller(PAGE + '#listes'); await pas(6);
verifier('liste : la vue montre les maillons et le pointeur', /^tete → 7 → 3 → NULL ; m → 5 → \?$/.test(await chaines()), await chaines()); images.push(['Liste chaînée, insertion en cours', await n.image()]);
await n.aller(PAGE + '#recursivite'); await pas(5);
verifier('récursivité : un contexte par appel, avec ses propres variables', /fact\(2\)n = 2en cours.*fact\(3\)n = 3en attente.*fact\(4\)n = 4en attente.*main\(\)/.test(await t('.lx-appels')) && /n int 4.*n int 3.*n int 2/.test(await lignes()), await t('.lx-appels') + ' ' + await lignes()); images.push(['Récursivité, trois appels en attente', await n.image()]);
for (const [l, ht] of [[390, 844], [768, 1024]]) { await n.taille(l, ht, true); await n.aller(PAGE); verifier(`${l} × ${ht} : pas de défilement horizontal`, await n.js('document.documentElement.scrollWidth <= innerWidth')); }
verifier('aucune erreur JavaScript', !n.erreurs.length, n.erreurs.join(' | '));
writeFileSync(join(TMP, 'planche.html'), '<meta charset="utf-8"><style>body{margin:10px;font:14px sans-serif;display:grid;grid-template-columns:1fr 1fr;gap:10px}img{width:100%;display:block}</style>' + images.map(([x, i]) => `<div>${x}<img src="data:image/png;base64,${i.toString('base64')}"></div>`).join(''));
await n.taille(1800, 1190); await n.aller(pathToFileURL(join(TMP, 'planche.html')).href); writeFileSync(join(ICI, 'resultats/moteur.png'), await n.image()); await n.fermer(); bilan();

const gcc = execFileSync('gcc', ['--version'], { encoding: 'utf8' }).split('\n')[0].trim();
writeFileSync(join(ICI, 'resultats/moteur.md'), `# Résultats des tests du moteur de simulation\n\nProduit par \`node tests/socle/tester_moteur.mjs\` avec ${gcc}. **${echecs ? echecs + ' échec(s)' : 'Aucun échec'}.** Captures : [moteur.png](moteur.png).\n` +
  groupes.map(([g, l]) => `\n## ${g}\n\n| Vérification | Résultat |\n|---|---|\n` + l.map((x) => `| ${x.join(' | ').replace(/\n/g, ' ')} |`).join('\n') + '\n').join(''));
rmSync(TMP, { recursive: true, force: true }); console.log(echecs ? `\n${echecs} échec(s)` : '\nTout est conforme'); process.exit(echecs ? 1 : 0);
