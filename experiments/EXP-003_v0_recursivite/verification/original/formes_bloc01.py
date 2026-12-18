
def fib(n):
    """Renvoie le n-ième nombre de Fibonacci : F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2)."""
    if n < 2:                          # deux cas de base : F(0) = 0 et F(1) = 1
        return n
    return fib(n - 1) + fib(n - 2)     # DEUX appels récursifs
