#include <stdio.h>
#include "file.h"

/* Affiche la file de la tête à la queue, sans la modifier.
   Cette fonction lit les champs : elle appartient à l'implémentation. */
void afficher(File *f)
{
    for (int i = 0; i < f->taille; i++) {
        printf("%d ", f->donnees[(f->tete + i) % CAPACITE]);
    }
    printf("\n");
}

int main(void)
{
    File f;
    initialiser(&f);
    afficher(&f);                      /* file vide : ligne vide */
    for (int i = 1; i <= 8; i++) {
        enfiler(&f, i);
    }
    for (int i = 0; i < 5; i++) {
        defiler(&f);                   /* restent 6 7 8, tête en 5 */
    }
    enfiler(&f, 9);                    /* case 0 */
    enfiler(&f, 10);                   /* case 1 */
    afficher(&f);                      /* 6 7 8 9 10 */
    return 0;
}
