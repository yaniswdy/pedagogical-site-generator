
def puissance_rapide(x, n):
    """Renvoie x**n pour n entier naturel, avec O(log n) multiplications."""
    if n == 0:
        return 1
    p = puissance_rapide(x, n // 2)     # UN SEUL appel, dont on mémorise le résultat
    if n % 2 == 0:
        return p * p                    # x^n = (x^(n/2))²
    return x * p * p                    # x^n = x · (x^((n-1)/2))²
