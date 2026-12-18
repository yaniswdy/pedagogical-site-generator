
def maximum(L, i=0):
    """Renvoie le plus grand élément de L[i:]. Précondition : 0 <= i < len(L)."""
    if i == len(L) - 1:              # un seul élément : c'est le maximum
        return L[i]
    m = maximum(L, i + 1)            # acte de foi : m est le maximum de L[i+1:]
    if L[i] > m:                     # on combine avec l'élément courant
        return L[i]
    return m

print(maximum([3, 17, 5, 12]))       # 17
