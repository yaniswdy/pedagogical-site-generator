
def afficher(l):
    p = l
    elements = []
    while p is not None:
        elements.append(str(p.valeur))
        p = p.suivant
    print("[" + " -> ".join(elements) + "]")

def longueur(l):
    n = 0
    p = l
    while p is not None:
        n += 1
        p = p.suivant
    return n
        