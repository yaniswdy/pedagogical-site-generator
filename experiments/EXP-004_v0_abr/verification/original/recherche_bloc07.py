
def successeur(a, x):
    """Plus petite clé de l'ABR a strictement supérieure à x, ou None.
    x n'a pas besoin d'être présente dans l'arbre."""
    candidat = None
    while a is not None:
        if x < a.cle:
            candidat = a.cle   # a.cle > x : candidat, mais il y a peut-être mieux à gauche
            a = a.gauche
        else:
            a = a.droit        # a.cle <= x : le successeur est forcément à droite
    return candidat
