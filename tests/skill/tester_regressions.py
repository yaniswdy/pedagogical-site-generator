"""Régressions V2.1 : les défauts constatés d'EXP-009 à EXP-013, reproduits sur des copies temporaires des archives.

Usage : python -X utf8 tests/skill/tester_regressions.py [009 010 011 012 013]   (sans numéro : toutes, environ 7 min)
Chaque archive est vérifiée deux fois avec le verifier_site.py du skill :
  « avant » : telle quelle, avec son ancien socle : le défaut doit être DÉTECTÉ ;
  « après » : avec le socle actuel, et un contre-exemple ajouté : le défaut du socle doit avoir DISPARU, celui du défi rester signalé.
Les archives ne sont jamais modifiées (leur empreinte est comparée à la fin). Demande un navigateur Chromium.
"""
import hashlib, pathlib, re, shutil, subprocess, sys, tempfile

RACINE = pathlib.Path(__file__).resolve().parents[2]
SKILL = RACINE / ".claude" / "skills" / "generating-pedagogical-sites"
LABO, CHAMP, COMPLET = r"modifie la structure, mais rien ne change", r"question sans champ de réponse", r"^NOTE +parcours guidé : niveaux réussis depuis la carte 6 sur 6"

# est_abr qui transmet min au lieu de la clé du nœud à droite (EXP-010) ; toutes les cases parcourues sans hacher (EXP-013)
ABR_FAUX = r"""contreExemples: [{ raison: 'borne droite non resserrée', code: '#include <stdio.h>\n#include <stdbool.h>\n#include "abr.h"\n\nbool est_abr(Noeud *a, int min, int max)\n{\n    if (a == NULL) {\n        return true;\n    }\n    if (a->cle <= min || a->cle >= max) {\n        return false;\n    }\n    return est_abr(a->gauche, min, a->cle) && est_abr(a->droit, min, max);\n}\n' }], """
SANS_HACHER = r"""contreExemples: [{ raison: 'parcourt tout sans hacher', code: ENTETE + '\nbool est_present(Table *t, int cle)\n{\n    for (int i = 0; i < CAPACITE; i++) {\n        if (lire_case(t, i) == cle) {\n            return true;\n        }\n    }\n    return false;\n}\n' }, """

# archive : (motifs attendus avant, motifs attendus après, motifs interdits après, (ancre, ajout) dans js/activites.js)
CAS = {
    "009": ([r"05-terminale.*impose une méthode", r"titre du chapitre recouvre"], [COMPLET, r"05-terminale.*impose une méthode", r"05-terminale.*sans contreExemples"], [r"titre du chapitre recouvre", r"la page fait \d+ px"], None),
    "010": ([r"02-recherche.*dessin de départ n’est pas", r"03-insertion.*" + LABO, r"05-suppression.*" + LABO], [COMPLET, r"06-final.*borne droite non resserrée\) accepté"], [LABO, "dessin de départ", "ne dit rien"], ("{ nom: 'arbre vide', suite: avecCreer(", ABR_FAUX)),
    "011": ([r"02-entete.*" + CHAMP, r"05-opaque.*" + CHAMP, r"parcours guidé.*bloqué au niveau 2 sur 6", r"« Valider » ne dit rien \(aucun appel\)"], [COMPLET], [CHAMP, "ne dit rien", "vue de la notion affichée sans programme"], None),
    "012": ([r"05-chainee.*" + LABO, COMPLET], [COMPLET], [LABO, "dessin de départ", "vue de la notion affichée sans programme"], None),
    "013": ([f"{p}.*#{i} : {CHAMP}" for p, i in (("01-", "exo-case"), ("01-", "defi"), ("03-", "exo-tete"), ("03-", "defi"), ("04-", "exo-13"), ("05-", "exo-naif"), ("06-", "exo-redim"))]
            + [r"parcours guidé.*bloqué au niveau 1 sur 6", r"02-fonctions.*titre du chapitre recouvre", r"01-principe.*#code : la vue ne change à aucune étape"],
            [COMPLET, r"05-suppression.*sans hacher\) accepté", r"05-suppression.*message de réussite cite « hacher »"], [CHAMP, "titre du chapitre recouvre", "la vue ne change", "vue de la notion affichée sans programme"], ("contreExemples: [{ raison: 'utilise chercher", SANS_HACHER)),
}


def empreinte(d):
    return hashlib.sha256(b"".join(str(f.relative_to(d)).encode() + f.read_bytes() for f in sorted(d.rglob("*")) if f.is_file())).hexdigest()


def verifier(site):
    try:
        return subprocess.run([sys.executable, "-X", "utf8", str(SKILL / "scripts" / "verifier_site.py"), str(site)], capture_output=True, text=True, encoding="utf-8", timeout=400).stdout
    except subprocess.TimeoutExpired:
        return ""


echecs = 0
def noter(nom, ok, detail=""):
    global echecs
    echecs += not ok
    print("ok   " if ok else "ÉCHEC", nom, "" if ok else detail, flush=True)


for num in sys.argv[1:] or CAS:
    avant, apres, interdits, ajout = CAS[num]
    archive = next((RACINE / "experiments").glob(f"EXP-{num}_*")) / "site"
    e0 = empreinte(archive)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        site = pathlib.Path(tmp) / "site"
        shutil.copytree(archive, site)
        out = verifier(site)
        for m in avant: noter(f"EXP-{num} avant : détecté  /{m}/", bool(re.search(m, out, re.M)), out[-1500:])
        shutil.copytree(SKILL / "assets" / "socle", site / "socle", dirs_exist_ok=True)
        if ajout:
            j = site / "js" / "activites.js"
            t = j.read_text(encoding="utf-8")
            ancre, texte = ajout
            assert t.count(ancre) == 1, ancre
            if num == "010": t = t.replace("cas: [\n          " + ancre, texte + "cas: [\n          " + ancre)
            else: t = t.replace(ancre, texte + ancre[len("contreExemples: ["):])
            assert texte in t
            j.write_text(t, encoding="utf-8")
        out = verifier(site)
        for m in apres: noter(f"EXP-{num} après : présent  /{m}/", bool(re.search(m, out, re.M)), out[-1500:])
        for m in interdits: noter(f"EXP-{num} après : disparu  /{m}/", bool(out) and not re.search(m, out, re.M), out[-1500:])
        noter(f"EXP-{num} après : aucune page sans réponse du navigateur", bool(out) and not re.search("non terminé|NON VÉRIFIÉ|sonde", out), out[-1500:])
    noter(f"EXP-{num} : archive inchangée", empreinte(archive) == e0)

print(f"\n{echecs} échec(s)" if echecs else "\nTout est conforme")
sys.exit(1 if echecs else 0)
