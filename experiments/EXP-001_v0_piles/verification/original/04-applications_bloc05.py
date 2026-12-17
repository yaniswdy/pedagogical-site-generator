
def dfs_iter(graphe, depart):
    vus, ordre = set(), []
    p = Pile()
    p.empiler(depart)
    while not p.est_vide():
        s = p.depiler()
        if s in vus:
            continue          # déjà traité via un autre chemin
        vus.add(s)
        ordre.append(s)
        # on empile les voisins à l'envers pour les
        # traiter dans le même ordre que la version récursive
        for v in reversed(graphe[s]):
            if v not in vus:
                p.empiler(v)
    return ordre
