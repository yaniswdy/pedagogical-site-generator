#include "liste.h"

Cellule *inverser(Cellule *liste)
{
    Cellule *prec = NULL;       /* la partie déjà inversée */
    Cellule *courant = liste;   /* la partie qui reste à traiter */
    while (courant != NULL) {
        Cellule *suite = courant->suivant;  /* 1. mémoriser la suite */
        courant->suivant = prec;            /* 2. retourner le lien */
        prec = courant;                     /* 3. avancer les deux curseurs */
        courant = suite;
    }
    return prec;                /* l'ancienne dernière cellule */
}