
import sys
print(sys.getrecursionlimit())   # 1000 par défaut

def somme_rec(n):
    if n == 0:
        return 0
    return somme_rec(n - 1) + n

somme_rec(500)       # OK : 125250
somme_rec(100_000)   # RecursionError
