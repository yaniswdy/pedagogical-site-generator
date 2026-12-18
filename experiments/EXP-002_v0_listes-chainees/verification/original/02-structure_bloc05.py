
class Maillon:
    def __init__(self, valeur, suivant=None):
        self.valeur = valeur      # la donnée stockée
        self.suivant = suivant    # référence vers le maillon suivant (ou None)

# En Python, toute variable est déjà une référence :
# une liste est simplement la référence vers son premier maillon (ou None).
        