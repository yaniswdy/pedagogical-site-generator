
def est_palindrome(s, g=0, d=None):
    """Teste si la portion s[g..d] (bornes incluses) est un palindrome."""
    if d is None:                  # premier appel : on prend toute la chaîne
        d = len(s) - 1
    if g >= d:                     # 0 ou 1 caractère : palindrome
        return True
    if s[g] != s[d]:               # extrémités différentes : réponse immédiate
        return False
    return est_palindrome(s, g + 1, d - 1)   # on retire les deux extrémités

print(est_palindrome("kayak"))     # True
print(est_palindrome("kayaks"))    # False
