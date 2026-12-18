
def binaire(n):
    if n < 2:                                  # "0" ou "1" : un seul chiffre
        return str(n)
    return binaire(n // 2) + str(n % 2)        # les autres chiffres, PUIS le dernier

CHIFFRES = "0123456789ABCDEF"

def en_base(n, b):
    """Écriture de l'entier naturel n en base b (2 <= b <= 16)."""
    if n < b:
        return CHIFFRES[n]
    return en_base(n // b, b) + CHIFFRES[n % b]

assert binaire(13) == "1101"
assert binaire(0) == "0"
assert en_base(255, 16) == "FF"
