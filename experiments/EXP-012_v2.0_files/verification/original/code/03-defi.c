#include <stdio.h>
#include "file.h"

int indice_dernier(File *f)
{
    return (f->tete + f->taille - 1) % CAPACITE;
}

int main(void)
{
    File f;

    /* cas 1 : un seul élément, il est à la fois premier et dernier */
    initialiser(&f);
    enfiler(&f, 4);
    printf("%d\n", indice_dernier(&f));   /* 0 */

    /* cas 2 : plusieurs éléments, sans tour du tableau */
    initialiser(&f);
    enfiler(&f, 3);
    enfiler(&f, 5);
    enfiler(&f, 9);
    printf("%d\n", indice_dernier(&f));   /* 2 */

    /* cas 3 : la file fait le tour, le dernier est dans la case 1 */
    initialiser(&f);
    for (int i = 1; i <= 8; i++) {
        enfiler(&f, i);
    }
    for (int i = 0; i < 6; i++) {
        defiler(&f);
    }
    enfiler(&f, 9);
    enfiler(&f, 10);
    printf("%d\n", indice_dernier(&f));   /* 1 */
    printf("%d\n", f.donnees[indice_dernier(&f)]);   /* 10 : la valeur du dernier */
    return 0;
}
