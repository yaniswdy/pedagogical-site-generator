
def somme_cible(E, S):
    solutions = []
    choisis = []

    def explorer(i, reste):
        if reste == 0:                         # élagage 1 : objectif atteint, ajouter un
            solutions.append(choisis.copy())   # élément positif le dépasserait
            return
        if i == len(E):                        # plus d'élément : échec
            return
        if E[i] <= reste:                      # élagage 2 : inutile de prendre E[i] s'il dépasse
            choisis.append(E[i])
            explorer(i + 1, reste - E[i])
            choisis.pop()                      # retour en arrière
        explorer(i + 1, reste)                 # sans E[i]

    explorer(0, S)
    return solutions

assert somme_cible([3, 34, 4, 12, 5, 2], 9) == [[3, 4, 2], [4, 5]]
