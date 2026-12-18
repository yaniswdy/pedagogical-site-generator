
def somme_acc(L, i=0, acc=0):
    """Invariant : acc = L[0] + ... + L[i-1]."""
    if i == len(L):
        return acc
    return somme_acc(L, i + 1, acc + L[i])     # appel terminal

def somme_boucle(L):
    i, acc = 0, 0
    while i != len(L):                         # négation du cas de base
        i, acc = i + 1, acc + L[i]             # mise à jour simultanée des paramètres
    return acc


class Cellule:
    def __init__(self, valeur, suivante=None):
        self.valeur = valeur
        self.suivante = suivante

def renverser(liste, acc=None):
    """Invariant : acc contient, à l'envers, les éléments déjà parcourus."""
    if liste is None:
        return acc
    return renverser(liste.suivante, Cellule(liste.valeur, acc))   # ajout en tête : O(1)
