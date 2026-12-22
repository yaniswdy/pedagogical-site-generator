#include <stdio.h>
#include "hachage.h"

int main(void)
{
    TableChainee t;
    if (!tc_creer(&t, 5)) {               /* 5 alvéoles, toutes vides */
        return 1;
    }
    tc_inserer(&t, 12, 120);              /* 12 % 5 = 2 */
    tc_inserer(&t, 7, 70);                /*  7 % 5 = 2 : en tête de l'alvéole 2 */
    tc_inserer(&t, 3, 30);                /*  3 % 5 = 3 */
    tc_inserer(&t, 22, 220);              /* 22 % 5 = 2 : alvéole 2 = 22, 7, 12 */
    tc_inserer(&t, 8, 80);                /*  8 % 5 = 3 : alvéole 3 = 8, 3 */

    printf("chercher(7) = %d\n", tc_chercher(&t, 7));
    printf("chercher(22) = %d\n", tc_chercher(&t, 22));
    printf("chercher(5) = %d\n", tc_chercher(&t, 5));       /* alvéole 0 vide : ABSENT */
    printf("plus longue liste : %d\n", tc_longueur_max(&t));

    tc_supprimer(&t, 7);                  /* maillon du milieu de l'alvéole 2 */
    printf("chercher(7) = %d\n", tc_chercher(&t, 7));
    printf("nb = %d, plus longue liste : %d\n", t.nb, tc_longueur_max(&t));

    tc_detruire(&t);                      /* libère tous les maillons et le tableau */
    return 0;
}
