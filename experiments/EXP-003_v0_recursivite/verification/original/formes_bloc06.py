
def fact_acc(n, acc=1):
    if n == 0:
        return acc
    return fact_acc(n - 1, acc * n)
    #      ^ rien à faire après l'appel
