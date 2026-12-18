
def prefixe(a):
    if a is None:
        return
    print(a.valeur, end=" ")   # 1. la racine D'ABORD
    prefixe(a.gauche)          # 2. le sous-arbre gauche
    prefixe(a.droit)           # 3. le sous-arbre droit

def infixe(a):
    if a is None:
        return
    infixe(a.gauche)
    print(a.valeur, end=" ")   # la racine AU MILIEU
    infixe(a.droit)

def suffixe(a):
    if a is None:
        return
    suffixe(a.gauche)
    suffixe(a.droit)
    print(a.valeur, end=" ")   # la racine À LA FIN
