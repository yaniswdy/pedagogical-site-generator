#include <stdio.h>
#include "pile.h"

int transferer(Pile *source, Pile *destination)
{
    int n = 0;
    while (!pile_est_vide(source) && !pile_est_pleine(destination)) {
        pile_empiler(destination, pile_depiler(source));
        n++;
    }
    return n;
}

/* Inverse l'ordre des éléments de p, par l'interface seulement.
   Trois transferts : chacun inverse l'ordre, donc le résultat est inversé.
   Les deux piles auxiliaires ont la même capacité que p : aucun transfert
   ne s'arrête avant d'avoir vidé sa source. */
void pile_inverser(Pile *p)
{
    Pile aux1;
    Pile aux2;
    pile_initialiser(&aux1);
    pile_initialiser(&aux2);
    transferer(p, &aux1);
    transferer(&aux1, &aux2);
    transferer(&aux2, p);
}

void afficher_et_vider(Pile *p)
{
    while (!pile_est_vide(p)) {
        printf("%d ", pile_depiler(p));
    }
    printf("| taille %d\n", pile_taille(p));
}

int main(void)
{
    Pile p;

    /* cas limite : pile vide */
    pile_initialiser(&p);
    pile_inverser(&p);
    afficher_et_vider(&p);

    /* cas limite : un seul élément */
    pile_empiler(&p, 8);
    pile_inverser(&p);
    afficher_et_vider(&p);

    /* fond 1 2 3 sommet : après inversion, le sommet est 1 */
    pile_empiler(&p, 1);
    pile_empiler(&p, 2);
    pile_empiler(&p, 3);
    pile_inverser(&p);
    afficher_et_vider(&p);
    return 0;
}
