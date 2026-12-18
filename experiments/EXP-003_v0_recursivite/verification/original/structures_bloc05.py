
def rechercher(a, x):
    if a is None:                      # arbre vide : x est absent
        return False
    if x == a.valeur:
        return True
    if x < a.valeur:
        return rechercher(a.gauche, x) # x ne peut être qu'à gauche
    return rechercher(a.droit, x)      # x ne peut être qu'à droite

def inserer(a, x):
    """Insère x dans l'ABR a (s'il n'y est pas) et renvoie la racine de l'arbre obtenu."""
    if a is None:
        return Noeud(x)                # on crée une feuille à la bonne place
    if x < a.valeur:
        a.gauche = inserer(a.gauche, x)
    elif x > a.valeur:
        a.droit = inserer(a.droit, x)
    return a
