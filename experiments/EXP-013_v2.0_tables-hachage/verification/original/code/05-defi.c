#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

bool est_present(Table *t, int cle)
{
    int depart = hacher(cle);
    for (int k = 0; k < CAPACITE; k++) {
        int c = lire_case(t, (depart + k) % CAPACITE);
        if (c == cle) {
            return true;
        }
        if (c == VIDE) {
            return false;
        }
    }
    return false;
}

int main(void)
{
    Table t;
    /* Cas 1 : clé dans sa case */
    initialiser(&t);
    inserer(&t, 10);
    printf("%d\n", est_present(&t, 10));
    printf("%d\n", est_present(&t, 3));
    /* Cas 2 : après des collisions */
    initialiser(&t);
    inserer(&t, 10);
    inserer(&t, 17);
    inserer(&t, 24);
    printf("%d\n", est_present(&t, 24));
    printf("%d\n", est_present(&t, 31));
    /* Cas 3 : derrière une case SUPPRIME */
    initialiser(&t);
    inserer(&t, 10);
    inserer(&t, 17);
    inserer(&t, 24);
    supprimer(&t, 17);
    printf("%d\n", est_present(&t, 24));
    printf("%d\n", est_present(&t, 17));
    /* Cas 4 : retour au début du tableau */
    initialiser(&t);
    inserer(&t, 6);
    inserer(&t, 13);
    printf("%d\n", est_present(&t, 13));
    printf("%d\n", est_present(&t, 20));
    /* Cas 5 : table pleine, aucune case VIDE */
    initialiser(&t);
    for (int c = 0; c < CAPACITE; c++) {
        inserer(&t, c);
    }
    printf("%d\n", est_present(&t, 7));
    printf("%d\n", est_present(&t, 6));
    return 0;
}
