
def syracuse(n):
    """Nombre d'étapes pour atteindre 1... si on l'atteint !"""
    if n == 1:
        return 0
    if n % 2 == 0:
        return 1 + syracuse(n // 2)
    return 1 + syracuse(3 * n + 1)     # l'argument peut augmenter !

print(syracuse(27))   # 111 : la suite monte jusqu'à 9232 avant de redescendre
