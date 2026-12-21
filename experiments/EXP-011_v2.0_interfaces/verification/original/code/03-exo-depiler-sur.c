#include <stdbool.h>
#include <stdio.h>
#include "pile.h"

/* Variante sans précondition : le cas « pile vide » est signalé par le
   résultat. Si la pile est vide, renvoie false et ne touche pas *resultat ;
   sinon dépile, range la valeur dans *resultat et renvoie true.
   Précondition restante : p et resultat ne sont pas NULL. */
bool pile_depiler_sur(Pile *p, int *resultat)
{
    if (pile_est_vide(p)) {
        return false;
    }
    *resultat = pile_depiler(p);    /* ici la précondition de pile_depiler est vraie */
    return true;
}

int main(void)
{
    Pile p;
    int x = -1;
    bool ok;
    pile_initialiser(&p);

    /* cas limite : pile vide, x doit rester à -1 */
    ok = pile_depiler_sur(&p, &x);  /* appel séparé du printf : l'ordre */
    printf("%d %d\n", ok, x);       /* d'évaluation des arguments n'est pas fixé */

    pile_empiler(&p, 5);
    ok = pile_depiler_sur(&p, &x);
    printf("%d %d\n", ok, x);

    /* de nouveau vide : refus, x garde la valeur 5 */
    ok = pile_depiler_sur(&p, &x);
    printf("%d %d\n", ok, x);
    return 0;
}
