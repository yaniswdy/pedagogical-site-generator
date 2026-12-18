
from functools import cache

def nb_facons(montant, pieces, i=0):
    if montant == 0:                         # on a payé exactement : 1 façon
        return 1
    if montant < 0 or i == len(pieces):      # dépassement, ou plus de pièce : 0 façon
        return 0
    return (nb_facons(montant - pieces[i], pieces, i)    # au moins une pièce pieces[i]
            + nb_facons(montant, pieces, i + 1))         # aucune pièce pieces[i]

assert nb_facons(10, [1, 2, 5]) == 10

def nb_facons_memo(montant, pieces):
    pieces = tuple(pieces)                   # copie immuable, partagée par tous les appels de f

    @cache                                   # mémoïsation sur (m, i)
    def f(m, i):
        if m == 0:
            return 1
        if m < 0 or i == len(pieces):
            return 0
        return f(m - pieces[i], i) + f(m, i + 1)

    return f(montant, 0)

print(nb_facons_memo(200, [1, 2, 5, 10, 20, 50, 100, 200]))   # 73682
