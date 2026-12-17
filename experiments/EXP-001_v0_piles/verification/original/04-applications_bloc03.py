
def fact(n):
    if n == 0:
        return 1
    return n * fact(n - 1)   # l'appel fact(n) attend le résultat de fact(n - 1)

print(fact(3))
