
def taille(a):
    """Nombre de nœuds de l'arbre a."""
    if a is None:
        return 0
    return 1 + taille(a.gauche) + taille(a.droit)

def hauteur(a):
    """Hauteur de a (nombre d'arêtes) ; -1 pour l'arbre vide."""
    if a is None:
        return -1
    return 1 + max(hauteur(a.gauche), hauteur(a.droit))
