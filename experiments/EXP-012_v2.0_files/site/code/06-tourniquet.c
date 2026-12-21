#include <stdio.h>
#include "file.h"

/* Ordonnancement en tourniquet : chaque tâche reçoit une unité de temps,
   puis repasse en queue si elle n'est pas terminée. */
int main(void)
{
    int reste[4] = {0, 3, 1, 2};   /* durée restante des tâches 1, 2 et 3 (case 0 inutilisée) */
    File f;
    initialiser(&f);
    for (int t = 1; t <= 3; t++) {
        enfiler(&f, t);            /* les tâches arrivent dans l'ordre 1, 2, 3 */
    }
    int instant = 0;
    while (!est_vide(&f)) {
        int t = premier(&f);
        defiler(&f);
        reste[t]--;                /* la tâche t travaille pendant une unité */
        instant++;
        if (reste[t] > 0) {
            enfiler(&f, t);        /* pas finie : elle repasse derrière les autres */
        } else {
            printf("tâche %d terminée à l'instant %d\n", t, instant);
        }
    }
    return 0;
}
