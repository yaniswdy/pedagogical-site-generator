
def f(arbre):
    if arbre is None:                       # arbre vide
        return valeur_neutre
    g = f(arbre.gauche)                     # acte de foi sur chaque sous-arbre
    d = f(arbre.droit)
    return combiner(arbre.valeur, g, d)
