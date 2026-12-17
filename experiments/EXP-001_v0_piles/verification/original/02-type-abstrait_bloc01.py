
class Pile:
    """Pile (LIFO) d'éléments quelconques, modifiée en place."""

    def __init__(self):
        """Crée une pile vide."""

    def est_vide(self):
        """Renvoie True si et seulement si la pile ne contient aucun élément."""

    def empiler(self, x):
        """Ajoute x au sommet de la pile.
        Après l'appel : self.sommet() == x et la pile n'est pas vide."""

    def depiler(self):
        """Retire l'élément du sommet et le renvoie.
        Précondition : la pile n'est pas vide (sinon PileVideError).
        Après p.empiler(x), l'appel p.depiler() renvoie x et remet p dans son état initial."""

    def sommet(self):
        """Renvoie l'élément du sommet SANS le retirer.
        Précondition : la pile n'est pas vide (sinon PileVideError)."""

    def __len__(self):
        """Renvoie le nombre d'éléments (opération pratique, hors TAD minimal)."""
