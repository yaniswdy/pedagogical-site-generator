
def remplir(carte, l, c, ancien, nouveau):
    if l < 0 or l >= len(carte) or c < 0 or c >= len(carte[0]):
        return                                  # hors de la carte
    if carte[l][c] != ancien:
        return                                  # case d'une autre nature (ou déjà traitée)
    carte[l][c] = nouveau                       # marquer AVANT les appels récursifs
    remplir(carte, l + 1, c, ancien, nouveau)
    remplir(carte, l - 1, c, ancien, nouveau)
    remplir(carte, l, c + 1, ancien, nouveau)
    remplir(carte, l, c - 1, ancien, nouveau)

def nb_iles(carte):
    carte = [ligne.copy() for ligne in carte]   # on travaille sur une copie
    compteur = 0
    for l in range(len(carte)):
        for c in range(len(carte[0])):
            if carte[l][c] == "#":
                compteur += 1                   # une nouvelle île...
                remplir(carte, l, c, "#", ".")  # ... que l'on efface entièrement
    return compteur

assert nb_iles(carte) == 4
