
def binom(n, k):
    """C(n, k) pour 0 <= k <= n."""
    if k == 0 or k == n:
        return 1
    return binom(n - 1, k - 1) + binom(n - 1, k)

from functools import cache

@cache
def binom_memo(n, k):
    if k == 0 or k == n:
        return 1
    return binom_memo(n - 1, k - 1) + binom_memo(n - 1, k)

print(binom_memo(30, 15))     # 155117520, instantané
print(binom_memo(200, 100))   # un entier de 59 chiffres, instantané
