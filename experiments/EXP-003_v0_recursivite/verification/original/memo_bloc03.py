
def explorer(partielle):
    if est_complete(partielle):
        traiter(partielle)   # copie !
        return
    for choix in choix_possibles(partielle):
        if est_valide(partielle, choix):
            appliquer(partielle, choix)
            explorer(partielle)
            annuler(partielle, choix)
