
def aplatir_rec(liste):
    resultat = []
    for x in liste:
        if isinstance(x, list):
            resultat.extend(aplatir_rec(x))   # appel récursif sur la sous-liste
        else:
            resultat.append(x)
    return resultat


def aplatir(liste):
    resultat = []
    p = Pile()                     # éléments restant à traiter ; le prochain est au sommet
    for x in reversed(liste):      # à l'envers, pour que liste[0] soit au sommet
        p.empiler(x)
    while not p.est_vide():
        x = p.depiler()
        if isinstance(x, list):
            for y in reversed(x):  # on "déplie" la sous-liste au sommet de la pile
                p.empiler(y)
        else:
            resultat.append(x)
    return resultat
