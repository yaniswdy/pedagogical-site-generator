
def somme_iter(n):
    s = 0
    # on accumule explicitement
    for i in range(1, n + 1):
        s = s + i
    return s
