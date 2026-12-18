
def somme_chiffres(n):
    """Somme des chiffres de l'entier naturel n."""
    if n < 10:                                 # un seul chiffre
        return n
    return n % 10 + somme_chiffres(n // 10)    # dernier chiffre + somme des autres

assert somme_chiffres(2024) == 8
assert somme_chiffres(0) == 0
