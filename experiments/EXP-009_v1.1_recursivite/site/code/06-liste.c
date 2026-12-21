#include <stdio.h>
#include <stdlib.h>
#include "liste.h"

/* Nombre de maillons : 0 pour la liste vide, sinon 1 + longueur du reste. */
int longueur(Maillon *l)
{
    if (l == NULL)
        return 0;
    return 1 + longueur(l->suivant);
}

int somme(Maillon *l)
{
    if (l == NULL)
        return 0;
    return l->valeur + somme(l->suivant);
}

/* Affiche du premier au dernier : on affiche, PUIS on traite le reste. */
void afficher(Maillon *l)
{
    if (l == NULL) {
        printf("\n");
        return;
    }
    printf("%d ", l->valeur);
    afficher(l->suivant);
}

/* Affiche du dernier au premier : on traite le reste, PUIS on affiche. */
void afficher_envers(Maillon *l)
{
    if (l == NULL)
        return;
    afficher_envers(l->suivant);
    printf("%d ", l->valeur);
}

/* Libère tous les maillons. Le reste est libéré d'abord :
   après free(l), lire l->suivant serait un comportement indéfini. */
void liberer(Maillon *l)
{
    if (l == NULL)
        return;
    liberer(l->suivant);
    free(l);
}

int main(void)
{
    Maillon *l = NULL;
    l = ajouter_tete(l, 3);
    l = ajouter_tete(l, 7);
    l = ajouter_tete(l, 2);        /* l : 2 -> 7 -> 3 -> NULL */
    afficher(l);
    afficher_envers(l);
    printf("\n");
    printf("longueur %d, somme %d\n", longueur(l), somme(l));
    liberer(l);
    return 0;
}
