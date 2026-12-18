
class Noeud:
    """Un nœud d'arbre binaire : une clé et deux sous-arbres."""
    def __init__(self, cle, gauche=None, droit=None):
        self.cle = cle          # la clé stockée dans le nœud
        self.gauche = gauche    # sous-arbre gauche (Noeud ou None)
        self.droit = droit      # sous-arbre droit  (Noeud ou None)

# Un arbre est soit None (arbre vide), soit un Noeud.
# Construction de l'arbre de la figure ci-dessus :
a = Noeud(8,
          Noeud(3, Noeud(1), Noeud(6, Noeud(4), Noeud(7))),
          Noeud(10, None, Noeud(14, Noeud(13))))
