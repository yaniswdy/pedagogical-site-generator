
def fact(n):
    """Renvoie n! pour un entier naturel n."""
    if n == 0:                  # cas de base : 0! = 1, on répond directement
        return 1
    return n * fact(n - 1)      # cas récursif : n! = n × (n-1)!

print(fact(5))   # 120
