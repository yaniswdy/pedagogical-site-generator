
import operator

OPERATIONS = {
    "+": operator.add,
    "-": operator.sub,
    "*": operator.mul,
    "/": operator.truediv,
}

def evaluer_postfixe(expression):
    """Évalue une expression postfixée dont les jetons sont séparés par des espaces.
    Exemple : evaluer_postfixe("3 4 + 2 *") renvoie 14.0"""
    p = Pile()
    for jeton in expression.split():
        if jeton in OPERATIONS:
            if len(p) < 2:
                raise ValueError("opérande manquant pour " + jeton)
            droite = p.depiler()   # ATTENTION À L'ORDRE : le sommet est l'opérande DROIT
            gauche = p.depiler()
            p.empiler(OPERATIONS[jeton](gauche, droite))
        else:
            p.empiler(float(jeton))  # lève ValueError si le jeton n'est pas un nombre
    if len(p) != 1:
        raise ValueError("expression mal formée : il manque des opérateurs")
    return p.depiler()
