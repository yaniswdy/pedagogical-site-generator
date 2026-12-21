#include <stdlib.h>
#include "liste.h"

/* Libère toutes les cellules ; renvoie NULL, la nouvelle valeur de la liste. */
Cellule *vider(Cellule *liste)
{
    while (liste != NULL) {
        Cellule *suite = liste->suivant;  /* lire la suite AVANT free */
        free(liste);
        liste = suite;
    }
    return NULL;
}

int main(void)
{
    Cellule *liste = NULL;
    inserer_tete(&liste, 8);
    inserer_tete(&liste, 5);
    inserer_tete(&liste, 3);
    afficher(liste);
    liste = vider(liste);       /* sans « liste = », liste resterait pendante */
    afficher(liste);
    return 0;
}
