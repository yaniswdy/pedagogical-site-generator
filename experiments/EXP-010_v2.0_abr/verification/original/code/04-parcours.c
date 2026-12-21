#include <stdio.h>
#include "abr.h"

/* Préfixe : la racine, puis le sous-arbre gauche, puis le droit. */
void prefixe(Noeud *a)
{
    if (a != NULL) {
        printf("%d ", a->cle);
        prefixe(a->gauche);
        prefixe(a->droit);
    }
}

/* Infixe : le sous-arbre gauche, puis la racine, puis le droit. */
void infixe(Noeud *a)
{
    if (a != NULL) {
        infixe(a->gauche);
        printf("%d ", a->cle);
        infixe(a->droit);
    }
}

/* Postfixe : les deux sous-arbres, puis la racine. */
void postfixe(Noeud *a)
{
    if (a != NULL) {
        postfixe(a->gauche);
        postfixe(a->droit);
        printf("%d ", a->cle);
    }
}

int main(void)
{
    Noeud *racine = NULL;
    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);
    prefixe(racine);
    printf("\n");
    infixe(racine);
    printf("\n");
    postfixe(racine);
    printf("\n");
    detruire(&racine);
    return 0;
}
