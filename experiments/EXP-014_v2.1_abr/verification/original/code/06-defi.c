#include <stdbool.h>
#include <stdio.h>
#include "abr.h"

bool est_abr(Noeud *a, int borne_inf, int borne_sup)
{
    if (a == NULL) {
        return true;                    /* l'arbre vide est un ABR */
    }
    if (a->cle <= borne_inf || a->cle >= borne_sup) {
        return false;                   /* clé hors de l'intervalle permis */
    }
    /* À gauche, tout doit être < a->cle ; à droite, tout doit être > a->cle. */
    return est_abr(a->gauche, borne_inf, a->cle) && est_abr(a->droit, a->cle, borne_sup);
}

int main(void)
{
    Noeud *racine = NULL;
    printf("%d\n", est_abr(racine, -1000, 1000));   /* vide : 1 */

    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);
    inserer(&racine, 4);
    inserer(&racine, 7);
    inserer(&racine, 13);
    printf("%d\n", est_abr(racine, -1000, 1000));   /* arbre exemple : 1 */
    liberer_arbre(&racine);

    /* Construits à la main, de bas en haut ; dans ces tests courts,
       on ne vérifie pas le NULL éventuel renvoyé par nouveau_noeud. */
    Noeud *sous_arbre = nouveau_noeud(3);
    sous_arbre->droit = nouveau_noeud(9);           /* 9 > 8 mais à gauche de 8 */
    racine = nouveau_noeud(8);
    racine->gauche = sous_arbre;
    printf("%d\n", est_abr(racine, -1000, 1000));   /* 0 */
    liberer_arbre(&racine);

    sous_arbre = nouveau_noeud(12);
    sous_arbre->gauche = nouveau_noeud(5);          /* 5 < 8 mais à droite de 8 */
    racine = nouveau_noeud(8);
    racine->droit = sous_arbre;
    printf("%d\n", est_abr(racine, -1000, 1000));   /* 0 */
    liberer_arbre(&racine);

    racine = nouveau_noeud(5);
    racine->gauche = nouveau_noeud(5);              /* doublon */
    printf("%d\n", est_abr(racine, -1000, 1000));   /* 0 */
    liberer_arbre(&racine);
    return 0;
}
