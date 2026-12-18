
def f(n):
    if n <= 1:
        return 1
    return f(n - 1) + f(n - 1)

def g(n):
    if n <= 1:
        return 0
    s = 0
    for i in range(n):
        s += i
    return s + g(n // 2)

def h(L):
    if len(L) <= 1:
        return sum(L)
    m = len(L) // 2
    return h(L[:m]) + h(L[m:])

def k(n):
    if n <= 1:
        return 1
    return k(n // 2) + k(n // 2) + k(n // 2) + k(n // 2)
