
def kieme(a, k):
    """k-ième plus petite clé de a (k >= 1), ou None si a a moins de k clés."""
    compteur = 0
    resultat = None
    def parcours(n):
        nonlocal compteur, resultat
        if n is None or resultat is not None:
            return
        parcours(n.gauche)
        if resultat is not None:      # trouvé dans le sous-arbre gauche : on arrête
            return
        compteur += 1
        if compteur == k:
            resultat = n.cle
            return
        parcours(n.droit)
    parcours(a)
    return resultat
