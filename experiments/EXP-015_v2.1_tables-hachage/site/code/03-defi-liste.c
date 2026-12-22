#include <stdio.h>
#include <stdlib.h>
#include "hachage.h"

int valeur_dans_liste(Maillon *tete, int cle)
{
    Maillon *m = tete;            /* m parcourt la liste sans modifier tete */
    while (m != NULL) {           /* liste vide : on n'entre pas dans la boucle */
        if (m->cle == cle) {
            return m->valeur;     /* première occurrence : les clés sont uniques */
        }
        m = m->suivant;
    }
    return ABSENT;                /* fin de liste atteinte sans trouver cle */
}

int main(void)
{
    /* Liste 3 -> 10 -> 17 -> NULL, comme une alvéole de la case 3 pour TAILLE 7.
       Test : on suppose les allocations réussies. */
    Maillon *a = malloc(sizeof(Maillon));
    Maillon *b = malloc(sizeof(Maillon));
    Maillon *c = malloc(sizeof(Maillon));
    a->cle = 3;
    a->valeur = 30;
    a->suivant = b;
    b->cle = 10;
    b->valeur = 100;
    b->suivant = c;
    c->cle = 17;
    c->valeur = 170;
    c->suivant = NULL;
    printf("%d\n", valeur_dans_liste(a, 3));      /* en tête */
    printf("%d\n", valeur_dans_liste(a, 17));     /* dernier maillon */
    printf("%d\n", valeur_dans_liste(a, 24));     /* absente */
    printf("%d\n", valeur_dans_liste(NULL, 3));   /* liste vide */
    free(c);
    free(b);
    free(a);
    return 0;
}
