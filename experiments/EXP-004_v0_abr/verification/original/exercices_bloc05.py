
def est_abr_infixe(a):
    precedente = [float("-inf")]          # liste pour pouvoir la modifier dans la fonction interne
    def parcours(n):
        if n is None:
            return True
        if not parcours(n.gauche):
            return False
        if n.cle <= precedente[0]:        # la suite infixe n'est pas croissante
            return False
        precedente[0] = n.cle
        return parcours(n.droit)
    return parcours(a)
