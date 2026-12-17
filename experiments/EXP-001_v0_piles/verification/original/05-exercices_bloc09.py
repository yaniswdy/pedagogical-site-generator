
def suivants_plus_grands_naif(t):
    res = []
    for i in range(len(t)):
        r = None
        for j in range(i + 1, len(t)):   # on cherche vers la droite
            if t[j] > t[i]:
                r = t[j]
                break
        res.append(r)
    return res                           # O(n²) au pire (tableau décroissant)


def suivants_plus_grands(t):
    res = [None] * len(t)
    p = Pile()   # indices en attente ; leurs valeurs sont décroissantes (au sens large) du fond au sommet
    for i, x in enumerate(t):
        # x est la réponse de tous les éléments en attente plus petits que lui
        while not p.est_vide() and t[p.sommet()] < x:
            res[p.depiler()] = x
        p.empiler(i)                     # i attend à son tour sa réponse
    return res                           # les indices restant dans p gardent None
