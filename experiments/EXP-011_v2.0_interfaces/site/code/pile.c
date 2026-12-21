#include <assert.h>
#include <stddef.h>
#include "pile.h"

/* pile.c inclut son propre en-tête : le compilateur vérifie ainsi
   que chaque définition correspond au prototype promis aux clients. */

void pile_initialiser(Pile *p)
{
    assert(p != NULL);
    p->taille = 0;              /* donnees n'a pas besoin d'être remis à zéro */
}

bool pile_est_vide(const Pile *p)
{
    return p->taille == 0;
}

bool pile_est_pleine(const Pile *p)
{
    return p->taille == PILE_CAPACITE;
}

int pile_taille(const Pile *p)
{
    return p->taille;
}

bool pile_empiler(Pile *p, int v)
{
    if (p->taille == PILE_CAPACITE) {
        return false;           /* pile pleine : refus, rien n'est modifié */
    }
    p->donnees[p->taille] = v;  /* première case libre, juste au-dessus du sommet */
    p->taille++;
    return true;
}

int pile_depiler(Pile *p)
{
    assert(p->taille > 0);      /* précondition : la pile n'est pas vide */
    p->taille--;
    return p->donnees[p->taille];
}

int pile_sommet(const Pile *p)
{
    assert(p->taille > 0);      /* précondition : la pile n'est pas vide */
    return p->donnees[p->taille - 1];
}
