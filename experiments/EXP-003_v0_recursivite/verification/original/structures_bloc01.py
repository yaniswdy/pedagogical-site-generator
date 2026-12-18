
class Cellule:
    """Une cellule de liste chaînée : une valeur et la suite de la liste (None si vide)."""
    def __init__(self, valeur, suivante=None):
        self.valeur = valeur
        self.suivante = suivante

L = Cellule(3, Cellule(1, Cellule(4)))     # la liste 3 → 1 → 4

def longueur(liste):
    if liste is None:                       # liste vide
        return 0
    return 1 + longueur(liste.suivante)     # la tête + la longueur de la queue

def appartient(x, liste):
    if liste is None:
        return False
    return liste.valeur == x or appartient(x, liste.suivante)

def ajouter_fin(liste, x):
    """Renvoie une NOUVELLE liste : les éléments de liste, suivis de x."""
    if liste is None:
        return Cellule(x)
    return Cellule(liste.valeur, ajouter_fin(liste.suivante, x))

print(longueur(L), appartient(4, L))       # 3 True
