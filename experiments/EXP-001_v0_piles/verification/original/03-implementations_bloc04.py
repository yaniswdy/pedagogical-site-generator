
class PileVideError(Exception):
    """Levée lorsqu'on dépile ou consulte le sommet d'une pile vide."""


class Pile:
    """Pile implémentée par une liste Python ; le sommet est la fin de la liste."""

    def __init__(self):
        self._elements = []          # le "_" signale un attribut privé : ne pas y toucher de l'extérieur

    def est_vide(self):
        return len(self._elements) == 0

    def empiler(self, x):
        self._elements.append(x)     # ajout en fin : O(1) amorti

    def depiler(self):
        if self.est_vide():
            raise PileVideError("dépiler une pile vide")
        return self._elements.pop()  # retrait en fin : O(1)

    def sommet(self):
        if self.est_vide():
            raise PileVideError("sommet d'une pile vide")
        return self._elements[-1]    # dernier élément : O(1)

    def __len__(self):
        return len(self._elements)   # permet d'écrire len(p)

    def __repr__(self):
        # Affichage pour le débogage, du fond vers le sommet
        return "Pile(fond → " + " ".join(map(str, self._elements)) + " ← sommet)"
