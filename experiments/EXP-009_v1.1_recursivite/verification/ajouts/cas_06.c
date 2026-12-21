/* AJOUT ÉVALUATEUR : cas limites ; le programme du site est inclus sans modification, son main est renommé. */
#define main main_du_site
#include "06-supprimer-test.c"
#undef main

int main(void)
{
    Maillon *l = NULL;
    l = supprimer(l, 1);
    printf("vide : %d\n", l == NULL);
    l = ajouter_tete(l, 4);
    l = supprimer(l, 4);
    printf("unique : %d\n", l == NULL);
    l = ajouter_tete(NULL, 5); l = ajouter_tete(l, 5); l = ajouter_tete(l, 6); l = ajouter_tete(l, 5);
    l = supprimer(l, 5);
    printf("5 6 5 5 sans 5 : %d %d\n", l->valeur, l->suivant == NULL);
    l = supprimer(l, 6);
    return 0;
}
