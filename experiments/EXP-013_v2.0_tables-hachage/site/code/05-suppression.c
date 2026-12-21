#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int main(void)
{
    Table t;
    initialiser(&t);
    inserer(&t, 10);    /* case 3 */
    inserer(&t, 17);    /* case 4 */
    inserer(&t, 24);    /* case 5 */
    supprimer(&t, 17);  /* la case 4 devient SUPPRIME, pas VIDE */
    printf("%d\n", chercher(&t, 24));   /* la recherche franchit la case 4 */
    printf("%d\n", lire_case(&t, 4));
    inserer(&t, 31);    /* hacher(31) = 3 : la case 4 est réutilisée */
    printf("%d\n", lire_case(&t, 4));
    printf("%d\n", t.taille);
    return 0;
}
