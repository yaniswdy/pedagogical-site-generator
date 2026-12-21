#include <assert.h>
#include <stdlib.h>
#include "pile.h"

/* ---------- Pile rangée dans un tableau ---------- */

void initialiser(Pile *p)
{
    p->nb = 0; /* inutile d'effacer donnees : seules les nb premières cases comptent */
}

bool est_vide(Pile *p)
{
    return p->nb == 0;
}

bool est_pleine(Pile *p)
{
    return p->nb == CAPACITE;
}

int taille(Pile *p)
{
    return p->nb;
}

bool empiler(Pile *p, int v)
{
    if (est_pleine(p)) {
        return false;          /* refus : écrire donnees[CAPACITE] sortirait du tableau */
    }
    p->donnees[p->nb] = v;     /* la première case libre a pour indice nb */
    p->nb++;
    return true;
}

int depiler(Pile *p)
{
    assert(!est_vide(p));      /* précondition : la pile n'est pas vide */
    p->nb--;
    return p->donnees[p->nb];  /* la case n'est pas effacée : elle sera réécrite */
}

int sommet(Pile *p)
{
    assert(!est_vide(p));      /* même précondition que depiler */
    return p->donnees[p->nb - 1];
}

/* ---------- Pile rangée dans une liste chaînée ---------- */

bool est_vide_liste(Cellule *pile)
{
    return pile == NULL;
}

bool empiler_liste(Cellule **pile, int v)
{
    Cellule *c = malloc(sizeof(Cellule));
    if (c == NULL) {
        return false;          /* mémoire épuisée : la pile est inchangée */
    }
    c->valeur = v;
    c->suivant = *pile;        /* la nouvelle cellule pointe vers l'ancien sommet */
    *pile = c;                 /* puis elle devient le sommet */
    return true;
}

int depiler_liste(Cellule **pile)
{
    assert(!est_vide_liste(*pile));
    Cellule *c = *pile;
    int v = c->valeur;         /* lire la valeur AVANT de libérer la cellule */
    *pile = c->suivant;        /* le sommet descend d'un cran */
    free(c);
    return v;
}

int sommet_liste(Cellule *pile)
{
    assert(!est_vide_liste(pile));
    return pile->valeur;
}
