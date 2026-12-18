
def somme_imbriquee(L):
    total = 0
    for x in L:
        if isinstance(x, list):
            total += somme_imbriquee(x)
        else:
            total += x
    return total
