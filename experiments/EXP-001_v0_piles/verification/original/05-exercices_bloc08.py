
def trier(p):
    aux = Pile()   # invariant : aux est triée, croissante du fond vers le sommet
    while not p.est_vide():
        x = p.depiler()
        # Les éléments de aux plus grands que x doivent passer au-dessus de x :
        # on les renvoie provisoirement dans p (ils seront re-traités ensuite).
        while not aux.est_vide() and aux.sommet() > x:
            p.empiler(aux.depiler())
        aux.empiler(x)   # aux.sommet() <= x : l'invariant est préservé
    return aux
