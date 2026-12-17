# AJOUT ÉVALUATEUR — harnais de test des blocs Python de EXP-001 (protocole §5 bis).
# Les fichiers de ../original/ sont exécutés tels quels (exec), jamais modifiés.
# Ajout commun : la classe Pile de 03-implementations_bloc04.py est fournie aux fragments qui l'utilisent
# avant chaque bloc (02-type-abstrait_bloc01.py n'est qu'un contrat sans corps de méthodes).
import contextlib, io, os, sys

ORIG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "original")
ok = ko = 0
P = "03-implementations_bloc04.py"


def charger(*noms):
    ns = {"__name__": "__bloc__"}
    for n in ((P,) if P not in noms else ()) + noms:  # la Pile de référence est toujours chargée en premier
        with open(os.path.join(ORIG, n), encoding="utf-8") as f:
            exec(compile(f.read(), n, "exec"), ns)
    return ns


def sortie(*noms):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        charger(*noms)
    return buf.getvalue().splitlines()


def verifier(nom, obtenu, attendu):
    global ok, ko
    bon = obtenu == attendu
    ok, ko = ok + bon, ko + (not bon)
    print(f"{'OK ' if bon else 'ÉCART'} {nom} : obtenu {obtenu!r}" + ("" if bon else f", annoncé {attendu!r}"))


def leve(f, exc_nom):
    try:
        f()
    except Exception as e:
        return type(e).__name__
    return "aucune exception"



# --- Sorties annoncées dans le site (C2) ---
verifier("02 bloc02 (usage Pile)", sortie(P, "02-type-abstrait_bloc02.py"), ["1", "7", "5", "7", "3"])
ns = charger(P)
p = ns["Pile"]()
for c in "abc":
    p.empiler(c)
verifier("03 bloc05 (session >>> : repr)", repr(p), "Pile(fond → a b c ← sommet)")
verifier("03 bloc05 (session >>> : dépilements)", (p.depiler(), p.depiler(), p.sommet()), ("c", "b", "a"))
verifier("04 bloc02 evaluer_postfixe('3 4 + 2 *')", charger("04-applications_bloc02.py")["evaluer_postfixe"]("3 4 + 2 *"), 14.0)
verifier("04 bloc03 fact(3)", sortie("04-applications_bloc03.py"), ["6"])
verifier("04 bloc05+06 dfs_iter", sortie(P, "04-applications_bloc05.py", "04-applications_bloc06.py"), ["['A', 'B', 'D', 'E', 'F', 'C']"])
verifier("04 bloc07 Editeur", sortie(P, "04-applications_bloc07.py"), ["Bon", "Bonjour"])
verifier("05 bloc01 (exercice 1, tableau du corrigé)", sortie(P, "05-exercices_bloc01.py"), ["5", "4", "7", "3", "Pile(fond → 1 2 14 ← sommet)"])
verifier("05 bloc02 inverser/palindrome", sortie(P, "05-exercices_bloc02.py"), ["elip", "True"])
verifier("05 bloc07 File", sortie(P, "05-exercices_bloc07.py"), ["1", "2", "3", "4"])
ns = charger(P, "05-exercices_bloc06.py")
m = ns["PileMin"]()
mins = []
for x in (5, 3, 7, 3, 1):
    m.empiler(x)
for _ in range(4):
    m.depiler()
    mins.append(m.minimum())
verifier("05 bloc06 PileMin (trace du corrigé)", mins, [3, 3, 3, 5])
ns = charger("05-exercices_bloc10.py")
verifier("05 bloc10 aplatir_rec", ns["aplatir_rec"]([1, [2, [3, 4], 5], [[6]], 7]), [1, 2, 3, 4, 5, 6, 7])
ns = charger(P, "05-exercices_bloc10.py")
verifier("05 bloc10 aplatir", ns["aplatir"]([1, [2, [3, 4], 5], [[6]], 7]), [1, 2, 3, 4, 5, 6, 7])
ns = charger(P, "05-exercices_bloc11.py")
verifier("05 bloc11 infixe 1", ns["infixe_vers_postfixe"]("3 + 4 * (2 - 1)"), "3 4 2 1 - * +")
verifier("05 bloc11 infixe 2", ns["infixe_vers_postfixe"]("8 - 3 - 2"), "8 3 - 2 -")
verifier("05 bloc12 realisable", sortie(P, "05-exercices_bloc12.py"), ["True", "False"])

# --- Cas limites et propriétés (C3), sans sortie annoncée ---
print("\n-- cas limites --")
ns = charger(P)
Pile = ns["Pile"]
verifier("Pile vide : depiler", leve(lambda: Pile().depiler(), ""), "PileVideError")
verifier("Pile vide : sommet", leve(lambda: Pile().sommet(), ""), "PileVideError")
ns = charger("03-implementations_bloc06.py")
pc = ns["PileChainee"]()
verifier("PileChainee vide : depiler", leve(pc.depiler, "") != "aucune exception", True)
for x in (1, 2, 3):
    pc.empiler(x)
verifier("PileChainee LIFO", [pc.depiler() for _ in range(3)] + [len(pc)], [3, 2, 1, 0])
bp = charger("04-applications_bloc01.py")["bien_parenthese"]
verifier("bien_parenthese cas", [bp(s) for s in ("", "([]{})", "(]", "((", ")", "a(b)c")], [True, True, False, False, False, True])
ev = charger("04-applications_bloc02.py")["evaluer_postfixe"]
verifier("evaluer_postfixe '5 1 2 + 4 * + 3 -'", ev("5 1 2 + 4 * + 3 -"), 14.0)
verifier("evaluer_postfixe opérande manquant", leve(lambda: ev("3 +"), "") != "aucune exception", True)
ns = charger(P, "05-exercices_bloc04.py", "05-exercices_bloc05.py")
for nom in ("hauteur", "hauteur_rec"):
    q = Pile()
    verifier(f"{nom} pile vide", ns[nom](q), 0)
    for x in (4, 1, 9):
        q.empiler(x)
    verifier(f"{nom} 3 éléments, pile restituée", (ns[nom](q), repr(q)), (3, "Pile(fond → 4 1 9 ← sommet)"))
ns = charger(P, "05-exercices_bloc08.py")
for t in ([], [1], [3, 1, 2, 3, 0], [5, 4, 3, 2, 1]):
    q = Pile()
    for x in t:
        q.empiler(x)
    r = ns["trier"](q)
    verifier(f"trier {t} (fond→sommet croissant)", repr(r), "Pile(fond → " + " ".join(map(str, sorted(t))) + " ← sommet)")
ns = charger(P, "05-exercices_bloc09.py")
for t in ([], [7], [2, 1, 5, 3, 4], [5, 4, 3], [1, 1, 2]):
    verifier(f"suivants_plus_grands {t} = version naïve", ns["suivants_plus_grands"](t), ns["suivants_plus_grands_naif"](t))
ns = charger(P, "05-exercices_bloc12.py")
import itertools
def realisable_ref(s):  # AJOUT ÉVALUATEUR : référence par simulation exhaustive de la pile
    pile, i = [], 1
    for x in s:
        while i <= x:
            pile.append(i); i += 1
        if pile[-1] != x:
            return False
        pile.pop()
    return True
ecarts = [s for n in range(1, 6) for s in itertools.permutations(range(1, n + 1)) if ns["realisable"](list(s)) != realisable_ref(s)]
verifier("realisable sur toutes les permutations n ≤ 5", ecarts, [])

print(f"\nBilan : {ok} conformes, {ko} écarts")
