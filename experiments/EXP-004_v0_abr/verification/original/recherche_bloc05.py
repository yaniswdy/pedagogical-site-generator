
def minimum(a):
    """Nœud de clé minimale d'un ABR NON VIDE."""
    while a.gauche is not None:
        a = a.gauche
    return a

def maximum(a):
    """Nœud de clé maximale d'un ABR NON VIDE."""
    while a.droit is not None:
        a = a.droit
    return a
