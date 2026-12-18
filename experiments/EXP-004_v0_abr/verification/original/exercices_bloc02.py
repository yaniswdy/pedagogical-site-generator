
def est_abr_faux(a):
    if a is None:
        return True
    if a.gauche is not None and a.gauche.cle >= a.cle:
        return False
    if a.droit is not None and a.droit.cle <= a.cle:
        return False
    return est_abr_faux(a.gauche) and est_abr_faux(a.droit)
