
def hauteur(p):
    aux = Pile()
    n = 0
    while not p.est_vide():       # on transvase p dans aux en comptant
        aux.empiler(p.depiler())
        n += 1
    while not aux.est_vide():     # on retransvase : le double renversement
        p.empiler(aux.depiler())  # restitue l'ordre d'origine
    return n
