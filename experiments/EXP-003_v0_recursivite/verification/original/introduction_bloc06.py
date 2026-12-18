
def fact(n):
    if n == 0:
        return 1
    return n * fact(n - 1)

fact(-1)     # -1, -2, -3, ... on s'éloigne de 0 : RecursionError
fact(2.5)    # 2.5, 1.5, 0.5, -0.5, ... on « saute » par-dessus 0 : RecursionError
