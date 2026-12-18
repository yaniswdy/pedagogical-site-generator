
def tri_abr(t):
    """Trie une liste d'éléments distincts à l'aide d'un ABR."""
    a = None
    for x in t:
        a = inserer(a, x)      # n insertions
    return vers_liste(a)       # parcours infixe : Θ(n)
