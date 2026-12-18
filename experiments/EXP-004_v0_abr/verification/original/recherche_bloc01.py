
def rechercher(a, x):
    """Renvoie le nœud de clé x dans l'ABR a, ou None s'il n'existe pas."""
    if a is None or a.cle == x:      # arbre vide ou clé trouvée
        return a
    if x < a.cle:
        return rechercher(a.gauche, x)   # x ne peut être qu'à gauche
    else:
        return rechercher(a.droit, x)    # x ne peut être qu'à droite
