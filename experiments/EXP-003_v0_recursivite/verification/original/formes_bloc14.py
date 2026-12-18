
def somme_imbriquee_pile(L):
    total = 0
    pile = [L]               # listes restant à traiter
    while pile:
        courante = pile.pop()
        for x in courante:
            if isinstance(x, list):
                pile.append(x)   # au lieu d'appeler
            else:
                total += x
    return total
