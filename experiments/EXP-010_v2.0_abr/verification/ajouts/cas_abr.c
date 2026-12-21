/* AJOUT ÉVALUATEUR : cas limites de abr.c (bibliothèque du site, incluse telle quelle par l'édition de liens). */
#include <stdio.h>
#include "abr.h"
static void ligne(const char *t, Noeud *r) { printf("%s : taille %d, hauteur %d, infixe ", t, taille(r), hauteur(r)); afficher_infixe(r); printf("\n"); }
int main(void)
{
    Noeud *r = NULL;
    ligne("vide", r);
    printf("supprimer dans le vide : %d ; contient : %d\n", supprimer(&r, 1), contient(r, 1));
    detruire(&r); printf("detruire du vide : %s\n", r == NULL ? "NULL" : "?");
    { int a = inserer(&r, 5); int b = inserer(&r, 5); printf("inserer 5 : %d ; doublon 5 : %d\n", a, b); } /* appels séquencés : ordre d'évaluation des arguments non spécifié */
    ligne("un noeud", r);
    printf("min %d max %d\n", minimum(r), maximum(r));
    printf("supprimer la racine seule : %d\n", supprimer(&r, 5)); ligne("après", r);
    int t[] = {50, 30, 70, 20, 40, 60, 80, 65};
    for (int i = 0; i < 8; i++) inserer(&r, t[i]);
    { int a = supprimer(&r, 50); printf("supprimer la racine (deux enfants, successeur 60 qui a un enfant droit 65) : %d, racine %d\n", a, r->cle); } ligne("après", r);
    printf("supprimer 30 (deux enfants) : %d\n", supprimer(&r, 30)); ligne("après", r);
    for (int k = 0; k < 100; k++) supprimer(&r, k);
    ligne("tout supprimé", r);
    for (int k = 1; k <= 6; k++) inserer(&r, k);
    ligne("peigne 1..6", r); printf("rechercher 6 : %d ; rechercher 0 : %s\n", rechercher(r, 6)->cle, rechercher(r, 0) ? "?" : "NULL");
    detruire(&r); printf("detruire : %s\n", r == NULL ? "NULL" : "?");
    return 0;
}
