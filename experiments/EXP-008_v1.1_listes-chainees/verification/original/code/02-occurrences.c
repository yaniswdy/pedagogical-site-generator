#include <stdio.h>
#include "liste.h"

int occurrences(Cellule *liste, int v)
{
    int n = 0;
    for (Cellule *p = liste; p != NULL; p = p->suivant) {
        if (p->valeur == v) {
            n++;
        }
    }
    return n;
}

int main(void)
{
    Cellule *liste = NULL;
    printf("%d\n", occurrences(liste, 4));   /* liste vide : 0 */
    inserer_tete(&liste, 4);
    inserer_tete(&liste, 1);
    inserer_tete(&liste, 4);
    inserer_tete(&liste, 4);
    afficher(liste);
    printf("%d\n", occurrences(liste, 4));   /* en tête, au milieu, en queue : 3 */
    printf("%d\n", occurrences(liste, 7));   /* absente : 0 */
    liberer(&liste);
    return 0;
}
