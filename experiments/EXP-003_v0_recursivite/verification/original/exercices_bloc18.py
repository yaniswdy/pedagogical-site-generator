
def remplir_pile(carte, l, c, ancien, nouveau):
    if ancien == nouveau:
        return
    pile = [(l, c)]
    while pile:
        l, c = pile.pop()
        if 0 <= l < len(carte) and 0 <= c < len(carte[0]) and carte[l][c] == ancien:
            carte[l][c] = nouveau
            pile.extend([(l + 1, c), (l - 1, c), (l, c + 1), (l, c - 1)])
