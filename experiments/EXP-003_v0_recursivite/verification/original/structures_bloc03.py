
class Noeud:
    def __init__(self, valeur, gauche=None, droit=None):
        self.valeur = valeur
        self.gauche = gauche      # sous-arbre gauche (None = arbre vide)
        self.droit = droit        # sous-arbre droit

#            8
#          /   \
#         3     10
#        / \      \
#       1   6      14
#          / \    /
#         4   7  13
arbre = Noeud(8,
              Noeud(3, Noeud(1), Noeud(6, Noeud(4), Noeud(7))),
              Noeud(10, None, Noeud(14, Noeud(13))))

def taille(a):
    """Nombre de nœuds."""
    if a is None:
        return 0
    return 1 + taille(a.gauche) + taille(a.droit)

def hauteur(a):
    """Nombre de niveaux (convention : arbre vide → 0, feuille → 1)."""
    if a is None:
        return 0
    return 1 + max(hauteur(a.gauche), hauteur(a.droit))

def somme(a):
    if a is None:
        return 0
    return a.valeur + somme(a.gauche) + somme(a.droit)

print(taille(arbre), hauteur(arbre), somme(arbre))   # 9 4 66
