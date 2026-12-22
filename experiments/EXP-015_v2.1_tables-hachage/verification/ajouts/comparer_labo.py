"""AJOUT ÉVALUATEUR : rejoue avec GCC et code/hachage.c les opérations faites dans les laboratoires (captures/labo-dessins*.json,
relevé par « exp15.mjs labograine ») et compare, après chacune, la table réelle à la table dessinée, les chiffres et le résultat annoncé."""
import json, pathlib, re, subprocess, tempfile
ICI = pathlib.Path(__file__).resolve().parent; ORI = ICI.parent / "original" / "code"
OPT = ["-std=c11", "-Wall", "-Wextra", "-pedantic", "-Werror", "-fsanitize=undefined", "-fsanitize-trap=all"]
C = {"Insérer": "R=inserer(&t,{0},{1});", "Supprimer": "R=supprimer(&t,{0});", "Chercher": "R=chercher(&t,{0});", "Compter": "R=sondages(&t,{0});"}
def annonce(o, m):
    if o in ("Insérer", "Supprimer"): return 0 if "renvoie false" in m else 1
    if o == "Chercher": return -1 if "est absente" in m else int(re.search(r"valeur (-?\d+)", m)[1])
    return int(re.search(r"soit (\d+) case", m)[1])
total = 0
for f in sorted((ICI.parents[1] / "captures").glob("labo-dessins*.json")):
    for pg, ops in json.loads(f.read_text(encoding="utf-8")).items():
        dep = "inserer(&t,10,100);inserer(&t,17,170);inserer(&t,4,40);" if pg.startswith("05") else ""
        corps = "\n".join((dep if o[0] == "depart" else C[o[0]].format(*o[1])) + " voir(&t,R);" for o in ops)
        src = '#include <stdio.h>\n#include "hachage.h"\nstatic void voir(Table *t,int r){int v=0,s=0;for(int i=0;i<7;i++){if(t->etats[i]==VIDE){v++;printf(". ");}else if(t->etats[i]==SUPPRIME){s++;printf("x ");}else printf("%d:%d ",t->cles[i],t->valeurs[i]);}printf("nb%d | NB (CLÉS PRÉSENTES) %d CASES VIDE %d PIERRES TOMBALES %d | %d\\n",t->nb,t->nb,v,s,r);}\nint main(void){Table t;int R=0;initialiser(&t);\n' + corps + "\nreturn 0;}\n"
        with tempfile.TemporaryDirectory() as t:
            (pathlib.Path(t) / "l.c").write_text(src, encoding="utf-8"); exe = pathlib.Path(t) / "l.exe"
            subprocess.run(["gcc", *OPT, "-I", str(ORI), str(pathlib.Path(t) / "l.c"), str(ORI / "hachage.c"), "-o", str(exe)], check=True)
            reel = subprocess.run([str(exe)], capture_output=True, encoding="utf-8", timeout=10, check=True).stdout.splitlines()
        vus = [f"{o[2]} | {o[3]} | {annonce(o[0], o[4]) if len(o) > 4 else 0}" for o in ops]
        ecarts = [(o[:2], a, b) for o, a, b in zip(ops, vus, reel) if a != b]; total += len(ecarts) + (len(vus) != len(reel))
        change = sum(a.split(" | ")[0] != b.split(" | ")[0] for a, b in zip(reel, reel[1:])); refus = sum(o[0] in ("Insérer", "Supprimer") and annonce(o[0], o[4]) == 0 for o in ops[1:])
        print(f"{pg} : {len(ops) - 1} opérations, dont {change} qui modifient la table et {refus} refus ; écarts entre l'écran et le programme C : {len(ecarts)}")
        for e in ecarts[:5]: print("  ", e)
print("Conforme" if not total else "ÉCARTS")
