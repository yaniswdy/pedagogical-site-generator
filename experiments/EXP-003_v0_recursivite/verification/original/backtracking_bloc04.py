
def n_reines(n):
    """Renvoie toutes les solutions ; une solution est la liste des colonnes, ligne par ligne."""
    solutions = []
    cols = []                                    # cols[l] = colonne de la reine de la ligne l

    def compatible(c):
        """Peut-on placer une reine en colonne c sur la ligne suivante ?"""
        l = len(cols)                            # numéro de la ligne à remplir
        for l2, c2 in enumerate(cols):
            if c2 == c or abs(c2 - c) == l - l2: # même colonne ou même diagonale
                return False
        return True

    def placer():
        if len(cols) == n:                       # n reines placées : une solution
            solutions.append(cols.copy())
            return
        for c in range(n):
            if compatible(c):                    # élagage : on n'explore que les cases sûres
                cols.append(c)                   # choisir
                placer()                         # explorer
                cols.pop()                       # annuler (retour en arrière)

    placer()
    return solutions

print(len(n_reines(8)))     # 92
print(n_reines(4))          # [[1, 3, 0, 2], [2, 0, 3, 1]]
