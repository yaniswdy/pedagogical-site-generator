
def ajouter_queue(l, v):
    """Renvoie la tête (qui change si l était vide)."""
    m = Maillon(v)
    if l is None:
        return m
    p = l
    while p.suivant is not None:
        p = p.suivant
    p.suivant = m
    return l
        