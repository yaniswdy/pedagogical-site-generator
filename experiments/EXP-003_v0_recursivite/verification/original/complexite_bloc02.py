
def fib_memo(n, memo=None):
    """Fibonacci avec mémoïsation : chaque valeur n'est calculée qu'une fois."""
    if memo is None:          # nouveau dictionnaire à chaque appel « externe »
        memo = {}
    if n < 2:
        return n
    if n not in memo:         # pas encore calculé : on calcule et on stocke
        memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]            # sinon : simple lecture dans la table

print(fib_memo(100))          # 354224848179261915075, instantanément
