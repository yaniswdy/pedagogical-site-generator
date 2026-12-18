
def nb_feuilles(a):
    if a is None:
        return 0
    if a.gauche is None and a.droit is None:     # une feuille
        return 1
    return nb_feuilles(a.gauche) + nb_feuilles(a.droit)

def miroir(a):
    if a is None:
        return None
    return Noeud(a.valeur, miroir(a.droit), miroir(a.gauche))   # on échange les sous-arbres

def est_abr(a, mini=None, maxi=None):
    """Vrai si a est un ABR dont toutes les valeurs sont dans ]mini, maxi[ (None : pas de borne)."""
    if a is None:
        return True
    if mini is not None and a.valeur <= mini:
        return False
    if maxi is not None and a.valeur >= maxi:
        return False
    return (est_abr(a.gauche, mini, a.valeur)     # à gauche : valeurs < a.valeur
            and est_abr(a.droit, a.valeur, maxi))  # à droite : valeurs > a.valeur
