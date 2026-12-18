
def max_dpr(L, g=0, d=None):
    """Maximum de la portion non vide L[g:d]."""
    if d is None:
        d = len(L)
    if d - g == 1:                     # un seul élément
        return L[g]
    m = (g + d) // 2                   # g < m < d : les deux moitiés sont non vides
    return max(max_dpr(L, g, m), max_dpr(L, m, d))

import random
L = [random.randint(0, 10**9) for _ in range(1_000_000)]
assert max_dpr(L) == max(L)            # aucun souci de profondeur
