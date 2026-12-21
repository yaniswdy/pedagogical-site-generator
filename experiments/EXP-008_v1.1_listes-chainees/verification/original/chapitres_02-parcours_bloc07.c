#include "liste.h"

int somme(Cellule *liste)
{
    int s = 0;
    Cellule *p = liste;
    while (p != NULL) {
        s += p->valeur;
        p = p->suivant;
    }
    return s;
}