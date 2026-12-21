/* AJOUT ÉVALUATEUR (Q1) : réponse fausse plausible au défi final, acceptée par la page.
   La borne inférieure n'est pas resserrée à droite. Les 5 cas du défi passent ; un arbre faux simple est accepté. */
#include <stdio.h>
#include <stdbool.h>
#include <stdlib.h>
#include "abr.h"
bool est_abr(Noeud *a, int min, int max)
{
    if (a == NULL) {
        return true;
    }
    if (a->cle <= min || a->cle >= max) {
        return false;
    }
    return est_abr(a->gauche, min, a->cle) && est_abr(a->droit, min, max);
}
static Noeud *creer(int cle, Noeud *g, Noeud *d) { Noeud *n = malloc(sizeof(Noeud)); n->cle = cle; n->gauche = g; n->droit = d; return n; }
int main(void)
{
    Noeud *a = creer(8, NULL, creer(5, NULL, NULL));   /* 5 à droite de 8 : pas un ABR */
    printf("8 avec 5 à droite : est_abr = %d (attendu 0)\n", est_abr(a, -1000, 1000));
    detruire(&a);
    return 0;
}
