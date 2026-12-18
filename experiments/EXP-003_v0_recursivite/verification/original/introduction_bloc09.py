
def g(n):
    if n <= 1:
        return 0
    return g(n // 2) + 1
