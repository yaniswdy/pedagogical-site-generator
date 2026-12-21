#include <stdio.h>
#include <stdbool.h>
#include <stdlib.h>
#include "abr.h"

/* Vrai si toutes les clés de a sont strictement entre min et max
   et si chaque sous-arbre respecte la même règle, avec des bornes resserrées. */
bool est_abr(Noeud *a, int min, int max)
{
    if (a == NULL) {
        return true;
    }
    if (a->cle <= min || a->cle >= max) {
        return false;
    }
    return est_abr(a->gauche, min, a->cle) && est_abr(a->droit, a->cle, max);
}

/* Fabrique un nœud déjà relié : sert à construire des arbres qui ne sont pas des ABR.
   Pour ce test, on ne vérifie pas le retour de malloc. */
Noeud *creer(int cle, Noeud *g, Noeud *d)
{
    Noeud *n = malloc(sizeof(Noeud));
    n->cle = cle;
    n->gauche = g;
    n->droit = d;
    return n;
}

/* Programme de test : les mêmes cas que le défi. */
int main(void)
{
    /* arbre vide */
    printf("%d\n", est_abr(NULL, -1000, 1000));

    /* un ABR construit par inserer */
    Noeud *r = NULL;
    inserer(&r, 8);
    inserer(&r, 3);
    inserer(&r, 10);
    inserer(&r, 1);
    inserer(&r, 6);
    inserer(&r, 14);
    printf("%d\n", est_abr(r, -1000, 1000));
    detruire(&r);

    /* piège : 9 est sous 3, donc dans le sous-arbre gauche de 8 */
    Noeud *f1 = creer(1, NULL, NULL);
    Noeud *f9 = creer(9, NULL, NULL);
    Noeud *g = creer(3, f1, f9);
    Noeud *d = creer(10, NULL, NULL);
    Noeud *a = creer(8, g, d);
    printf("%d\n", est_abr(a, -1000, 1000));
    detruire(&a);

    /* doublon : 5 sous 5 */
    Noeud *x = creer(5, NULL, NULL);
    Noeud *b = creer(5, x, NULL);
    printf("%d\n", est_abr(b, -1000, 1000));
    detruire(&b);

    /* enfant direct mal placé : 12 à gauche de 8 */
    Noeud *y = creer(12, NULL, NULL);
    Noeud *c = creer(8, y, NULL);
    printf("%d\n", est_abr(c, -1000, 1000));
    detruire(&c);
    return 0;
}
