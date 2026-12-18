
def permutations(E):
    """Renvoie la liste de toutes les permutations de E."""
    resultats = []
    perm = []                          # permutation en construction
    utilise = [False] * len(E)         # utilise[j] : E[j] est-il déjà placé ?

    def explorer():
        if len(perm) == len(E):        # permutation complète
            resultats.append(perm.copy())   # une COPIE : perm va encore changer !
            return
        for j in range(len(E)):
            if not utilise[j]:
                utilise[j] = True      # choisir E[j]
                perm.append(E[j])
                explorer()             # compléter la permutation
                perm.pop()             # annuler le choix
                utilise[j] = False

    explorer()
    return resultats

print(permutations([1, 2, 3]))
# [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
