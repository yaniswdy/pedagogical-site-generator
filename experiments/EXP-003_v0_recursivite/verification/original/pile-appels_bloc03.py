
def apres(n):
    if n == 0:
        return
    apres(n - 1)
    print(n)        # après l'appel

apres(3)
