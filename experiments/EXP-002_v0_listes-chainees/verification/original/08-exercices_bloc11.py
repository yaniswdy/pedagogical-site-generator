
def inverser(l):
    prec, cour = None, l
    while cour is not None:
        suiv = cour.suivant
        cour.suivant = prec
        prec, cour = cour, suiv
    return prec
            