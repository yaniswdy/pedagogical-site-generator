
def dfs_rec(graphe, s, vus, ordre):
    vus.add(s)
    ordre.append(s)
    for v in graphe[s]:
        if v not in vus:
            dfs_rec(graphe, v, vus, ordre)
