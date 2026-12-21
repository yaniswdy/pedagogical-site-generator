/* pile.c : version C réelle des opérations décrites dans pile.h. */
#include <assert.h>
#include <stdlib.h>
#include "pile.h"

/* ================= Pile dans un tableau ================= */

void initialiser(Pile *p)
{
    p->taille = 0;              /* le contenu de donnees n'a pas d'importance */
}

bool est_vide(const Pile *p)
{
    return p->taille == 0;
}

bool est_pleine(const Pile *p)
{
    return p->taille == CAPACITE;
}

bool empiler(Pile *p, int v)
{
    if (est_pleine(p)) {
        return false;           /* aucune case libre : la pile est inchangée */
    }
    p->donnees[p->taille] = v;  /* première case libre, juste au-dessus du sommet */
    p->taille++;
    return true;
}

int depiler(Pile *p)
{
    assert(!est_vide(p));       /* dépiler une pile vide est une erreur du programme */
    p->taille--;                /* l'ancien sommet sort de la pile... */
    return p->donnees[p->taille];  /* ...mais sa valeur est encore dans la case */
}

int sommet(const Pile *p)
{
    assert(!est_vide(p));
    return p->donnees[p->taille - 1];
}

/* ================= Pile chaînée ================= */

bool est_vide_c(const Cellule *pile)
{
    return pile == NULL;
}

bool empiler_c(Cellule **pile, int v)
{
    Cellule *nouvelle = malloc(sizeof(Cellule));
    if (nouvelle == NULL) {
        return false;           /* plus de mémoire : la pile est inchangée */
    }
    nouvelle->valeur = v;
    nouvelle->suivant = *pile;  /* l'ancien sommet passe dessous */
    *pile = nouvelle;           /* la nouvelle cellule devient le sommet */
    return true;
}

int depiler_c(Cellule **pile)
{
    assert(*pile != NULL);
    Cellule *ancienne = *pile;
    int v = ancienne->valeur;   /* lire AVANT de libérer */
    *pile = ancienne->suivant;  /* le sommet descend d'un cran */
    free(ancienne);
    return v;
}

int sommet_c(const Cellule *pile)
{
    assert(pile != NULL);
    return pile->valeur;
}

void vider_c(Cellule **pile)
{
    while (!est_vide_c(*pile)) {
        depiler_c(pile);        /* chaque appel libère une cellule */
    }
}
