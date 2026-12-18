
def explorer(partielle):
    if est_complete(partielle):            # cas de base : une feuille de l'arbre
        traiter(partielle)                 # afficher, compter, mémoriser une COPIE...
        return
    for choix in choix_possibles(partielle):
        if est_valide(partielle, choix):   # élagage : on ignore les branches sans issue
            appliquer(partielle, choix)
            explorer(partielle)            # on descend dans l'arbre
            annuler(partielle, choix)      # retour en arrière : on remonte
