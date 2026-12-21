typedef struct {
    int donnees[CAPACITE]; /* donnees[0] est le fond, donnees[nb - 1] le sommet */
    int nb;                /* nombre d'éléments : 0 <= nb <= CAPACITE */
} Pile;