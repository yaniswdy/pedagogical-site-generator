
def sous_ensembles(E):
    """Affiche tous les sous-ensembles de la liste E."""
    choisis = []                       # la solution partielle

    def explorer(i):                   # on doit décider pour E[i], E[i+1], ...
        if i == len(E):                # toutes les décisions sont prises
            print(choisis)
            return
        choisis.append(E[i])           # choix 1 : on prend E[i]
        explorer(i + 1)
        choisis.pop()                  # on annule ce choix
        explorer(i + 1)                # choix 2 : on ne prend pas E[i]

    explorer(0)

sous_ensembles(["a", "b", "c"])
