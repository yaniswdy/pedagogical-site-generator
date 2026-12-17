
def realisable(sortie):
    """sortie est une permutation de 1..n ; renvoie True si une pile peut la produire."""
    p = Pile()
    prochain = 1                        # prochain entier qui arrivera en entrée
    for x in sortie:
        while prochain <= x:            # x n'est pas encore arrivé : on empile jusqu'à lui
            p.empiler(prochain)
            prochain += 1
        # x est arrivé : il doit être exactement au sommet
        if p.est_vide() or p.depiler() != x:
            return False
    return True

print(realisable([2, 1, 3]))   # True
print(realisable([3, 1, 2]))   # False
