#include <stdio.h>
#include "compteur.h"

/* Les trois lignes acceptées du défi, compilées pour de vrai.
   Les trois autres (Compteur c; p->valeur = 5; sizeof(Compteur))
   sont rejetées par le compilateur : elles ne peuvent pas figurer ici. */
int main(void)
{
    Compteur *p = compteur_creer(2);
    if (p == NULL) {
        return 1;               /* ajouté : compteur_creer peut échouer */
    }
    Compteur *q = p;
    printf("%d\n", compteur_valeur(q));
    compteur_detruire(p);       /* p et q désignent le même compteur : un seul free */
    return 0;
}
