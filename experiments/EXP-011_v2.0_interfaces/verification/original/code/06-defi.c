#include <stdbool.h>
#include <stdio.h>
#include "pile.h"

bool pile_ramener(Pile *p, int v)
{
    Pile aux;
    bool trouve = false;
    pile_initialiser(&aux);
    /* 1. Dépiler jusqu'à trouver v (ou vider p) ; garder les autres dans aux. */
    while (!pile_est_vide(p) && !trouve) {
        int x = pile_depiler(p);
        if (x == v) {
            trouve = true;
        } else {
            pile_empiler(&aux, x);
        }
    }
    /* 2. Remettre les autres éléments dans leur ordre d'origine. */
    while (!pile_est_vide(&aux)) {
        pile_empiler(p, pile_depiler(&aux));
    }
    /* 3. Poser v au sommet : la place libérée à l'étape 1 garantit le succès. */
    if (trouve) {
        pile_empiler(p, v);
    }
    return trouve;
}

void afficher_et_vider(Pile *p)
{
    while (!pile_est_vide(p)) {
        printf("%d\n", pile_depiler(p));
    }
}

void essayer(Pile *p, int v)
{
    if (pile_ramener(p, v)) {
        printf("1\n");
    } else {
        printf("0\n");
    }
    printf("%d\n", pile_taille(p));
    afficher_et_vider(p);
}

/* Programme de test : les six cas du défi final, dans l'ordre.
   Pour chacun : le résultat (1 ou 0), la taille, puis le contenu du sommet au fond. */
int main(void)
{
    Pile p;

    /* cas 1 : pile vide */
    pile_initialiser(&p);
    essayer(&p, 4);

    /* cas 2 : valeur absente, fond 1 2 3 sommet */
    pile_initialiser(&p);
    pile_empiler(&p, 1);
    pile_empiler(&p, 2);
    pile_empiler(&p, 3);
    essayer(&p, 9);

    /* cas 3 : valeur au milieu, fond 1 2 3 4 sommet */
    pile_initialiser(&p);
    pile_empiler(&p, 1);
    pile_empiler(&p, 2);
    pile_empiler(&p, 3);
    pile_empiler(&p, 4);
    essayer(&p, 2);

    /* cas 4 : valeur déjà au sommet */
    pile_initialiser(&p);
    pile_empiler(&p, 5);
    pile_empiler(&p, 6);
    essayer(&p, 6);

    /* cas 5 : pile pleine, valeur au fond */
    pile_initialiser(&p);
    pile_empiler(&p, 1);
    pile_empiler(&p, 2);
    pile_empiler(&p, 3);
    pile_empiler(&p, 4);
    pile_empiler(&p, 5);
    pile_empiler(&p, 6);
    essayer(&p, 1);

    /* cas 6 : deux occurrences, fond 7 3 7 1 sommet : on ramène la plus haute */
    pile_initialiser(&p);
    pile_empiler(&p, 7);
    pile_empiler(&p, 3);
    pile_empiler(&p, 7);
    pile_empiler(&p, 1);
    essayer(&p, 7);
    return 0;
}
