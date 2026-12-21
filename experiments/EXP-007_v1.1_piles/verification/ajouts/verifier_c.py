"""AJOUT ÉVALUATEUR : vérification du code d'EXP-007 (protocole § 5 bis), indépendante des scripts du skill.
Compile chaque programme de verification/original/code avec pile.c (options des essais v0), exécute, compare au .attendu,
puis les tests de cas limites de verification/ajouts. Usage : python -X utf8 verification/ajouts/verifier_c.py"""
import pathlib, re, subprocess, tempfile
ICI = pathlib.Path(__file__).resolve().parent
ORI = ICI.parent / "original" / "code"
OPT = ["-std=c11", "-Wall", "-Wextra", "-pedantic", "-Werror", "-fsanitize=undefined", "-fsanitize-trap=all"]
def norm(t): return "\n".join(l.rstrip() for l in t.replace("\r\n", "\n").strip("\n").split("\n"))
print("gcc", subprocess.run(["gcc", "-dumpfullversion"], capture_output=True, text=True).stdout.strip(), "; options :", " ".join(OPT))
with tempfile.TemporaryDirectory() as t:
    def construire(src, nom):
        exe = pathlib.Path(t) / (nom + ".exe")
        c = subprocess.run(["gcc", *OPT, "-I", str(ORI), str(src), str(ORI / "pile.c"), "-o", str(exe)], capture_output=True, text=True)
        return exe, c
    for f in sorted(ORI.glob("*.c")):
        if f.name == "pile.c": continue
        exe, c = construire(f, f.stem)
        if c.returncode: print(f"ÉCHEC {f.name} : compilation\n{c.stderr}"); continue
        r = subprocess.run([str(exe)], capture_output=True, text=True, timeout=10)
        att = f.with_suffix(".attendu").read_text(encoding="utf-8")
        ok = r.returncode == 0 and norm(r.stdout) == norm(att)
        print(f"{'OK   ' if ok else 'ÉCART'} {f.name} : compile sans avertissement, code {r.returncode}, sortie {'conforme à' if ok else 'différente de'} {f.stem}.attendu" + ("" if ok else f"\n  obtenu {r.stdout!r}\n  attendu {att!r}"))
    print("-- ajouts")
    exe, c = construire(ICI / "cas_limites_test.c", "cas"); r = subprocess.run([str(exe)], capture_output=True, text=True)
    print("cas_limites_test.c :", "compile" if not c.returncode else c.stderr, "; code", r.returncode); print("  " + r.stdout.replace("\n", "\n  ").rstrip())
    exe, c = construire(ICI / "depiler_vide_test.c", "vide"); r = subprocess.run([str(exe)], capture_output=True, text=True)
    print("depiler_vide_test.c : code", r.returncode, "; stderr :", r.stderr.strip()[:160])
