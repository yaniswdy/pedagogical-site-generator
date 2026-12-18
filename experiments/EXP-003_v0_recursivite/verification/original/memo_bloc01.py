
def f(donnee):
    if est_petite(donnee):              # cas de base
        return solution_directe(donnee)
    r = f(reduire(donnee))              # appel sur une donnée strictement plus petite
    return combiner(donnee, r)          # ne pas oublier le return !
