#include <stdio.h>
#include <stdlib.h>
#include "abr.h"

/* Insère cle dans l'arbre *racine.
   On reçoit l'adresse du pointeur (Noeud **) pour pouvoir le modifier
   quand on arrive sur un emplacement vide (NULL). */
bool inserer(Noeud **racine, int cle)
{
    if (*racine == NULL) {
        Noeud *n = malloc(sizeof(Noeud));
        if (n == NULL) {
            return false;               /* plus de mémoire : l'arbre reste intact */
        }
        n->cle = cle;
        n->gauche = NULL;               /* un nouveau nœud est toujours une feuille */
        n->droit = NULL;
        *racine = n;                    /* on accroche le nœud à son parent */
        return true;
    }
    if (cle < (*racine)->cle) {
        return inserer(&(*racine)->gauche, cle);
    }
    if (cle > (*racine)->cle) {
        return inserer(&(*racine)->droit, cle);
    }
    return false;                       /* clé déjà présente : pas de doublon */
}

/* Recherche itérative : on descend d'un niveau à chaque tour. */
Noeud *rechercher(Noeud *racine, int cle)
{
    while (racine != NULL && racine->cle != cle) {
        if (cle < racine->cle) {
            racine = racine->gauche;
        } else {
            racine = racine->droit;
        }
    }
    return racine;                      /* le nœud trouvé, ou NULL */
}

bool contient(Noeud *racine, int cle)
{
    return rechercher(racine, cle) != NULL;
}

/* Le minimum est le nœud le plus à gauche. */
int minimum(Noeud *racine)
{
    while (racine->gauche != NULL) {
        racine = racine->gauche;
    }
    return racine->cle;
}

/* Le maximum est le nœud le plus à droite. */
int maximum(Noeud *racine)
{
    while (racine->droit != NULL) {
        racine = racine->droit;
    }
    return racine->cle;
}

int taille(Noeud *racine)
{
    if (racine == NULL) {
        return 0;
    }
    return 1 + taille(racine->gauche) + taille(racine->droit);
}

int hauteur(Noeud *racine)
{
    if (racine == NULL) {
        return -1;                      /* convention : une feuille a la hauteur 0 */
    }
    int hg = hauteur(racine->gauche);
    int hd = hauteur(racine->droit);
    if (hg > hd) {
        return 1 + hg;
    }
    return 1 + hd;
}

/* Parcours infixe : gauche, racine, droite. Affiche les clés en ordre croissant. */
void afficher_infixe(Noeud *racine)
{
    if (racine == NULL) {
        return;
    }
    afficher_infixe(racine->gauche);
    printf("%d ", racine->cle);
    afficher_infixe(racine->droit);
}

bool supprimer(Noeud **racine, int cle)
{
    Noeud *n = *racine;
    if (n == NULL) {
        return false;                   /* clé absente */
    }
    if (cle < n->cle) {
        return supprimer(&n->gauche, cle);
    }
    if (cle > n->cle) {
        return supprimer(&n->droit, cle);
    }
    /* n contient la clé. Cas 1 et 2 : au plus un enfant. */
    if (n->gauche == NULL) {
        *racine = n->droit;             /* l'enfant droit (ou NULL) prend la place */
        free(n);
        return true;
    }
    if (n->droit == NULL) {
        *racine = n->gauche;
        free(n);
        return true;
    }
    /* Cas 3 : deux enfants. On recopie la clé du successeur (le minimum du
       sous-arbre droit), puis on supprime ce successeur, qui n'a pas d'enfant gauche. */
    n->cle = minimum(n->droit);
    return supprimer(&n->droit, n->cle);
}

/* Parcours postfixe : on libère les enfants avant le parent. */
void detruire(Noeud **racine)
{
    if (*racine == NULL) {
        return;
    }
    detruire(&(*racine)->gauche);
    detruire(&(*racine)->droit);
    free(*racine);
    *racine = NULL;                     /* plus de pointeur vers une zone libérée */
}
