
def inverser(s):
    if s == "":                         # la chaîne vide est sa propre inverse
        return ""
    return inverser(s[1:]) + s[0]       # inverse de la fin, puis le premier caractère

assert inverser("recursif") == "fisrucer"
assert inverser("") == ""
