
class PileChainee:
    """Pile chaînée : chaque maillon est un couple (valeur, maillon_du_dessous)."""

    def __init__(self):
        self._sommet = None          # None représente la pile vide
        self._taille = 0

    def est_vide(self):
        return self._sommet is None

    def empiler(self, x):
        self._sommet = (x, self._sommet)   # nouveau maillon en tête
        self._taille += 1

    def depiler(self):
        if self.est_vide():
            raise PileVideError("dépiler une pile vide")
        x, self._sommet = self._sommet     # déstructuration du couple
        self._taille -= 1
        return x

    def sommet(self):
        if self.est_vide():
            raise PileVideError("sommet d'une pile vide")
        return self._sommet[0]

    def __len__(self):
        return self._taille
