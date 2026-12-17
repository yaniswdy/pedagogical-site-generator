
class Editeur:
    def __init__(self):
        self.texte = ""
        self._annuler = Pile()     # états antérieurs
        self._retablir = Pile()    # états annulés

    def ecrire(self, s):
        self._annuler.empiler(self.texte)   # on sauvegarde l'état courant
        self.texte += s
        self._retablir = Pile()  # une nouvelle action rend l'historique "rétablir" caduc

    def annuler(self):
        if not self._annuler.est_vide():
            self._retablir.empiler(self.texte)
            self.texte = self._annuler.depiler()

    def retablir(self):
        if not self._retablir.est_vide():
            self._annuler.empiler(self.texte)
            self.texte = self._retablir.depiler()

e = Editeur()
e.ecrire("Bon"); e.ecrire("jour"); e.ecrire(" !")
e.annuler(); e.annuler()
print(e.texte)      # Bon
e.retablir()
print(e.texte)      # Bonjour
