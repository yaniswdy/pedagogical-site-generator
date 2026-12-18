
def somme_tranches(L):
    if not L:
        return 0
    return L[0] + somme_tranches(L[1:])   # L[1:] copie len(L) - 1 éléments !

def somme_indices(L, i=0):
    if i == len(L):
        return 0
    return L[i] + somme_indices(L, i + 1) # aucune copie
