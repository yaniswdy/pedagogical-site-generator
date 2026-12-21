"""Prépare le dossier d'un site : copie le socle graphique et crée les dossiers attendus.

Usage : python -X utf8 <skill>/scripts/preparer.py <dossier du site>
Bibliothèque standard uniquement. Ne touche à rien d'autre que <dossier du site>.
"""
import pathlib, re, shutil, sys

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
    # contrôle immédiat : chaque fichier du socle est présent, à la même taille ; sinon la génération doit s'arrêter
    source = SKILL / "assets" / "socle"
    manque = [str(f.relative_to(source)) for f in source.rglob("*") if f.is_file() and f.name != "README.md"
              and not ((site / "socle" / f.relative_to(source)).is_file() and (site / "socle" / f.relative_to(source)).stat().st_size == f.stat().st_size)]
    manque += [f for f in ("index.html", "site.js") if not (site / f).is_file()]
    # fichiers indispensables : ceux que chargent les modèles de pages (détecte aussi un socle source incomplet)
    requis = {m for f in (SKILL / "assets" / "modeles").glob("*.html") for m in re.findall(r"socle/([\w/.-]+\.(?:css|js))", f.read_text(encoding="utf-8"))}
    manque += sorted(m for m in requis if not (site / "socle" / m).is_file())
    if manque:
        sys.exit("SOCLE ABSENT OU INCOMPLET : " + ", ".join(manque[:10]) + " — arrêter la génération.")
    print(f"Socle copié dans {site / 'socle'}. Modèles de pages : {SKILL / 'assets' / 'modeles'}")
    print("SOCLE OK")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
