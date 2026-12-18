
def afficher_envers(s, i=0):
    """Affiche les caractères de s à partir de l'indice i, en ordre inverse."""
    if i == len(s):                  # plus aucun caractère à traiter
        return
    afficher_envers(s, i + 1)        # d'abord la fin de la chaîne...
    print(s[i], end="")              # ... puis le caractère courant

afficher_envers("radar!")            # affiche : !radar
