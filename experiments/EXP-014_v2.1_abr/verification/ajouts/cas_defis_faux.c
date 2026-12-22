/* AJOUT ÉVALUATEUR : deux réponses fausses soumises aux défis des ch. 4 et 6, avec un arbre qui les met en défaut. */
#include <stdio.h>
#include "abr.h"
static int feuilles(Noeud *a) { if (a == NULL) return 0; if (a->droit == NULL) return 1; return feuilles(a->gauche) + feuilles(a->droit); }
static bool est_abr(Noeud *a, int inf, int sup) { if (a == NULL) return true; if (a->cle < inf || a->cle >= sup) return false; return est_abr(a->gauche, inf, a->cle) && est_abr(a->droit, a->cle, sup); }
int main(void)
{
    int t[] = {9, 5, 3, 7}; Noeud *r = NULL;
    for (int i = 0; i < 4; i++) inserer(&r, t[i]);
    printf("9, 5, 3, 7 : compter_feuilles qui ne teste que le fils droit = %d (attendu 2)\n", feuilles(r)); liberer_arbre(&r);
    r = nouveau_noeud(5); if (r == NULL) return 1;
    r->droit = nouveau_noeud(5);
    printf("5 avec 5 à droite : est_abr avec cle < borne_inf = %d (attendu 0)\n", est_abr(r, -1000, 1000)); liberer_arbre(&r);
    return 0;
}
