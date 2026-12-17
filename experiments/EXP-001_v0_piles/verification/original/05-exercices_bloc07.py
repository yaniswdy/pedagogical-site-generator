
class File:
    def __init__(self):
        self._entree = Pile()   # éléments récemment enfilés (le plus récent au sommet)
        self._sortie = Pile()   # éléments prêts à sortir (le plus ancien au sommet)

    def est_vide(self):
        return self._entree.est_vide() and self._sortie.est_vide()

    def enfiler(self, x):
        self._entree.empiler(x)

    def defiler(self):
        if self._sortie.est_vide():
            # On ne transvase QUE si sortie est vide : sinon on mélangerait les ordres.
            while not self._entree.est_vide():
                self._sortie.empiler(self._entree.depiler())
        return self._sortie.depiler()   # PileVideError si la file est vide

f = File()
for x in [1, 2, 3]:
    f.enfiler(x)
print(f.defiler())   # 1   (transvasement : sortie = 3 2 1, sommet 1)
f.enfiler(4)         #     entree = 4
print(f.defiler())   # 2   (pas de transvasement : sortie non vide)
print(f.defiler())   # 3
print(f.defiler())   # 4   (nouveau transvasement)
