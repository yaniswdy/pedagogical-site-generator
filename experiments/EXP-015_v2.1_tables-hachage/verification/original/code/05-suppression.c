#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int main(void)
{
    Table t;
    initialiser(&t);
    inserer(&t, 10, 100);   /* case 3 */
    inserer(&t, 17, 170);   /* case 4 */
    inserer(&t, 4, 40);     /* case 5 */
    supprimer(&t, 17);      /* case 4 : OCCUPE devient SUPPRIME */
    printf("%d\n", chercher(&t, 4));    /* la recherche franchit la pierre tombale */
    printf("%d\n", sondages(&t, 4));    /* cases 4 et 5 */
    inserer(&t, 24, 240);   /* hacher(24) = 3 : réutilise la case 4 */
    printf("%d\n", t.nb);
    printf("%d\n", sondages(&t, 24));   /* cases 3 et 4 */
    return 0;
}
