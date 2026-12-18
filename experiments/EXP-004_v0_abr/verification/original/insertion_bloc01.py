
def inserer(a, x):
    """Insère x dans l'ABR a et renvoie la racine de l'arbre obtenu.
    Utilisation : a = inserer(a, x)"""
    if a is None:
        return Noeud(x)                    # on a trouvé la place : nouvelle feuille
    if x < a.cle:
        a.gauche = inserer(a.gauche, x)    # on insère à gauche et on rebranche
    elif x > a.cle:
        a.droit = inserer(a.droit, x)      # on insère à droite et on rebranche
    # si x == a.cle : déjà présente, on ne fait rien
    return a

# Construction d'un ABR par insertions successives
a = None
for x in [8, 3, 10, 1, 6, 14, 4, 7, 13]:
    a = inserer(a, x)
