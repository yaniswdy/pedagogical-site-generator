#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int nombre_sondages(Table *t, int cle)
{
    int depart = hacher(cle);
    int k = 0;
    while (k < CAPACITE) {
        int c = lire_case(t, (depart + k) % CAPACITE);
        k++;
        if (c == cle || c == VIDE) {
            return k;
        }
    }
    return k;
}

int main(void)
{
    Table t;
    /* Cas 1 : table vide */
    initialiser(&t);
    printf("%d\n", nombre_sondages(&t, 5));
    /* Cas 2 : collisions */
    initialiser(&t);
    inserer(&t, 10);
    inserer(&t, 17);
    inserer(&t, 24);
    printf("%d\n", nombre_sondages(&t, 10));
    printf("%d\n", nombre_sondages(&t, 24));
    printf("%d\n", nombre_sondages(&t, 31));
    /* Cas 3 : retour au début */
    initialiser(&t);
    inserer(&t, 6);
    inserer(&t, 13);
    printf("%d\n", nombre_sondages(&t, 13));
    printf("%d\n", nombre_sondages(&t, 20));
    /* Cas 4 : case SUPPRIME */
    initialiser(&t);
    inserer(&t, 10);
    inserer(&t, 17);
    inserer(&t, 24);
    supprimer(&t, 17);
    printf("%d\n", nombre_sondages(&t, 24));
    printf("%d\n", nombre_sondages(&t, 17));
    /* Cas 5 : table pleine */
    initialiser(&t);
    for (int c = 0; c < CAPACITE; c++) {
        inserer(&t, c);
    }
    printf("%d\n", nombre_sondages(&t, 7));
    printf("%d\n", nombre_sondages(&t, 3));
    return 0;
}
