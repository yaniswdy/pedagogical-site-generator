
def pgcd(a, b):
    if b == 0:
        return a
    return pgcd(b, a % b)       # appel terminal

def pgcd_iter(a, b):
    while b != 0:
        a, b = b, a % b         # affectation simultanée indispensable
    return a
