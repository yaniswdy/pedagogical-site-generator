
def infixe(a):
    """Affiche les clés de a selon le parcours infixe."""
    if a is not None:
        infixe(a.gauche)          # 1. tout le sous-arbre gauche
        print(a.cle, end=" ")     # 2. la racine
        infixe(a.droit)           # 3. tout le sous-arbre droit

def vers_liste(a, acc=None):
    """Renvoie la liste des clés dans l'ordre infixe (en temps linéaire)."""
    if acc is None:
        acc = []
    if a is not None:
        vers_liste(a.gauche, acc)
        acc.append(a.cle)
        vers_liste(a.droit, acc)
    return acc
