
def fusion(A, B):
    """Fusionne deux listes triées A et B en une liste triée (en temps len(A) + len(B))."""
    res = []
    i, j = 0, 0
    while i < len(A) and j < len(B):
        if A[i] <= B[j]:              # <= : le tri est stable
            res.append(A[i])
            i += 1
        else:
            res.append(B[j])
            j += 1
    res.extend(A[i:])                  # l'une des deux listes est épuisée :
    res.extend(B[j:])                  # on recopie le reste de l'autre
    return res

def tri_fusion(L):
    if len(L) <= 1:                    # 0 ou 1 élément : déjà trié
        return L
    milieu = len(L) // 2
    gauche = tri_fusion(L[:milieu])    # diviser et régner...
    droite = tri_fusion(L[milieu:])
    return fusion(gauche, droite)      # ... puis combiner

print(tri_fusion([38, 27, 43, 3, 9, 82, 10, 5]))   # [3, 5, 9, 10, 27, 38, 43, 82]
