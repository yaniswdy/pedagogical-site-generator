#include <stdio.h>
#include <stdlib.h>
#include "abr.h"

Noeud *ajouter(Noeud *a, int cle)
{
    if (a == NULL) {
        Noeud *n = malloc(sizeof(Noeud));
        if (n == NULL) {
            return NULL;        /* a valait NULL : l'arbre (vide) est inchangé */
        }
        n->cle = cle;
        n->gauche = NULL;
        n->droit = NULL;
        return n;
    }
    if (cle < a->cle) {
        a->gauche = ajouter(a->gauche, cle);
    }
    if (cle > a->cle) {
        a->droit = ajouter(a->droit, cle);
    }
    return a;
}

/* Programme de test : les mêmes cas que le défi. */
int main(void)
{
    /* un seul nœud */
    Noeud *r1 = NULL;
    r1 = ajouter(r1, 5);
    printf("%d\n", r1->cle);
    printf("%d\n", taille(r1));
    detruire(&r1);

    /* forme de l'arbre : 8, 3, 10, 6 */
    Noeud *r2 = NULL;
    r2 = ajouter(r2, 8);
    r2 = ajouter(r2, 3);
    r2 = ajouter(r2, 10);
    r2 = ajouter(r2, 6);
    printf("%d\n", r2->gauche->droit->cle);
    printf("%d\n", r2->droit->cle);
    printf("%d\n", taille(r2));
    detruire(&r2);

    /* doublons : 8, 3, 8, 3 */
    Noeud *r3 = NULL;
    r3 = ajouter(r3, 8);
    r3 = ajouter(r3, 3);
    r3 = ajouter(r3, 8);
    r3 = ajouter(r3, 3);
    printf("%d\n", taille(r3));
    printf("%d\n", hauteur(r3));
    detruire(&r3);
    return 0;
}
