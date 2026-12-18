# AJOUT ÉVALUATEUR (protocole §5 bis) — EXP-004. Exécute les 21 blocs Python non modifiés dans un espace
# commun, puis compare leurs résultats à un oracle simple. Usage : python -X utf8 tests_python.py
import contextlib, glob, io, os, random
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "original")
ns, seuls = {}, 0
for f in sorted(glob.glob(os.path.join(O, "*.py")), key=lambda f: "introduction" not in f):
    src = open(f, encoding="utf-8").read()
    try:
        exec(src, {}); seuls += 1
    except NameError as e:
        print("fragment seul :", os.path.basename(f), e)
    exec(src, ns)
globals().update({k: v for k, v in ns.items() if callable(v)})
def arbre(cles):
    a = None
    for x in cles: a = inserer(a, x)
    return a
ok = 0
def v(c):
    global ok
    assert c; ok += 1
ex = arbre([8, 3, 10, 1, 6, 14, 4, 7, 13])
b = io.StringIO()
with contextlib.redirect_stdout(b): infixe(ex)
v(b.getvalue().split() == "1 3 4 6 7 8 10 13 14".split())
v(taille(ex) == 9 and hauteur(ex) == 3 and hauteur(None) == -1 and taille(None) == 0)
v(vers_liste(None) == [] and tri_abr([]) == [] and construire([]) is None)
v(rechercher(None, 1) is None and supprimer(None, 1) is None and successeur(None, 1) is None)
v(supprimer(arbre([5]), 5) is None and kieme(ex, 10) is None and ppac(ex, 4, 7) == 6 and ppac(ex, 1, 14) == 8)
v(vers_liste(rotation_gauche(rotation_droite(arbre([8, 3, 10])))) == [3, 8, 10])
faux = Noeud(5, Noeud(3, None, Noeud(7)))
v(est_abr_faux(faux) and not est_abr(faux) and not est_abr_infixe(faux))
random.seed(1)
for _ in range(300):
    L = random.sample(range(60), random.randint(1, 30)); S = sorted(L); a = arbre(L); x = random.randrange(60)
    it = None
    for y in L: it = inserer_iter(it, y)
    assert vers_liste(a) == vers_liste(it) == tri_abr(L) == S and est_abr(a) and est_abr_infixe(a)
    assert minimum(a).cle == S[0] and maximum(a).cle == S[-1]
    assert (rechercher(a, x) is not None) == (rechercher_iter(a, x) is not None) == (x in L)
    assert successeur(a, x) == next((y for y in S if y > x), None)
    assert compter_intervalle(a, 10, x) == sum(10 <= y <= x for y in S)
    assert all(kieme(a, k + 1) == S[k] for k in range(len(S)))
    c = construire(S); assert vers_liste(c) == S and hauteur(c) == len(S).bit_length() - 1
    def maj(n):
        if n: n.taille = taille(n); maj(n.gauche); maj(n.droit)
    maj(a); assert all(kieme_rapide(a, k + 1) == S[k] for k in range(len(S)))
    a = supprimer(a, x); assert vers_liste(a) == [y for y in S if y != x] and est_abr(a)
v(True)
print(f"blocs exécutables seuls : {seuls}/21 ; vérifications conformes : {ok}/8 (dont 300 arbres aléatoires)")
