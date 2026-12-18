
def recherche_dicho(T, x, g=0, d=None):
    """Indice de x dans la zone T[g:d] du tableau TRIÉ T, ou -1 s'il est absent."""
    if d is None:
        d = len(T)
    if g >= d:                                  # zone vide : x est absent
        return -1
    m = (g + d) // 2                            # indice du milieu
    if T[m] == x:
        return m
    if x < T[m]:
        return recherche_dicho(T, x, g, m)      # moitié gauche : T[g:m]
    return recherche_dicho(T, x, m + 1, d)      # moitié droite : T[m+1:d]

T = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(recherche_dicho(T, 23), recherche_dicho(T, 7))   # 5 -1
