
class PileMin:
    def __init__(self):
        self._valeurs = Pile()
        self._minimums = Pile()   # invariant : sommet = minimum de _valeurs (si non vide)

    def est_vide(self):
        return self._valeurs.est_vide()

    def empiler(self, x):
        self._valeurs.empiler(x)
        if self._minimums.est_vide() or x <= self._minimums.sommet():
            self._minimums.empiler(x)        # x devient le nouveau minimum

    def depiler(self):
        x = self._valeurs.depiler()          # lève PileVideError si vide
        if x == self._minimums.sommet():     # on retire le minimum courant :
            self._minimums.depiler()         # l'ancien minimum redevient visible
        return x

    def sommet(self):
        return self._valeurs.sommet()

    def minimum(self):
        return self._minimums.sommet()       # lève PileVideError si vide
