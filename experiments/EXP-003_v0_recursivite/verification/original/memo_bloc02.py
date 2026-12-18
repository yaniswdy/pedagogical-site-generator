
def dpr(probleme):
    if est_petit(probleme):
        return resoudre_directement(probleme)
    parties = diviser(probleme)
    solutions = [dpr(p) for p in parties]
    return combiner(solutions)
