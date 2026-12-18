
def inserer_tete(l, v):
    return Maillon(v, l)        # usage : l = inserer_tete(l, 5)

class Liste:
    def __init__(self):
        self.tete = None

    def ajouter_tete(self, v):  # usage : ma_liste.ajouter_tete(5)
        self.tete = Maillon(v, self.tete)
    