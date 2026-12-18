
def depuis_prefixe(p):
    """Reconstruit l'ABR dont p est le parcours préfixe."""
    a = None
    for x in p:
        a = inserer(a, x)
    return a
