"""Prépare le dossier d'un site : copie le socle graphique et crée les dossiers attendus.

Usage : python -X utf8 <skill>/scripts/preparer.py <dossier du site>
Bibliothèque standard uniquement. Ne touche à rien d'autre que <dossier du site>.
"""
import pathlib, shutil, sys

SKILL = pathlib.Path(__file__).resolve().parent.parent


def main(site):
    site = pathlib.Path(site).resolve()
    if site == SKILL or SKILL in site.parents:
        sys.exit("Refusé : le site ne doit pas être créé dans le dossier du skill.")
    for d in ("chapitres", "js", "code"):
        (site / d).mkdir(parents=True, exist_ok=True)
    # le socle est copié tel quel (README exclu : il documente le skill, pas le site)
    shutil.copytree(SKILL / "assets" / "socle", site / "socle", dirs_exist_ok=True, ignore=shutil.ignore_patterns("README.md"))
    for f in ("index.html", "site.js"):
        if not (site / f).exists():
            shutil.copy(SKILL / "assets" / "modeles" / f, site / f)
    print(f"Socle copié dans {site / 'socle'}. Modèles de pages : {SKILL / 'assets' / 'modeles'}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
