"""AJOUT ÉVALUATEUR : vérification du code d'EXP-015 (protocole § 5 bis), indépendante des scripts du skill.
Compile chaque programme de verification/original/code avec hachage.c (options des essais v0), exécute, compare au .attendu,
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
        c = subprocess.run(["gcc", *OPT, "-I", str(ORI), "-I", str(ORI.parent), str(src), str(ORI / "hachage.c"), "-o", str(exe)], capture_output=True, text=True)
        return exe, c
    for f in sorted(ORI.glob("*.c")):
        if f.name == "hachage.c": continue
        exe, c = construire(f, f.stem)
        if c.returncode: print(f"ÉCHEC {f.name} : compilation\n{c.stderr}"); continue
        r = subprocess.run([str(exe)], capture_output=True, text=True, timeout=10)
        att = f.with_suffix(".attendu").read_text(encoding="utf-8")
        ok = r.returncode == 0 and norm(r.stdout) == norm(att)
        print(f"{'OK   ' if ok else 'ÉCART'} {f.name} : compile sans avertissement, code {r.returncode}, sortie {'conforme à' if ok else 'différente de'} {f.stem}.attendu" + ("" if ok else f"\n  obtenu {r.stdout!r}\n  attendu {att!r}"))
    print("-- ajouts")
    for cas in sorted(ICI.glob("cas_*.c")) + sorted(ICI.glob("temoin_*.c")):
        exe, c = construire(cas, cas.stem); r = subprocess.run([str(exe)], capture_output=True, text=True) if not c.returncode else None
        print(cas.name, ":", "compile" if not c.returncode else c.stderr, "; code", r.returncode if r else "-")
        if r: print("  " + r.stdout.replace("\n", "\n  ").rstrip())
