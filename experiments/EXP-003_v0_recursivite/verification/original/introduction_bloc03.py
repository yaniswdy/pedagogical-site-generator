
def somme_rec(n):
    if n == 0:          # somme vide
        return 0
    # S(n) = S(n-1) + n
    return somme_rec(n - 1) + n
