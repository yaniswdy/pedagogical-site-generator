
def mystere(n):
    if n < 10:
        return 1
    return 1 + mystere(n // 10)
