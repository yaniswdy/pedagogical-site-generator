
def puissance(x, n):
    """Renvoie x**n pour n entier naturel."""
    if n == 0:
        return 1
    return x * puissance(x, n - 1)      # n appels, n multiplications
