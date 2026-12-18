
def construire(t, debut=0, fin=None):
    """ABR de hauteur minimale contenant t[debut:fin] (t trié)."""
    if fin is None:
        fin = len(t)
    if debut >= fin:
        return None                       # tranche vide
    m = (debut + fin) // 2                # indice du milieu
    return Noeud(t[m],
                 construire(t, debut, m),     # moitié gauche : t[debut:m]
                 construire(t, m + 1, fin))   # moitié droite : t[m+1:fin]
