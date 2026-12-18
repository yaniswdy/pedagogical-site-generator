
def fib_acc(n, a=0, b=1):
    """Invariant : (a, b) = (F(k), F(k+1)), où k est le nombre d'appels déjà effectués."""
    if n == 0:
        return a
    return fib_acc(n - 1, b, a + b)    # on « décale la fenêtre » d'un cran

print(fib_acc(50))   # 12586269025, instantanément
