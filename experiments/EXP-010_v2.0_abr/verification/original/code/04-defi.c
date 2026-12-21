#include <stdio.h>
#include "abr.h"

int nb_feuilles(Noeud *a)
{
    if (a == NULL) {
        return 0;
    }
    if (a->gauche == NULL && a->droit == NULL) {
        return 1;
    }
    return nb_feuilles(a->gauche) + nb_feuilles(a->droit);
}

/* Programme de test : les mêmes cas que le défi. */
int main(void)
{
    /* arbre vide */
    Noeud *r1 = NULL;
    printf("%d\n", nb_feuilles(r1));

    /* un seul nœud */
    Noeud *r2 = NULL;
    inserer(&r2, 5);
    printf("%d\n", nb_feuilles(r2));
    detruire(&r2);

    /* l'arbre du cours */
    Noeud *r3 = NULL;
    inserer(&r3, 8);
    inserer(&r3, 3);
    inserer(&r3, 10);
    inserer(&r3, 1);
    inserer(&r3, 6);
    inserer(&r3, 14);
    inserer(&r3, 4);
    inserer(&r3, 7);
    inserer(&r3, 13);
    printf("%d\n", nb_feuilles(r3));
    detruire(&r3);

    /* peigne : 1, 2, 3, 4 */
    Noeud *r4 = NULL;
    inserer(&r4, 1);
    inserer(&r4, 2);
    inserer(&r4, 3);
    inserer(&r4, 4);
    printf("%d\n", nb_feuilles(r4));
    detruire(&r4);
    return 0;
}
