# AJOUT ÉVALUATEUR — EXP-002 : blocs Python exécutés tels quels (exec) dans un espace commun,
# dans l'ordre du site (la classe Maillon de 02-structure_bloc05.py est définie en premier).
import contextlib, io, os

ORIG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "original")
BLOCS = ["02-structure_bloc05.py", "02-structure_bloc07.py", "03-parcours_bloc03.py", "03-parcours_bloc09.py",
         "04-insertion_bloc04.py", "04-insertion_bloc06.py", "08-exercices_bloc11.py"]
ns = {"__name__": "__bloc__"}
for b in BLOCS:
    with open(os.path.join(ORIG, b), encoding="utf-8") as f:
        exec(compile(f.read(), b, "exec"), ns)
ok = ko = 0


def verifier(nom, obtenu, attendu):
    global ok, ko
    bon = obtenu == attendu
    ok, ko = ok + bon, ko + (not bon)
    print(f"{'OK ' if bon else 'ÉCART'} {nom} : obtenu {obtenu!r}" + ("" if bon else f", attendu {attendu!r}"))


def aff(l):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        ns["afficher"](l)
    return buf.getvalue().strip()


M, tete, queue = ns["Maillon"], ns["inserer_tete"], ns["ajouter_queue"]
l = None
for v in (12, 7, 3):
    l = tete(l, v)
verifier("inserer_tete + afficher", aff(l), "[3 -> 7 -> 12]")
verifier("afficher liste vide", aff(None), "[]")
verifier("longueur / longueur_rec", (ns["longueur"](l), ns["longueur_rec"](l), ns["longueur"](None), ns["longueur_rec"](None)), (3, 3, 0, 0))
verifier("rechercher_rec 7 / 8 / vide", (ns["rechercher_rec"](l, 7).valeur, ns["rechercher_rec"](l, 8), ns["rechercher_rec"](None, 1)), (7, None, None))
verifier("est_vide", (ns["est_vide"](None), ns["est_vide"](l)), (True, False))
l2 = queue(None, 1)
l2 = queue(l2, 2)
verifier("ajouter_queue depuis vide", aff(l2), "[1 -> 2]")
verifier("inverser", aff(ns["inverser"](l)), "[12 -> 7 -> 3]")
verifier("inverser vide / un élément", (ns["inverser"](None), aff(ns["inverser"](M(5)))), (None, "[5]"))
L = ns["Liste"]()
L.ajouter_tete(5)
L.ajouter_tete(4)
verifier("classe Liste.ajouter_tete", aff(L.tete), "[4 -> 5]")
print(f"\nBilan : {ok} conformes, {ko} écarts")
