
def compter(x, L, i=0):
    """Nombre d'occurrences de x dans L[i:]."""
    if i == len(L):                    # portion vide : aucune occurrence
        return 0
    reste = compter(x, L, i + 1)       # acte de foi : occurrences dans L[i+1:]
    if L[i] == x:
        return 1 + reste
    return reste

assert compter(3, [3, 1, 3, 3, 2]) == 3
assert compter(7, []) == 0
