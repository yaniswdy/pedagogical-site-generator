
def aplatir(L):
    res = []
    for x in L:
        if isinstance(x, list):
            res.extend(aplatir(x))     # acte de foi : aplatir(x) est la liste des nombres de x
        else:
            res.append(x)
    return res

def profondeur(L):
    p = 0                              # profondeur maximale des sous-listes
    for x in L:
        if isinstance(x, list):
            p = max(p, profondeur(x))
    return 1 + p

L = [1, [2, [3, [4]], 5], [], 6]
assert aplatir(L) == [1, 2, 3, 4, 5, 6]
assert profondeur(L) == 4
assert profondeur([]) == 1
