
def pgcd(a, b):            # récursif terminal
    if b == 0:
        return a
    return pgcd(b, a % b)

def pgcd_iter(a, b):       # version boucle
    while b != 0:
        a, b = b, a % b
    return a
