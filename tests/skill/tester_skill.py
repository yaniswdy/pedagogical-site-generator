"""Test des scripts du skill sur un petit site d'essai (notion neutre « compte plafonné », hors notions évaluées).

Usage : python -X utf8 tests/skill/tester_skill.py [lot/nombre]   (2/4 : un quart des défauts injectés, sans écrire resultats.md ; la suite entière prend environ 5 min, bien plus si la machine est chargée)
1. Copie le skill seul hors du dépôt (portabilité), prépare le site d'essai avec cette copie.
2. Le site d'essai doit passer les deux vérifications sans erreur.
3. Chaque défaut injecté doit être détecté par le contrôle attendu.
Écrit tests/skill/resultats.md. Demande gcc et un navigateur Chromium (Edge par défaut).
"""
import pathlib, re, shutil, subprocess, sys, tempfile

ICI = pathlib.Path(__file__).resolve().parent
SKILL = ICI.parent.parent / ".claude" / "skills" / "generating-pedagogical-sites"
lignes, echecs = [], 0
LOT, NB = map(int, sys.argv[1].split("/")) if len(sys.argv) > 1 else (1, 1)


def lancer(script, site, *opts):
    r = subprocess.run([sys.executable, "-X", "utf8", str(skill / "scripts" / script), str(site), *opts], capture_output=True, text=True, encoding="utf-8", timeout=300)
    return r.returncode, r.stdout


def noter(nom, ok, detail=""):
    global echecs
    echecs += not ok
    lignes.append(f"| {nom} | {'ok' if ok else '**ÉCHEC**'} | {detail.replace('|', '/')[:160]} |")
    print("ok  " if ok else "ÉCHEC", nom, detail[:160] if not ok else "", flush=True)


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
    # V2 : défauts d'EXP-007 à EXP-009 (affichage à 375 px, tableaux, figures, méthode des défis)
    ("tableau hors de son cadre défilant", "chapitres/01-bases.html", '<div class="lx-tableau"><table>', '<table>', r"hors de <div class=\"lx-tableau\">", "verifier_site.py", ("--sans-navigateur",)),
    ("page plus large que 375 px", "chapitres/01-bases.html", 'aria-label="essai texte" viewBox="0 0 300 40" width="100%"', 'aria-label="essai texte" viewBox="0 0 300 40" width="600"', r"à 375 px, la page fait \d+ px .*<svg>", "verifier_site.py", ()),
    ("contenu coupé à 375 px", "chapitres/01-bases.html", "<p>Changez le plafond et observez le refus.</p>", '<p style="overflow:hidden"><span style="white-space:nowrap">Changez le plafond et observez le refus, puis recommencez avec un dépôt plus grand.</span></p>', r"AVERTISSEMENT.*à 375 px, contenu coupé", "verifier_site.py", ()),
    ("figure : texte hors du cadre", "chapitres/01-bases.html", '<text x="10" y="25" fill="var(--_text)"', '<text x="250" y="25" fill="var(--_text)"', r"AVERTISSEMENT.*sort du cadre de la figure", "verifier_site.py", ()),
    ("figure : étiquettes superposées", "chapitres/01-bases.html", "deposer(&amp;c, 40)</text></svg>", 'deposer(&amp;c, 40)</text><text x="16" y="27" font-size="16">solde</text></svg>', r"AVERTISSEMENT.*se recouvrent", "verifier_site.py", ()),
    ("figure : trait sur une étiquette", "chapitres/01-bases.html", "deposer(&amp;c, 40)</text></svg>", 'deposer(&amp;c, 40)</text><line x1="0" y1="20" x2="300" y2="20" stroke="currentColor"/></svg>', r"AVERTISSEMENT.*un trait traverse", "verifier_site.py", ()),
    ("défi : correction contraire aux exigences", "chapitres/03-fonction.html", "return c-&gt;plafond - solde(c);", "return c-&gt;plafond - c-&gt;solde;", r"ne respecte pas les exigences", "verifier_site.py", ()),
    ("défi : contre-exemple accepté", "js/activites.js", "'    return c->plafond - c->solde;\\n}\\n'", "'    return c->plafond - solde(c);\\n}\\n'", r"accepté alors que sa méthode est interdite", "verifier_site.py", ()),
    ("défi : aucun contre-exemple ne teste la méthode", "js/activites.js", "return c->plafond - c->solde;", "return c->solde;", r"aucun contre-exemple ne teste la méthode", "verifier_site.py", ()),
    # V2.1 : défauts d'EXP-010 à EXP-013, dans l'interface réelle (reproduits aussi sur les archives : tester_regressions.py)
    ("laboratoire : dessin figé", "js/notion.js", "'Solde : ' + v.champs.solde + ' / '", "'Solde / '", r"AVERTISSEMENT.*« Déposer » modifie la structure, mais le dessin reste le même", "verifier_site.py", ()),
    ("question : champ inutilisable", "chapitres/01-bases.html", "affiche-t-il en dernier ?</p>", 'affiche-t-il en dernier ? <input name="r" disabled></p>', r"question sans champ de réponse utilisable", "verifier_site.py", ()),
    ("défi : correction impossible à saisir", "js/activites.js", "titre: 'Montant', valeur: 10 }", "titre: 'Montant', valeur: 10, max: 40 }", r"parcours guidé.*bloqué au niveau 2 sur 3.*ne peut pas être saisie", "verifier_site.py", ()),
    ("défi : contre-exemple refusé avant exécution", "js/activites.js", "'    return c->plafond;\\n}\\n'", "'    retrun c->plafond;\\n}\\n'", r"refusé avant toute exécution", "verifier_site.py", ()),
    ("défi : solution fausse acceptée, cas limite manquant", "js/activites.js", "cas: [cas(100, 30, 70), cas(10, 0, 10)], fonction: 'restant', exigences: ['appelle:solde'],", "cas: [cas(10, 0, 10), cas(5, 0, 5)],", r"oublie le solde\) accepté", "verifier_site.py", ()),
    ("défi : code à écrire sans solution fausse", "js/activites.js", "exigences: ['appelle:solde'],\n        contreExemples:", "autres:", r"sans contreExemples : aucune solution fausse", "verifier_site.py", ()),
    ("défi : message de réussite non vérifié", "js/activites.js", "exigences: ['appelle:solde'],", "exigences: ['sans-boucle'],", r"AVERTISSEMENT.*message de réussite cite « solde »", "verifier_site.py", ()),
    ("défi : exigences sans contre-exemples", "js/activites.js", "contreExemples:", "autres:", r"sans contreExemples", "verifier_site.py", ()),
    ("défi : méthode annoncée mais non vérifiée", "js/activites.js", "exigences: ['appelle:solde'],", "", r"AVERTISSEMENT.*impose une méthode", "verifier_site.py", ()),
    ("sommaire statique absent", "chapitres/02-labo.html", 'class="lx-toc-statique"', 'class="autre"', r"il faut un <nav class=\"lx-toc-statique\">", "verifier_site.py", ("--sans-navigateur",)),
    ("sommaire statique : lien manquant", "chapitres/01-bases.html", '<li><a href="#code">Modifier le code</a></li>', "", r"sommaire statique différent des sections", "verifier_site.py", ("--sans-navigateur",)),
    ("sommaire statique : lien en trop", "chapitres/02-labo.html", '<li><a href="#labo">Manipuler</a></li>', '<li><a href="#labo">Manipuler</a></li><li><a href="#labo">Encore</a></li>', r"sommaire statique différent des sections", "verifier_site.py", ("--sans-navigateur",)),
]

# Situations voulues qui ne doivent PAS être signalées (faux positifs) : (nom, fichier, avant, après, motif interdit)
VOULUS = [
    ("tableau large dans son cadre : défilement interne, pas de débordement", "chapitres/01-bases.html", "<th>Coût</th>", "<th>Coût</th><th>" + "colonne&nbsp;large&nbsp;" * 12 + "</th>", r"à 375 px|lx-tableau"),
    ("trait caché sous une forme pleine", "chapitres/01-bases.html", "deposer(&amp;c, 40)</text></svg>", 'deposer(&amp;c, 40)</text></svg>'.replace("</svg>", '<line x1="0" y1="20" x2="300" y2="20" stroke="currentColor"/><rect x="0" y="4" width="300" height="30" fill="white"/><text x="10" y="25" font-size="16">solde</text></svg>'), r"un trait traverse"),
]

# Textes et modèles du skill (V2) : règles d'outils et de refus, sommaire statique et tableau du modèle de chapitre
textes = {f.relative_to(SKILL).as_posix(): f.read_text(encoding="utf-8") for f in [SKILL / "SKILL.md", *sorted((SKILL / "references").glob("*.md"))]}
noter("SKILL.md : règle « Outils » et règle « Refus de permission »", "**Outils**" in textes["SKILL.md"] and "**Refus de permission**" in textes["SKILL.md"] and "aucune exception" in textes["SKILL.md"])
interdites = [f"{n} : {l.strip()}" for n, t in textes.items() for langue, bloc in re.findall(r"```(\w*)\n(.*?)```", t, re.S) if langue not in ("js", "html")
              for l in bloc.splitlines() if re.match(r"\s*(cd|cat|ls|wc|grep|sed|powershell|pwsh|msedge|bash)\b", l) or "&&" in l]
noter("SKILL.md et références : aucune commande autre que python -X utf8 en exemple", not interdites, " ; ".join(interdites))
noter("références : champ name=\"r\", rôle de apres et limite des contrôles documentés", 'name="r"' in textes["references/activites.md"] and "n'y détruis rien" in textes["references/activites.md"] and "ne prouve" in textes["references/activites.md"])
modele = (SKILL / "assets" / "modeles" / "chapitre.html").read_text(encoding="utf-8")
nav = re.search(r'<nav class="lx-toc-statique".*?</nav>', modele, re.S)
noter("modèle de chapitre : sommaire statique, un lien par section dans l'ordre", bool(nav) and re.findall(r'href="(#[^"]+)"', nav.group(0)) == ["#" + i for i in re.findall(r'<section[^>]*\bid="([^"]+)"[^>]*data-etape', modele)])
noter("modèle de chapitre : chaque tableau dans .lx-tableau", modele.count("<table") == modele.count('<div class="lx-tableau"><table') >= 1)
noter("références : data-libre déclaré exceptionnel, jamais pour masquer un défaut", "data-libre" in textes["references/pages.md"] and "exceptionnel" in textes["references/pages.md"] and "jamais" in textes["references/pages.md"].split("data-libre", 1)[1][:600])

with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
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
    c, out = lancer("verifier_site.py", base) if LOT == 1 else (0, "")
    if LOT == 1: noter("site d'essai : verifier_site.py sans erreur", c == 0 and "Navigateur utilisé" in out, out.strip().splitlines()[-1])
    if LOT == 1: noter("site d'essai : chaque activité montée dans le navigateur", "simulateurs 1, laboratoires 0, defis 1" in out and "simulateurs 0, laboratoires 1, defis 1" in out and "carte montée" in out)
    if LOT == 1: noter("site d'essai : parcours guidé complet depuis la carte", "niveaux réussis depuis la carte 3 sur 3" in out)
    c, out = lancer("verifier_site.py", base, "--sans-navigateur"); noter("sans navigateur : le contrôle est déclaré non vérifié", c == 0 and "NON VÉRIFIÉ" in out)
    r = subprocess.run([sys.executable, "-X", "utf8", str(skill / "scripts" / "preparer.py"), str(skill / "x")], capture_output=True, text=True, encoding="utf-8")
    noter("preparer.py refuse d'écrire dans le dossier du skill", r.returncode != 0 and not (skill / "x").exists())
    for i, (nom, f, a, b, motif, script, opts) in enumerate(DEFAUTS):
        if i % NB != LOT - 1: continue
        d = site_neuf(f"defaut{i}")
        t = (d / f).read_text(encoding="utf-8"); assert a in t, nom
        (d / f).write_text(t.replace(a, b, 1), encoding="utf-8")
        c, out = lancer(script, d, *opts)
        m = next((l for l in out.splitlines() if re.search(motif, l)), "")
        noter(f"défaut détecté : {nom}", bool(m) and (c != 0 or m.startswith("AVERTISSEMENT")), m.strip() or out[-200:])  # figures : avertissements seulement
    for i, (nom, f, a, b, motif) in enumerate(VOULUS if LOT == 1 else []):
        d = site_neuf(f"voulu{i}")
        t = (d / f).read_text(encoding="utf-8"); assert a in t, nom
        (d / f).write_text(t.replace(a, b, 1), encoding="utf-8")
        c, out = lancer("verifier_site.py", d)
        m = next((l for l in out.splitlines() if re.search(motif, l) and not l.startswith("NOTE")), "")
        noter(f"non signalé : {nom}", c == 0 and not m and "largeur réelle 375 px" in out, m.strip() or out.strip().splitlines()[-1])

if NB == 1: (ICI / "resultats.md").write_text("# Résultats du test des scripts du skill\n\nProduit par `python -X utf8 tests/skill/tester_skill.py`, sur une copie du skill hors du dépôt. "
                                  f"**{echecs} échec(s).**\n\n| Vérification | Résultat | Détail |\n|---|---|---|\n" + "\n".join(lignes) + "\n", encoding="utf-8")
print(f"\n{echecs} échec(s)" if echecs else "\nTout est conforme")
sys.exit(1 if echecs else 0)
