"""AJOUT ÉVALUATEUR : vérification du code d'EXP-011 (protocole § 5 bis), indépendante des scripts du skill.
Compile chaque programme de verification/original/code avec pile.c et compteur.c (options des essais v0), exécute, compare au .attendu,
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
        c = subprocess.run(["gcc", *OPT, "-I", str(ORI), str(src), str(ORI / "pile.c"), str(ORI / "compteur.c"), "-o", str(exe)], capture_output=True, text=True)
        return exe, c
    for f in sorted(ORI.glob("*.c")):
        if f.name in ("pile.c", "compteur.c"): continue
        exe, c = construire(f, f.stem)
        if c.returncode: print(f"ÉCHEC {f.name} : compilation\n{c.stderr}"); continue
        r = subprocess.run([str(exe)], capture_output=True, text=True, timeout=10)
        att = f.with_suffix(".attendu").read_text(encoding="utf-8")
        ok = r.returncode == 0 and norm(r.stdout) == norm(att)
        print(f"{'OK   ' if ok else 'ÉCART'} {f.name} : compile sans avertissement, code {r.returncode}, sortie {'conforme à' if ok else 'différente de'} {f.stem}.attendu" + ("" if ok else f"\n  obtenu {r.stdout!r}\n  attendu {att!r}"))
    print("-- ajouts")
    for cas in sorted(ICI.glob("cas_*.c")):
        exe, c = construire(cas, cas.stem); r = subprocess.run([str(exe)], capture_output=True, text=True) if not c.returncode else None
        print(cas.name, ":", "compile" if not c.returncode else c.stderr, "; code", r.returncode if r else "-")
        if r: print("  " + r.stdout.replace("\n", "\n  ").rstrip())
    print("-- affirmations du texte : lignes que GCC doit refuser")
    for cas in sorted(ICI.glob("refus_*.c")):
        c = subprocess.run(["gcc", *OPT, "-I", str(ORI), "-c", str(cas), "-o", str(pathlib.Path(t) / "x.o")], capture_output=True, text=True)
        msg = [l for l in c.stderr.splitlines() if "error" in l]
        print(cas.name, ":", "REFUSÉ" if c.returncode else "ACCEPTÉ", "|", (msg[0].split("error:")[-1].strip() if msg else ""))
