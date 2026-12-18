
def est_abr_faux(a):
    if a is None:
        return True
    if a.gauche is not None and a.gauche.valeur >= a.valeur:
        return False
    if a.droit is not None and a.droit.valeur <= a.valeur:
        return False
    return est_abr_faux(a.gauche) and est_abr_faux(a.droit)
