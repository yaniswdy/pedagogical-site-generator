#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int main(void)
{
    Table t;
    initialiser(&t);
    inserer(&t, 3, 30);     /* case 3 */
    inserer(&t, 10, 100);   /* case 4 */
    inserer(&t, 17, 170);   /* case 5 */
    supprimer(&t, 10);      /* case 4 : SUPPRIME */
    printf("%d\n", chercher(&t, 17));
    printf("%d\n", sondages(&t, 17));   /* cases 3, 4 (pierre tombale) et 5 */
    return 0;
}
