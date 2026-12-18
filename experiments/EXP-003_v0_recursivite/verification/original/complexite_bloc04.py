
def fib_iter(n):
    a, b = 0, 1                 # (F(0), F(1))
    for _ in range(n):
        a, b = b, a + b         # (F(k), F(k+1)) devient (F(k+1), F(k+2))
    return a                    # temps Θ(n), espace Θ(1)
