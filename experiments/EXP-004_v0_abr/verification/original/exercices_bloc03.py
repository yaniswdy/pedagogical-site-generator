
def est_abr(a, mini=float("-inf"), maxi=float("inf")):
    """Vrai si a est un ABR dont toutes les clés sont dans ]mini, maxi[."""
    if a is None:
        return True
    if not (mini < a.cle < maxi):
        return False
    # à gauche : clés entre mini et a.cle ; à droite : entre a.cle et maxi
    return est_abr(a.gauche, mini, a.cle) and est_abr(a.droit, a.cle, maxi)
