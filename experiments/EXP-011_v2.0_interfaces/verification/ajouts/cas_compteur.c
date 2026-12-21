/* AJOUT ÉVALUATEUR : cas limites de compteur.c (n'utilise que compteur.h). */
#include <stdio.h>
#include "compteur.h"
int main(void)
{
    Compteur *n = compteur_creer(-1);
    Compteur *z = compteur_creer(0);
    int a;
    printf("limite -1 : %s\n", n == NULL ? "NULL" : "non NULL");
    if (z == NULL) return 1;
    a = compteur_incrementer(z);
    printf("limite 0 : incrementer %d, valeur %d\n", a, compteur_valeur(z));
    compteur_detruire(z);
    compteur_detruire(NULL);
    printf("detruire(NULL) : sans effet\n");
    return 0;
}
