
def inserer_iter(a, x):
    """Version itérative ; renvoie la racine (qui ne change que si a était vide)."""
    nouveau = Noeud(x)
    if a is None:
        return nouveau
    pere, courant = None, a
    while courant is not None:
        if x == courant.cle:
            return a                  # déjà présente
        pere = courant
        courant = courant.gauche if x < courant.cle else courant.droit
    # courant est vide : on accroche le nouveau nœud sous pere
    if x < pere.cle:
        pere.gauche = nouveau
    else:
        pere.droit = nouveau
    return a
