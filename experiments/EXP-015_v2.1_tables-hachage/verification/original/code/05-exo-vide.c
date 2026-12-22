#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int main(void)
{
    Table t;
    initialiser(&t);
    inserer(&t, 3, 30);     /* case 3 */
    inserer(&t, 10, 100);   /* hacher(10) = 3 : case 4 */
    inserer(&t, 17, 170);   /* hacher(17) = 3 : case 5 */
    printf("%d\n", chercher(&t, 17));   /* 170 : la table est cohérente */

    /* Suppression naïve de 10 : on remet la case à VIDE au lieu de SUPPRIME. */
    t.etats[4] = VIDE;
    t.nb--;
    printf("%d\n", chercher(&t, 17));   /* -1 : la recherche s'arrête en case 4 */
    return 0;
}
