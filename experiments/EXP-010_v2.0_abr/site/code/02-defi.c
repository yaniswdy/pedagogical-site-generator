#include <stdio.h>
#include <stdbool.h>
#include "abr.h"

bool appartient(Noeud *a, int cle)
{
    if (a == NULL) {
        return false;
    }
    if (cle == a->cle) {
        return true;
    }
    if (cle < a->cle) {
        return appartient(a->gauche, cle);
    }
    return appartient(a->droit, cle);
}

/* Programme de test : les mêmes cas que le défi. */
int main(void)
{
    /* arbre vide */
    Noeud *vide = NULL;
    printf("%d\n", appartient(vide, 5));

    Noeud *racine = NULL;
    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);
    inserer(&racine, 4);
    inserer(&racine, 7);
    inserer(&racine, 13);
    /* clés présentes : racine, feuille au fond à droite, minimum */
    printf("%d\n", appartient(racine, 8));
    printf("%d\n", appartient(racine, 13));
    printf("%d\n", appartient(racine, 1));
    /* clés absentes : entre deux clés, au-delà du maximum, sous le minimum */
    printf("%d\n", appartient(racine, 5));
    printf("%d\n", appartient(racine, 15));
    printf("%d\n", appartient(racine, 0));
    detruire(&racine);
    return 0;
}
