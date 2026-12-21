#include <stdio.h>
#include "file.h"

int main(void)
{
    FileChainee f;
    fc_initialiser(&f);            /* tete = queue = NULL */
    fc_enfiler(&f, 7);             /* un seul maillon : tete et queue le désignent */
    fc_enfiler(&f, 3);
    fc_enfiler(&f, 5);             /* 7 -> 3 -> 5 */
    fc_defiler(&f);                /* le maillon de 7 est libéré */
    printf("%d\n", fc_premier(&f));    /* 3 */
    printf("%d\n", f.taille);          /* 2 */
    fc_vider(&f);                  /* libère les maillons restants */
    printf("%d\n", fc_est_vide(&f));   /* 1 */
    return 0;
}
