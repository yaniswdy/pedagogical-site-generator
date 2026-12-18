
def ppac(a, x, y):
    """Clé du plus proche ancêtre commun de x et y (x <= y, toutes deux présentes)."""
    while a is not None:
        if y < a.cle:            # x <= y < cle : les deux sont à gauche
            a = a.gauche
        elif x > a.cle:          # cle < x <= y : les deux sont à droite
            a = a.droit
        else:                    # x <= cle <= y : les chemins se séparent ici
            return a.cle
    return None
