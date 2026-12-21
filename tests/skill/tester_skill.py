"""Test des scripts du skill sur un petit site d'essai (notion neutre « compte plafonné », hors notions évaluées).

Usage : python -X utf8 tests/skill/tester_skill.py
1. Copie le skill seul hors du dépôt (portabilité), prépare le site d'essai avec cette copie.
2. Le site d'essai doit passer les deux vérifications sans erreur.
3. Chaque défaut injecté doit être détecté par le contrôle attendu.
Écrit tests/skill/resultats.md. Demande gcc et un navigateur Chromium (Edge par défaut).
"""
import pathlib, re, shutil, subprocess, sys, tempfile

ICI = pathlib.Path(__file__).resolve().parent
SKILL = ICI.parent.parent / ".claude" / "skills" / "generating-pedagogical-sites"
lignes, echecs = [], 0


def lancer(script, site, *opts):
    r = subprocess.run([sys.executable, "-X", "utf8", str(skill / "scripts" / script), str(site), *opts], capture_output=True, text=True, encoding="utf-8")
    return r.returncode, r.stdout


def noter(nom, ok, detail=""):
    global echecs
    echecs += not ok
    lignes.append(f"| {nom} | {'ok' if ok else '**ÉCHEC**'} | {detail.replace('|', '/')[:160]} |")
    print("ok  " if ok else "ÉCHEC", nom, detail[:160] if not ok else "")


# (nom, fichier, avant, après, motif attendu dans la sortie, script, options)
DEFAUTS = [
    ("sortie simulée différente de GCC", "code/01-exemple.attendu", "80", "81", r"sortie simulée différente", "verifier_site.py", ()),
    ("correction de défi fausse", "chapitres/03-fonction.html", "return c-&gt;plafond - solde(c);", "return c-&gt;plafond;", r"la correction donne", "verifier_site.py", ()),
    ("instruction non prise en charge dans l'exemple modifiable", "chapitres/01-bases.html", '<pre data-fichier="main.c" data-source="../code/01-exemple.c"><code class="language-c">#include', '<pre data-fichier="main.c" data-source="../code/01-exemple.c"><code class="language-c">char z;\n#include', r"ne s.exécute pas", "verifier_site.py", ()),
    ("erreur JavaScript", "js/activites.js", "'use strict';", "'use strict'; nexiste();", r"JavaScript :", "verifier_site.py", ()),
    ("opération de laboratoire refusée par le moteur", "js/activites.js", "code: 'deposer(&c, {v});' }, {", "code: 'char z;' }, {", r"refusée par le moteur", "verifier_site.py", ()),
    ("code de départ déjà juste", "chapitres/03-fonction.html", "return 0; /* à compléter */", "return c-&gt;plafond - solde(c);", r"réussit déjà", "verifier_site.py", ()),
    ("défi non monté", "js/activites.js", "Socle.Defi.mount($('#defi'), { notion: N, cas:", "({ notion: N, cas:", r"pas monté", "verifier_site.py", ()),
    ("extrait absent de son fichier", "chapitres/02-labo.html", "deposer(&amp;c, 50);</code></pre>", "deposer(&amp;c, 40);</code></pre>", r"ne figure pas tel quel", "verifier_site.py", ("--sans-navigateur",)),
    ("ressource externe", "index.html", '<link rel="stylesheet" href="socle/css/pages.css">', '<link rel="stylesheet" href="https://cdn.example.com/x.css">', r"adresse externe \(ressource", "verifier_site.py", ("--sans-navigateur",)),
    ("figure SVG sans texte alternatif", "chapitres/01-bases.html", 'role="img" aria-label="Un compte de plafond 100 contient 80 ; un dépôt de 40 est refusé."', "", r"SVG sans", "verifier_site.py", ("--sans-navigateur",)),
    ("correction absente", "chapitres/02-labo.html", '<details class="lx-correction">', '<details class="autre">', r"sans details.lx-correction", "verifier_site.py", ("--sans-navigateur",)),
    ("bloc de code sans langage déclaré", "chapitres/02-labo.html", '<code class="language-c">deposer', '<code>deposer', r"language-c", "verifier_site.py", ("--sans-navigateur",)),
    ("niveau incomplet dans site.js", "site.js", '{ "id": "fonction"', '{ "x": 1 }, { "id": "fonction"', r"« id » manque", "verifier_site.py", ("--sans-navigateur",)),
    ("C : sortie différente de .attendu", "code/03-defi.attendu", "10", "11", r"sortie différente", "verifier_c.py", ()),
    ("correction sans les #include du code de départ", "chapitres/03-fonction.html", 'data-extrait="../code/03-defi.c"><code class="language-c">#include &lt;stdio.h&gt;\n#include "compte.h"\n\n', 'data-extrait="../code/03-defi.c"><code class="language-c">', r"reprendre les #include", "verifier_site.py", ()),
    ("C : avertissement de GCC", "code/03-defi.c", "    Compte b;\n", "    Compte b;\n    int inutile;\n", r"compilation", "verifier_c.py", ()),
]

with tempfile.TemporaryDirectory() as tmp:
    tmp = pathlib.Path(tmp)
    skill = tmp / "skill"
    shutil.copytree(SKILL, skill)  # portabilité : la copie seule doit suffire
    def site_neuf(nom):
        d = tmp / nom
        subprocess.run([sys.executable, "-X", "utf8", str(skill / "scripts" / "preparer.py"), str(d)], check=True, capture_output=True)
        shutil.copytree(ICI / "site-essai", d, dirs_exist_ok=True)
        return d
    base = site_neuf("base")
    r = subprocess.run([sys.executable, "-X", "utf8", str(skill / "scripts" / "preparer.py"), str(base)], capture_output=True, text=True, encoding="utf-8")
    noter("preparer.py contrôle le socle copié et affiche SOCLE OK", r.returncode == 0 and r.stdout.strip().endswith("SOCLE OK"), r.stdout.strip()[-80:])
    bris = tmp / "skill-bris"; shutil.copytree(skill, bris); (bris / "assets" / "socle" / "js" / "moteur.js").unlink()  # copie temporaire, socle original intact
    r = subprocess.run([sys.executable, "-X", "utf8", str(bris / "scripts" / "preparer.py"), str(tmp / "site-bris")], capture_output=True, text=True, encoding="utf-8")
    noter("preparer.py détecte un fichier indispensable absent du socle", r.returncode != 0 and "SOCLE ABSENT OU INCOMPLET" in r.stderr and "js/moteur.js" in r.stderr, r.stderr.strip()[-80:])
    c, out = lancer("verifier_c.py", base); noter("site d'essai : verifier_c.py sans échec", c == 0, out.strip().splitlines()[-2] if out.strip() else "")
    c, out = lancer("verifier_site.py", base); noter("site d'essai : verifier_site.py sans erreur", c == 0 and "Navigateur utilisé" in out, out.strip().splitlines()[-1])
    noter("site d'essai : chaque activité montée dans le navigateur", "simulateurs 1, laboratoires 0, defis 1" in out and "simulateurs 0, laboratoires 1, defis 1" in out and "carte montée" in out)
    c, out = lancer("verifier_site.py", base, "--sans-navigateur"); noter("sans navigateur : le contrôle est déclaré non vérifié", c == 0 and "NON VÉRIFIÉ" in out)
    r = subprocess.run([sys.executable, "-X", "utf8", str(skill / "scripts" / "preparer.py"), str(skill / "x")], capture_output=True, text=True, encoding="utf-8")
    noter("preparer.py refuse d'écrire dans le dossier du skill", r.returncode != 0 and not (skill / "x").exists())
    for i, (nom, f, a, b, motif, script, opts) in enumerate(DEFAUTS):
        d = site_neuf(f"defaut{i}")
        t = (d / f).read_text(encoding="utf-8"); assert a in t, nom
        (d / f).write_text(t.replace(a, b, 1), encoding="utf-8")
        c, out = lancer(script, d, *opts)
        m = next((l for l in out.splitlines() if re.search(motif, l)), "")
        noter(f"défaut détecté : {nom}", c != 0 and bool(m), m.strip() or out[-200:])

(ICI / "resultats.md").write_text("# Résultats du test des scripts du skill\n\nProduit par `python -X utf8 tests/skill/tester_skill.py`, sur une copie du skill hors du dépôt. "
                                  f"**{echecs} échec(s).**\n\n| Vérification | Résultat | Détail |\n|---|---|---|\n" + "\n".join(lignes) + "\n", encoding="utf-8")
print(f"\n{echecs} échec(s)" if echecs else "\nTout est conforme")
sys.exit(1 if echecs else 0)
