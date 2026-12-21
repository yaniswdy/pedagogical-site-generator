"""Compile et exécute le code C d'un site avec GCC, puis compare chaque sortie à la sortie attendue.

Usage : python -X utf8 <skill>/scripts/verifier_c.py <dossier du site>

Conventions (references/verification.md) :
- <site>/code/*.c sans fonction main : bibliothèque (version C réelle des opérations de la notion), liée à chaque programme ;
- <site>/code/*.c avec main : programme, compilé avec la bibliothèque puis exécuté ;
  sa sortie doit être identique à <même nom>.attendu, et il doit se terminer par le code 0.
Bibliothèque standard uniquement. N'exécute que les programmes du dossier code du site.
Si GCC est absent ou refusé, le dit et s'arrête : le code n'est alors PAS vérifié.
"""
import pathlib, re, shutil, subprocess, sys, tempfile

OPTIONS = ["-std=c11", "-Wall", "-Wextra", "-Werror", "-pedantic"]
MAIN = re.compile(r"\bint\s+main\s*\(")


def normal(t):
    return "\n".join(l.rstrip() for l in t.replace("\r\n", "\n").strip("\n").split("\n"))


def main(site):
    code = pathlib.Path(site).resolve() / "code"
    sources = sorted(code.glob("*.c"))
    if not sources:
        sys.exit(f"Aucun fichier C dans {code}")
    gcc = shutil.which("gcc")
    if not gcc:
        sys.exit("NON VÉRIFIÉ : gcc est introuvable. Aucun programme C n'a été compilé ni exécuté.")
    biblio = [s for s in sources if not MAIN.search(s.read_text(encoding="utf-8"))]
    programmes = [s for s in sources if s not in biblio]
    echecs = 0
    with tempfile.TemporaryDirectory() as tmp:
        for p in programmes:
            exe, attendu = pathlib.Path(tmp) / (p.stem + ".exe"), p.with_suffix(".attendu")
            try:
                c = subprocess.run([gcc, *OPTIONS, "-I", str(code), str(p), *map(str, biblio), "-o", str(exe)], capture_output=True, text=True, timeout=60)
            except (OSError, subprocess.SubprocessError) as e:
                sys.exit(f"NON VÉRIFIÉ : l'appel à gcc a échoué ({e}). Ne pas contourner : signaler que le code n'a pas été vérifié.")
            if c.returncode:
                echecs += 1; print(f"ÉCHEC  {p.name} : compilation\n{c.stderr.strip()}\n"); continue
            try:
                r = subprocess.run([str(exe)], capture_output=True, text=True, timeout=10, cwd=tmp)
            except subprocess.TimeoutExpired:
                echecs += 1; print(f"ÉCHEC  {p.name} : plus de 10 s, boucle infinie ?"); continue
            except OSError as e:
                sys.exit(f"NON VÉRIFIÉ : exécution impossible ({e}). Les programmes sont compilés mais pas exécutés.")
            if r.returncode:
                echecs += 1; print(f"ÉCHEC  {p.name} : code de sortie {r.returncode}\n{r.stderr.strip()}"); continue
            if not attendu.exists():
                echecs += 1; print(f"ÉCHEC  {p.name} : {attendu.name} manque. Sortie obtenue :\n{r.stdout}"); continue
            if normal(r.stdout) != normal(attendu.read_text(encoding="utf-8")):
                echecs += 1; print(f"ÉCHEC  {p.name} : sortie différente de {attendu.name}\n--- obtenu\n{r.stdout}\n--- attendu\n{attendu.read_text(encoding='utf-8')}"); continue
            print(f"ok     {p.name}")
    print(f"\n{len(programmes)} programme(s), {len(biblio)} fichier(s) de bibliothèque ({', '.join(b.name for b in biblio) or 'aucun'}), "
          f"options : gcc {' '.join(OPTIONS)}. {echecs} échec(s).")
    print("Rappel : ces essais montrent que les programmes donnent la sortie attendue sur ces cas, pas que l'algorithme est correct en général.")
    return echecs


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    sys.exit(1 if main(sys.argv[1]) else 0)
