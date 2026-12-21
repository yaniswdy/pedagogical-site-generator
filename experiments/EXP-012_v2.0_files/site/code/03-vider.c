#include <stdio.h>
#include "file.h"

void vider(File *f)
{
    f->taille = 0;   /* plus aucune case n'est occupée ; les valeurs restent mais ne seront plus lues */
}

int main(void)
{
    File f;
    initialiser(&f);
    enfiler(&f, 3);
    enfiler(&f, 6);
    enfiler(&f, 9);
    vider(&f);
    printf("%d\n", est_vide(&f));      /* 1 */
    enfiler(&f, 5);
    printf("%d\n", premier(&f));       /* 5 : l'ancien 3 n'est plus visible */
    printf("%d\n", longueur(&f));      /* 1 */
    return 0;
}
