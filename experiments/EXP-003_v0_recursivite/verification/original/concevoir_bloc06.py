
def somme_liste(L, i=0):
    if i == len(L):
        return 0
    L[i] + somme_liste(L, i + 1)     # BUG : le résultat est calculé... puis jeté

print(somme_liste([5]))             # affiche None
print(somme_liste([1, 2, 3]))       # TypeError: unsupported operand type(s) for +: 'int' and 'NoneType'
