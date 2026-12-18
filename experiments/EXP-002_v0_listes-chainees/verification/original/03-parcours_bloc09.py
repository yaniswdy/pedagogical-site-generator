
def longueur_rec(l):
    if l is None:
        return 0
    return 1 + longueur_rec(l.suivant)

def rechercher_rec(l, v):
    if l is None:
        return None
    if l.valeur == v:
        return l
    return rechercher_rec(l.suivant, v)
        