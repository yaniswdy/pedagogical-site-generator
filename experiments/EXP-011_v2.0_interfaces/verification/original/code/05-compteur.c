#include <stdio.h>
#include "compteur.h"

int main(void)
{
    int i;
    Compteur *c = compteur_creer(3);    /* le module alloue, le client reçoit un pointeur */
    if (c == NULL) {
        printf("creation impossible\n");
        return 1;
    }
    for (i = 0; i < 5; i++) {
        if (!compteur_incrementer(c)) {
            printf("limite atteinte\n");
        }
    }
    printf("valeur : %d\n", compteur_valeur(c));
    compteur_detruire(c);               /* le client rend ce qu'il a reçu */
    c = NULL;                           /* évite de réutiliser un pointeur libéré */
    return 0;
}
