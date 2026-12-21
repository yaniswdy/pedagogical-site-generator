#include <stdio.h>
#include "pile.h"

int pile_somme_en_vidant(Pile *p)
{
    int somme = 0;
    while (!pile_est_vide(p)) {
        somme += pile_depiler(p);
    }
    return somme;
}

/* Programme de test : les trois cas du défi, dans l'ordre. */
int main(void)
{
    Pile p;

    /* cas 1 : pile vide */
    pile_initialiser(&p);
    printf("%d\n", pile_somme_en_vidant(&p));
    printf("%d\n", pile_taille(&p));

    /* cas 2 : 4, 7, 2 */
    pile_initialiser(&p);
    pile_empiler(&p, 4);
    pile_empiler(&p, 7);
    pile_empiler(&p, 2);
    printf("%d\n", pile_somme_en_vidant(&p));
    printf("%d\n", pile_taille(&p));

    /* cas 3 : pile pleine, 1 à 6 */
    pile_initialiser(&p);
    pile_empiler(&p, 1);
    pile_empiler(&p, 2);
    pile_empiler(&p, 3);
    pile_empiler(&p, 4);
    pile_empiler(&p, 5);
    pile_empiler(&p, 6);
    printf("%d\n", pile_somme_en_vidant(&p));
    printf("%d\n", pile_taille(&p));
    return 0;
}
