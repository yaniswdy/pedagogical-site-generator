
def avant(n):
    if n == 0:
        return
    print(n)        # avant l'appel
    avant(n - 1)

avant(3)
