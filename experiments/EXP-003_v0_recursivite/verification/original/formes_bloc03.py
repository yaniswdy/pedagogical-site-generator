
def evaluer(texte):
    """Évalue une expression comme "2*(3+4)+1" (entiers positifs, +, * et parenthèses, sans espaces)."""
    pos = 0                                # position de lecture dans le texte

    def expression():                      # expression = terme ("+" terme)*
        nonlocal pos
        valeur = terme()
        while pos < len(texte) and texte[pos] == "+":
            pos += 1
            valeur += terme()
        return valeur

    def terme():                           # terme = facteur ("*" facteur)*
        nonlocal pos
        valeur = facteur()
        while pos < len(texte) and texte[pos] == "*":
            pos += 1
            valeur *= facteur()
        return valeur

    def facteur():                         # facteur = nombre | "(" expression ")"
        nonlocal pos
        if texte[pos] == "(":
            pos += 1                       # on consomme "("
            valeur = expression()          # appel mutuellement récursif
            pos += 1                       # on consomme ")"
            return valeur
        debut = pos
        while pos < len(texte) and texte[pos].isdigit():
            pos += 1
        return int(texte[debut:pos])

    return expression()

print(evaluer("2*(3+4)+1"))   # 15
