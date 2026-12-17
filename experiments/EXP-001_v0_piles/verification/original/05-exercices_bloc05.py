
def hauteur_rec(p):
    if p.est_vide():
        return 0
    x = p.depiler()
    n = 1 + hauteur_rec(p)
    p.empiler(x)                  # on remet x en place au retour
    return n
