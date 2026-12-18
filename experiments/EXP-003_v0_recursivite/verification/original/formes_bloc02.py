
def est_pair(n):
    """n est pair ssi n = 0 ou n - 1 est impair."""
    if n == 0:
        return True
    return est_impair(n - 1)

def est_impair(n):
    """n est impair ssi n ≠ 0 et n - 1 est pair."""
    if n == 0:
        return False
    return est_pair(n - 1)
