#include <stdio.h>
#include "pile.h"

/* Renvoie le nombre d'occurrences de v dans p.
   Postcondition : p contient les mêmes éléments, dans le même ordre. */
int pile_compter(Pile *p, int v)
{
    Pile aux;
    int n = 0;
    pile_initialiser(&aux);
    while (!pile_est_vide(p)) {
        int x = pile_depiler(p);
        if (x == v) {
            n++;
        }
        pile_empiler(&aux, x);
    }
    while (!pile_est_vide(&aux)) {
        pile_empiler(p, pile_depiler(&aux));
    }
    return n;
}

void afficher_et_vider(Pile *p)
{
    while (!pile_est_vide(p)) {
        printf("%d\n", pile_depiler(p));
    }
}

/* Programme de test : les trois cas du défi, dans l'ordre.
   Pour chacun : le résultat, la taille, puis le contenu du sommet au fond. */
int main(void)
{
    Pile p;

    /* cas 1 : pile vide */
    pile_initialiser(&p);
    printf("%d\n", pile_compter(&p, 5));
    printf("%d\n", pile_taille(&p));
    afficher_et_vider(&p);

    /* cas 2 : fond 5 2 5 9 sommet, on compte 5 */
    pile_initialiser(&p);
    pile_empiler(&p, 5);
    pile_empiler(&p, 2);
    pile_empiler(&p, 5);
    pile_empiler(&p, 9);
    printf("%d\n", pile_compter(&p, 5));
    printf("%d\n", pile_taille(&p));
    afficher_et_vider(&p);

    /* cas 3 : pile pleine 1 à 6, valeur absente */
    pile_initialiser(&p);
    pile_empiler(&p, 1);
    pile_empiler(&p, 2);
    pile_empiler(&p, 3);
    pile_empiler(&p, 4);
    pile_empiler(&p, 5);
    pile_empiler(&p, 6);
    printf("%d\n", pile_compter(&p, 7));
    printf("%d\n", pile_taille(&p));
    afficher_et_vider(&p);
    return 0;
}
