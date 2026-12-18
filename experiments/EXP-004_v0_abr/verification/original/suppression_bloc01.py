
def supprimer(a, x):
    """Supprime la clé x de l'ABR a (si elle y est) et renvoie la nouvelle racine.
    Utilisation : a = supprimer(a, x)"""
    if a is None:
        return None                         # x absente : rien à faire
    if x < a.cle:
        a.gauche = supprimer(a.gauche, x)   # x est à gauche
    elif x > a.cle:
        a.droit = supprimer(a.droit, x)     # x est à droite
    else:
        # On a trouvé le nœud à supprimer.
        if a.gauche is None:                # cas 1 (feuille) ou cas 2 (seulement un fils droit)
            return a.droit
        if a.droit is None:                 # cas 2 (seulement un fils gauche)
            return a.gauche
        # Cas 3 : deux fils. On remplace par le successeur...
        s = minimum(a.droit)
        a.cle = s.cle
        # ...puis on supprime le successeur du sous-arbre droit (cas 1 ou 2).
        a.droit = supprimer(a.droit, s.cle)
    return a
