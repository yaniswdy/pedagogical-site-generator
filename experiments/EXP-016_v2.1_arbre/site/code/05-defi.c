#include <stdio.h>
#include "arbre.h"

/* Précondition : a != NULL (un arbre vide n'a pas de minimum). */
int minimum(Noeud *a)
{
    while (a->gauche != NULL) {
        a = a->gauche;              /* tout ce qui est plus petit est à gauche */
    }
    return a->valeur;               /* plus de fils gauche : c'est le minimum */
}

int main(void)
{
    Noeud *a = NULL;
    inserer(&a, 5);
    printf("seul : %d\n", minimum(a));
    liberer_arbre(a);

    Noeud *b = NULL;
    inserer(&b, 8);
    inserer(&b, 3);
    inserer(&b, 10);
    inserer(&b, 1);
    inserer(&b, 6);
    inserer(&b, 14);
    printf("exemple : %d\n", minimum(b));
    liberer_arbre(b);

    Noeud *c = NULL;
    inserer(&c, 4);
    inserer(&c, 9);
    inserer(&c, 6);
    printf("racine minimale : %d\n", minimum(c));
    liberer_arbre(c);

    Noeud *d = NULL;
    inserer(&d, 5);
    inserer(&d, 2);
    inserer(&d, 3);
    printf("minimum non feuille : %d\n", minimum(d));
    liberer_arbre(d);
    return 0;
}
