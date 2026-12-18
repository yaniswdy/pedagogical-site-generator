
from functools import cache       # Python ≥ 3.9 ; sinon : lru_cache(maxsize=None)

@cache
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)   # code inchangé, mais chaque fib(k) n'est calculé qu'une fois
