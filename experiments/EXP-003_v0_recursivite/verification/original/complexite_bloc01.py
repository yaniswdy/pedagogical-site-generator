
def fact(n):
    if n == 0:                 # coût constant
        return 1
    return n * fact(n - 1)     # T(n-1) + constante
