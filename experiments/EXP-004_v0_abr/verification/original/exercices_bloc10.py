
def taille_de(n):
    return 0 if n is None else n.taille

def kieme_rapide(a, k):
    while a is not None:
        g = taille_de(a.gauche)
        if k <= g:
            a = a.gauche
        elif k == g + 1:
            return a.cle
        else:
            k -= g + 1                # on saute le sous-arbre gauche et la racine
            a = a.droit
    return None                       # moins de k clés
