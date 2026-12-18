
def rotation_droite(y):
    """y doit avoir un fils gauche x. Renvoie la nouvelle racine x."""
    x = y.gauche
    y.gauche = x.droit     # le sous-arbre B passe sous y
    x.droit = y            # y devient le fils droit de x
    return x

def rotation_gauche(x):
    """x doit avoir un fils droit y. Renvoie la nouvelle racine y."""
    y = x.droit
    x.droit = y.gauche
    y.gauche = x
    return y
