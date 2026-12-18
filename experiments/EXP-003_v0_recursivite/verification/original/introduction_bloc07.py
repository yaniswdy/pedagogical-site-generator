
def somme(n):
    if n == 0:
        return 0
    return somme(n) + n     # erreur : on rappelle somme sur le MÊME n
