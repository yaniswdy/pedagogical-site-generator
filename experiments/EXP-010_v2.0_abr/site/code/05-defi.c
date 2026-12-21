#include <stdio.h>
#include <stdlib.h>
#include "abr.h"

Noeud *supprimer_min(Noeud *a)
{
    if (a == NULL) {
        return NULL;
    }
    if (a->gauche == NULL) {
        Noeud *d = a->droit;
        free(a);
        return d;
    }
    a->gauche = supprimer_min(a->gauche);
    return a;
}

/* Programme de test : les mêmes cas que le défi. */
int main(void)
{
    /* arbre vide */
    Noeud *r1 = NULL;
    r1 = supprimer_min(r1);
    printf("%d\n", r1 == NULL);

    /* l'arbre du cours : le minimum 1 est une feuille */
    Noeud *r2 = NULL;
    inserer(&r2, 8);
    inserer(&r2, 3);
    inserer(&r2, 10);
    inserer(&r2, 1);
    inserer(&r2, 6);
    inserer(&r2, 14);
    inserer(&r2, 4);
    inserer(&r2, 7);
    inserer(&r2, 13);
    r2 = supprimer_min(r2);
    printf("%d\n", minimum(r2));
    printf("%d\n", taille(r2));
    detruire(&r2);

    /* la racine est le minimum : 5, 9, 7 */
    Noeud *r3 = NULL;
    inserer(&r3, 5);
    inserer(&r3, 9);
    inserer(&r3, 7);
    r3 = supprimer_min(r3);
    printf("%d\n", r3->cle);
    printf("%d\n", minimum(r3));
    printf("%d\n", taille(r3));
    detruire(&r3);
    return 0;
}
