#include <stdio.h>
#include "hachage.h"

int main(void)
{
    TableChainee t;
    if (!tc_creer(&t, 3)) {
        return 1;
    }
    for (int cle = 1; cle <= 9; cle++) {
        tc_inserer(&t, cle, 10 * cle);
    }
    /* facteur de charge : 9 / 3 = 3 couples par alvéole en moyenne */
    printf("avant : nb = %d, taille = %d, plus longue liste = %d\n",
           t.nb, t.taille, tc_longueur_max(&t));

    if (!tc_redimensionner(&t, 7)) {     /* 7 : premier nombre premier après 2 * 3 */
        tc_detruire(&t);
        return 1;
    }
    /* facteur de charge : 9 / 7, environ 1,3 */
    printf("apres : nb = %d, taille = %d, plus longue liste = %d\n",
           t.nb, t.taille, tc_longueur_max(&t));
    printf("chercher(8) = %d\n", tc_chercher(&t, 8));

    tc_detruire(&t);
    return 0;
}
