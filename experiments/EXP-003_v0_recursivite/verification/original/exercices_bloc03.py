
def mystere(n):
    if n > 0:
        mystere(n - 1)
        print(n, end=" ")
        mystere(n - 1)
