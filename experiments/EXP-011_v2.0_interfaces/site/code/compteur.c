#include <stdlib.h>
#include "compteur.h"

/* Définition complète de la structure : elle n'existe que dans ce fichier.
   On peut la changer sans modifier compteur.h ni le code des clients. */
struct Compteur {
    int valeur;
    int limite;
};

Compteur *compteur_creer(int limite)
{
    Compteur *c;
    if (limite < 0) {
        return NULL;
    }
    c = malloc(sizeof *c);      /* seul ce fichier connaît sizeof(struct Compteur) */
    if (c == NULL) {
        return NULL;            /* mémoire épuisée : on le signale à l'appelant */
    }
    c->valeur = 0;
    c->limite = limite;
    return c;
}

bool compteur_incrementer(Compteur *c)
{
    if (c->valeur == c->limite) {
        return false;
    }
    c->valeur++;
    return true;
}

int compteur_valeur(const Compteur *c)
{
    return c->valeur;
}

void compteur_remettre_a_zero(Compteur *c)
{
    c->valeur = 0;
}

void compteur_detruire(Compteur *c)
{
    free(c);                    /* free(NULL) ne fait rien : NULL est accepté */
}
