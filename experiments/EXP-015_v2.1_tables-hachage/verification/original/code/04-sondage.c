#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int main(void)
{
    Table t;
    initialiser(&t);
    inserer(&t, 10, 100);   /* hacher(10) = 3 : case 3 libre */
    inserer(&t, 17, 170);   /* hacher(17) = 3 : occupée, on essaie 4 */
    inserer(&t, 4, 40);     /* hacher(4) = 4 : occupée par 17, on essaie 5 */
    printf("%d\n", chercher(&t, 4));    /* trouvée en case 5 */
    printf("%d\n", sondages(&t, 4));    /* cases 4 et 5 examinées */
    printf("%d\n", chercher(&t, 24));   /* hacher(24) = 3 ; 3, 4, 5 occupées, 6 VIDE */
    printf("%d\n", sondages(&t, 24));   /* cases 3, 4, 5 et 6 examinées */
    return 0;
}
