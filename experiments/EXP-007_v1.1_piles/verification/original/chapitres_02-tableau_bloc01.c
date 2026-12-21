#define CAPACITE 6

typedef struct {
    int donnees[CAPACITE]; /* donnees[0] est le fond de la pile */
    int taille;            /* nombre d'éléments ; le sommet est donnees[taille - 1] */
} Pile;