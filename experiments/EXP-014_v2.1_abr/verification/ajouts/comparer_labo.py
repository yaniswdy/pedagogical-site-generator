"""AJOUT ÉVALUATEUR : rejoue avec GCC et code/abr.c les opérations faites dans les laboratoires (captures/labo-dessins.json,
relevé par « exp14.mjs labograine ») et compare, après chacune, l'arbre réel à l'arbre dessiné, plus taille, hauteur et racine."""
import json, pathlib, re, subprocess, tempfile
ICI = pathlib.Path(__file__).resolve().parent; ORI = ICI.parent / "original" / "code"
OPT = ["-std=c11", "-Wall", "-Wextra", "-pedantic", "-Werror", "-fsanitize=undefined", "-fsanitize-trap=all"]
C = {"Insérer": "inserer(&r, %d);", "Supprimer": "supprimer(&r, %d);", "Rechercher": "(void)rechercher(r, %d);"}
total = 0
for pg, ops in json.loads((ICI.parents[1] / "captures" / "labo-dessins.json").read_text(encoding="utf-8")).items():
    dep = "".join(f"inserer(&r, {k});" for k in (8, 3, 10, 1, 6, 14, 4, 7, 13)) if pg.startswith("05") else ""
    corps = "\n".join((dep if o == "depart" else C[o] % v) + " voir(r);" for o, v, *_ in ops)
    src = '#include <stdio.h>\n#include "abr.h"\nstatic void d(Noeud *a) { if (!a) { printf("."); return; } printf("%d(", a->cle); d(a->gauche); printf(","); d(a->droit); printf(")"); }\nstatic void voir(Noeud *r) { d(r); printf(" | TAILLE %d HAUTEUR %d RACINE ", taille(r), hauteur(r)); if (r) printf("%d\\n", r->cle); else printf("NULL\\n"); }\nint main(void)\n{\nNoeud *r = NULL;\n' + corps + "\nliberer_arbre(&r);\nreturn 0;\n}\n"
    with tempfile.TemporaryDirectory() as t:
        (pathlib.Path(t) / "l.c").write_text(src, encoding="utf-8"); exe = pathlib.Path(t) / "l.exe"
        subprocess.run(["gcc", *OPT, "-I", str(ORI), str(pathlib.Path(t) / "l.c"), str(ORI / "abr.c"), "-o", str(exe)], check=True)
        reel = subprocess.run([str(exe)], capture_output=True, text=True, timeout=10, check=True).stdout.splitlines()
    vus = [f"{d} | {ch}" for _, _, d, ch in ops]; ecarts = [(o[:2], a, b) for o, a, b in zip(ops, vus, reel) if a != b]
    change = sum(a.split(" | ")[0] != b.split(" | ")[0] for a, b in zip(reel, reel[1:])); total += len(ecarts) + (len(vus) != len(reel))
    print(f"{pg} : {len(ops) - 1} opérations, dont {change} qui modifient l'arbre ; écarts entre le dessin et le programme C : {len(ecarts)}")
    for e in ecarts[:5]: print("  ", e)
print("Conforme" if not total else "ÉCARTS")
