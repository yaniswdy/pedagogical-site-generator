
import re

PRIORITE = {"+": 1, "-": 1, "*": 2, "/": 2}

def decouper(expression):
    """Découpe en jetons : nombres, identificateurs, opérateurs et parenthèses."""
    return re.findall(r"\d+(?:\.\d+)?|[A-Za-z_]\w*|[()+\-*/]", expression)

def infixe_vers_postfixe(expression):
    sortie = []        # liste des jetons produits
    p = Pile()         # opérateurs et parenthèses ouvrantes en attente
    for jeton in decouper(expression):
        if jeton == "(":
            p.empiler(jeton)
        elif jeton == ")":
            # on vide jusqu'à la parenthèse ouvrante correspondante
            while not p.est_vide() and p.sommet() != "(":
                sortie.append(p.depiler())
            if p.est_vide():
                raise ValueError("parenthèse fermante sans ouvrante")
            p.depiler()                      # on jette la "(" ; elle n'apparaît pas en sortie
        elif jeton in PRIORITE:
            # Les opérateurs en attente de priorité >= doivent être appliqués avant :
            # le ">=" (et non ">") traduit l'associativité à gauche : 8 - 3 - 2 = (8 - 3) - 2
            while (not p.est_vide() and p.sommet() != "("
                   and PRIORITE[p.sommet()] >= PRIORITE[jeton]):
                sortie.append(p.depiler())
            p.empiler(jeton)
        else:
            sortie.append(jeton)             # opérande : directement en sortie
    while not p.est_vide():                  # on vide les opérateurs restants
        op = p.depiler()
        if op == "(":
            raise ValueError("parenthèse ouvrante non fermée")
        sortie.append(op)
    return " ".join(sortie)
