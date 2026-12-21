#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include "file.h"

bool retirer_en_tete(FileChainee *f)
{
    if (f->tete == NULL) {
        return false;
    }
    Maillon *ancien = f->tete;
    f->tete = ancien->suivant;
    if (f->tete == NULL) {
        f->queue = NULL;
    }
    free(ancien);
    f->taille--;
    return true;
}

int main(void)
{
    FileChainee f;
    bool r;

    /* cas 1 : deux éléments, il en reste un */
    fc_initialiser(&f);
    fc_enfiler(&f, 1);
    fc_enfiler(&f, 2);
    r = retirer_en_tete(&f);
    printf("%d %d %d\n", r, fc_premier(&f), f.taille);   /* 1 2 1 */
    fc_vider(&f);

    /* cas 2 : la file devient vide, puis on enfile à nouveau */
    fc_initialiser(&f);
    fc_enfiler(&f, 5);
    r = retirer_en_tete(&f);
    fc_enfiler(&f, 6);
    printf("%d %d %d\n", r, fc_premier(&f), f.taille);   /* 1 6 1 */
    fc_vider(&f);

    /* cas 3 : file vide, rien à retirer */
    fc_initialiser(&f);
    r = retirer_en_tete(&f);
    printf("%d %d\n", r, f.taille);                      /* 0 0 */
    return 0;
}
