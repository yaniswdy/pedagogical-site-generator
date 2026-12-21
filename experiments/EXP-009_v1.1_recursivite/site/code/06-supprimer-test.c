#include <stdio.h>
#include <stdlib.h>
#include "liste.h"

Maillon *supprimer(Maillon *l, int x)
{
    Maillon *reste;
    if (l == NULL)
        return NULL;
    reste = supprimer(l->suivant, x);
    if (l->valeur == x) {
        free(l);
        return reste;
    }
    l->suivant = reste;
    return l;
}

/* Outils du programme de test (les mêmes que dans les essais de la page). */
void test_suite(Maillon *l)
{
    if (l == NULL)
        return;
    printf(" %d", l->valeur);
    test_suite(l->suivant);
}

void test_afficher(Maillon *l)
{
    printf("liste :");
    test_suite(l);
    printf("\n");
}

void test_vider(Maillon *l)
{
    if (l == NULL)
        return;
    test_vider(l->suivant);
    free(l);
}

int main(void)
{
    Maillon *l = NULL;

    /* 2 -> 4 -> 1 -> 4, on supprime 4 */
    l = ajouter_tete(l, 4);
    l = ajouter_tete(l, 1);
    l = ajouter_tete(l, 4);
    l = ajouter_tete(l, 2);
    l = supprimer(l, 4);
    test_afficher(l);
    test_vider(l);

    /* 3 -> 7 -> 9, on supprime 8 (absent) */
    l = NULL;
    l = ajouter_tete(l, 9);
    l = ajouter_tete(l, 7);
    l = ajouter_tete(l, 3);
    l = supprimer(l, 8);
    test_afficher(l);
    test_vider(l);

    /* liste vide */
    l = NULL;
    l = supprimer(l, 1);
    test_afficher(l);

    /* 6 -> 6 -> 6, tout disparaît */
    l = NULL;
    l = ajouter_tete(l, 6);
    l = ajouter_tete(l, 6);
    l = ajouter_tete(l, 6);
    l = supprimer(l, 6);
    test_afficher(l);
    test_vider(l);
    return 0;
}
