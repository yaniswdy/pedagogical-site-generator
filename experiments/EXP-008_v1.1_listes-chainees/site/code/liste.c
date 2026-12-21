/* liste.c : implémentation des opérations déclarées dans liste.h. */
#include "liste.h"

Cellule *creer_cellule(int v)
{
    Cellule *c = malloc(sizeof(Cellule));
    if (c == NULL) {
        return NULL;            /* plus de mémoire : on le signale à l'appelant */
    }
    c->valeur = v;
    c->suivant = NULL;          /* une cellule neuve n'a pas encore de suivante */
    return c;
}

bool inserer_tete(Cellule **liste, int v)
{
    Cellule *c = creer_cellule(v);
    if (c == NULL) {
        return false;
    }
    c->suivant = *liste;        /* 1. la nouvelle cellule pointe vers l'ancienne tête */
    *liste = c;                 /* 2. elle devient la tête (ordre impératif) */
    return true;
}

bool inserer_queue(Cellule **liste, int v)
{
    Cellule *c = creer_cellule(v);
    if (c == NULL) {
        return false;
    }
    if (*liste == NULL) {       /* liste vide : la nouvelle cellule est aussi la tête */
        *liste = c;
        return true;
    }
    Cellule *p = *liste;
    while (p->suivant != NULL) { /* on s'arrête SUR la dernière cellule */
        p = p->suivant;
    }
    p->suivant = c;
    return true;
}

bool supprimer_tete(Cellule **liste)
{
    if (*liste == NULL) {
        return false;           /* rien à supprimer */
    }
    Cellule *ancienne = *liste;
    *liste = ancienne->suivant; /* lire suivant AVANT de libérer */
    free(ancienne);
    return true;
}

bool supprimer(Cellule **liste, int v)
{
    if (*liste == NULL) {
        return false;
    }
    if ((*liste)->valeur == v) { /* la tête change : cas à part */
        return supprimer_tete(liste);
    }
    Cellule *prec = *liste;     /* on cherche la cellule qui PRÉCÈDE celle à retirer */
    while (prec->suivant != NULL && prec->suivant->valeur != v) {
        prec = prec->suivant;
    }
    if (prec->suivant == NULL) {
        return false;           /* v absente */
    }
    Cellule *cible = prec->suivant;
    prec->suivant = cible->suivant; /* on contourne la cellule */
    free(cible);
    return true;
}

int longueur(Cellule *liste)
{
    int n = 0;
    for (Cellule *p = liste; p != NULL; p = p->suivant) {
        n++;
    }
    return n;
}

Cellule *rechercher(Cellule *liste, int v)
{
    for (Cellule *p = liste; p != NULL; p = p->suivant) {
        if (p->valeur == v) {
            return p;
        }
    }
    return NULL;
}

void afficher(Cellule *liste)
{
    for (Cellule *p = liste; p != NULL; p = p->suivant) {
        printf("%d -> ", p->valeur);
    }
    printf("NULL\n");
}

void liberer(Cellule **liste)
{
    Cellule *p = *liste;
    while (p != NULL) {
        Cellule *suite = p->suivant; /* sauvegarder la suite avant free */
        free(p);
        p = suite;
    }
    *liste = NULL;              /* plus de pointeur pendant */
}
