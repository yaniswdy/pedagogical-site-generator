
def rechercher_iter(a, x):
    """Version itérative : on descend dans l'arbre avec une variable."""
    while a is not None and a.cle != x:
        if x < a.cle:
            a = a.gauche
        else:
            a = a.droit
    return a        # None si on est tombé sur un sous-arbre vide
