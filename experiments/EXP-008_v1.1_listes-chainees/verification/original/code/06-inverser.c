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

int main(void)
{
    Cellule *a = NULL;
    a = inverser(a);
    afficher(a);

    Cellule *b = NULL;
    inserer_tete(&b, 7);
    b = inverser(b);
    afficher(b);
    liberer(&b);

    Cellule *c = NULL;
    inserer_tete(&c, 4);
    inserer_tete(&c, 3);
    inserer_tete(&c, 2);
    inserer_tete(&c, 1);
    c = inverser(c);
    afficher(c);
    liberer(&c);
    return 0;
}
