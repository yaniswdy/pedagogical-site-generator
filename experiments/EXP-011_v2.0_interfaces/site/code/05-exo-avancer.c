#include <stdio.h>
#include "compteur.h"

/* Incrémente c au plus n fois ; s'arrête à la limite.
   Renvoie le nombre d'incrémentations réussies (0 si n <= 0).
   Code client : n'utilise que compteur.h. */
int compteur_avancer(Compteur *c, int n)
{
    int faits = 0;
    while (faits < n && compteur_incrementer(c)) {
        faits++;
    }
    return faits;
}

int main(void)
{
    Compteur *c = compteur_creer(5);
    if (c == NULL) {
        return 1;
    }
    printf("%d\n", compteur_avancer(c, 2));     /* 2 : la limite est loin */
    printf("%d\n", compteur_avancer(c, 10));    /* 3 : bloqué à la limite 5 */
    printf("%d\n", compteur_avancer(c, 1));     /* 0 : déjà à la limite */
    printf("%d\n", compteur_avancer(c, -4));    /* 0 : n négatif */
    printf("valeur : %d\n", compteur_valeur(c));
    compteur_detruire(c);
    return 0;
}
