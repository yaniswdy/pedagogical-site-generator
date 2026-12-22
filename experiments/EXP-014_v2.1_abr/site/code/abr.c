#include <stdio.h>
#include <stdlib.h>
#include "abr.h"

Noeud *nouveau_noeud(int cle)
{
    Noeud *n = malloc(sizeof(Noeud));
    if (n == NULL) {
        return NULL;            /* plus de mémoire : l'appelant doit tester */
    }
    n->cle = cle;
    n->gauche = NULL;           /* une feuille n'a aucun fils */
    n->droit = NULL;
    return n;
}

bool inserer(Noeud **racine, int cle)
{
    if (*racine == NULL) {
        /* Place vide trouvée : on y accroche la nouvelle feuille.
           C'est pour modifier ce pointeur qu'on reçoit son adresse. */
        Noeud *n = nouveau_noeud(cle);
        if (n == NULL) {
            return false;
        }
        *racine = n;
        return true;
    }
    if (cle < (*racine)->cle) {
        return inserer(&(*racine)->gauche, cle);
    }
    if (cle > (*racine)->cle) {
        return inserer(&(*racine)->droit, cle);
    }
    return false;               /* clé déjà présente : pas de doublon */
}

bool rechercher(Noeud *racine, int cle)
{
    Noeud *courant = racine;
    while (courant != NULL) {
        if (cle == courant->cle) {
            return true;
        }
        /* La propriété d'ABR dit de quel côté continuer. */
        if (cle < courant->cle) {
            courant = courant->gauche;
        } else {
            courant = courant->droit;
        }
    }
    return false;               /* on est tombé sur NULL : la clé est absente */
}

int minimum(Noeud *racine)
{
    /* Précondition : racine != NULL. */
    Noeud *courant = racine;
    while (courant->gauche != NULL) {
        courant = courant->gauche;
    }
    return courant->cle;
}

bool supprimer(Noeud **racine, int cle)
{
    Noeud *a = *racine;
    if (a == NULL) {
        return false;           /* clé absente */
    }
    if (cle < a->cle) {
        return supprimer(&a->gauche, cle);
    }
    if (cle > a->cle) {
        return supprimer(&a->droit, cle);
    }
    /* Ici, a contient la clé à retirer. */
    if (a->gauche == NULL) {
        /* Cas 1 et 2 : feuille, ou seulement un fils droit.
           Le parent pointe désormais sur ce fils (ou sur NULL). */
        *racine = a->droit;
        free(a);
        return true;
    }
    if (a->droit == NULL) {
        /* Cas 2 : seulement un fils gauche. */
        *racine = a->gauche;
        free(a);
        return true;
    }
    /* Cas 3 : deux fils. On recopie le successeur (la plus petite clé
       du sous-arbre droit), puis on supprime ce successeur, qui a au
       plus un fils droit. */
    int successeur = minimum(a->droit);
    a->cle = successeur;
    return supprimer(&a->droit, successeur);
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
        return -1;              /* convention : l'arbre vide a pour hauteur -1 */
    }
    int hg = hauteur(racine->gauche);
    int hd = hauteur(racine->droit);
    if (hg > hd) {
        return 1 + hg;
    }
    return 1 + hd;
}

/* Parcours infixe : gauche, noeud, droite. compte sert à ne pas
   écrire d'espace avant la première clé. */
static void afficher_rec(Noeud *a, int *compte)
{
    if (a == NULL) {
        return;
    }
    afficher_rec(a->gauche, compte);
    if (*compte > 0) {
        printf(" ");
    }
    printf("%d", a->cle);
    (*compte)++;
    afficher_rec(a->droit, compte);
}

void afficher_infixe(Noeud *racine)
{
    int compte = 0;
    afficher_rec(racine, &compte);
    printf("\n");
}

void liberer_arbre(Noeud **racine)
{
    if (*racine == NULL) {
        return;
    }
    /* Ordre postfixe : les fils d'abord, sinon on perdrait leur adresse. */
    liberer_arbre(&(*racine)->gauche);
    liberer_arbre(&(*racine)->droit);
    free(*racine);
    *racine = NULL;             /* plus de pointeur pendant */
}
