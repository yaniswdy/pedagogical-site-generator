#include "hachage.h"

/* Toutes les cases deviennent VIDE : la table ne contient aucune clé. */
void initialiser(Table *t)
{
    for (int i = 0; i < CAPACITE; i++) {
        t->cles[i] = VIDE;
    }
    t->taille = 0;
}

/* Hachage par division : un indice entre 0 et CAPACITE - 1
   pour toute clé positive ou nulle. */
int hacher(int cle)
{
    return cle % CAPACITE;
}

/* Contenu de la case i, avec 0 <= i < CAPACITE. */
int lire_case(Table *t, int i)
{
    return t->cles[i];
}

/* Sondage linéaire : on part de la case hacher(cle) et on avance
   d'une case, en revenant à 0 après la dernière. */
bool chercher(Table *t, int cle)
{
    if (cle < 0) {
        return false;               /* clé invalide : jamais rangée */
    }
    int depart = hacher(cle);
    for (int k = 0; k < CAPACITE; k++) {
        int i = (depart + k) % CAPACITE;
        if (t->cles[i] == cle) {
            return true;
        }
        if (t->cles[i] == VIDE) {
            return false;           /* la clé aurait été rangée ici */
        }
        /* case occupée par une autre clé, ou SUPPRIME : on continue */
    }
    return false;                   /* tour complet sans la trouver */
}

bool inserer(Table *t, int cle)
{
    if (cle < 0) {
        return false;               /* VIDE et SUPPRIME sont négatifs */
    }
    int libre = -1;                 /* première case réutilisable vue */
    int depart = hacher(cle);
    for (int k = 0; k < CAPACITE; k++) {
        int i = (depart + k) % CAPACITE;
        if (t->cles[i] == cle) {
            return false;           /* déjà présente : pas de doublon */
        }
        if (t->cles[i] == SUPPRIME && libre == -1) {
            libre = i;              /* réutilisable, mais la clé peut être plus loin */
        }
        if (t->cles[i] == VIDE) {
            if (libre == -1) {
                libre = i;
            }
            break;                  /* la clé ne peut pas être plus loin */
        }
    }
    if (libre == -1) {
        return false;               /* table pleine */
    }
    t->cles[libre] = cle;
    t->taille++;
    return true;
}

bool supprimer(Table *t, int cle)
{
    if (cle < 0) {
        return false;
    }
    int depart = hacher(cle);
    for (int k = 0; k < CAPACITE; k++) {
        int i = (depart + k) % CAPACITE;
        if (t->cles[i] == cle) {
            t->cles[i] = SUPPRIME;  /* pas VIDE : le sondage doit pouvoir franchir la case */
            t->taille--;
            return true;
        }
        if (t->cles[i] == VIDE) {
            return false;
        }
    }
    return false;
}
