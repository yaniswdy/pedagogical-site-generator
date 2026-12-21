#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int main(void)
{
    Table t;
    initialiser(&t);
    inserer(&t, 10);    /* hacher(10) = 3 : case 3 libre */
    inserer(&t, 17);    /* hacher(17) = 3 : case 3 prise, case 4 */
    inserer(&t, 24);    /* hacher(24) = 3 : cases 3 et 4 prises, case 5 */
    inserer(&t, 6);     /* hacher(6) = 6 : case 6 libre */
    inserer(&t, 13);    /* hacher(13) = 6 : case 6 prise, retour en case 0 */
    printf("%d\n", chercher(&t, 24));
    printf("%d\n", chercher(&t, 31));
    printf("%d\n", t.taille);
    return 0;
}
