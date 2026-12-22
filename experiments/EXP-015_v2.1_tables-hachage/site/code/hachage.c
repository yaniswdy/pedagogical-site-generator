/* hachage.c : réalisation des deux tables de hachage décrites dans hachage.h. */
#include <stdlib.h>
#include "hachage.h"

/* ================= Commun ================= */

int reduire(int cle, int taille)
{
    /* En C, l'opérateur % garde le signe de la clé : -3 % 7 vaut -3.
       Ajouter taille ramène le reste entre 0 et taille - 1. */
    return (cle % taille + taille) % taille;
}

/* ================= Adressage ouvert ================= */

int hacher(int cle)
{
    return reduire(cle, TAILLE);
}

void initialiser(Table *t)
{
    for (int i = 0; i < TAILLE; i++) {
        t->cles[i] = 0;
        t->valeurs[i] = 0;
        t->etats[i] = VIDE;
    }
    t->nb = 0;
}

/* Parcourt la séquence de sondage de cle : hacher(cle), puis les cases suivantes,
   en revenant à 0 après TAILLE - 1. Renvoie l'indice de la case qui contient cle,
   ou -1. *examinees reçoit le nombre de cases regardées. */
static int position(Table *t, int cle, int *examinees)
{
    int depart = hacher(cle);
    for (int i = 0; i < TAILLE; i++) {
        int j = (depart + i) % TAILLE;
        if (t->etats[j] == VIDE) {             /* fin de la séquence : cle est absente */
            *examinees = i + 1;
            return -1;
        }
        if (t->etats[j] == OCCUPE && t->cles[j] == cle) {
            *examinees = i + 1;
            return j;
        }
        /* SUPPRIME, ou OCCUPE par une autre clé : on continue */
    }
    *examinees = TAILLE;                       /* tour complet sans case VIDE */
    return -1;
}

bool inserer(Table *t, int cle, int valeur)
{
    int depart = hacher(cle);
    int libre = -1;                            /* première case réutilisable rencontrée */
    for (int i = 0; i < TAILLE; i++) {
        int j = (depart + i) % TAILLE;
        if (t->etats[j] == OCCUPE) {
            if (t->cles[j] == cle) {           /* clé déjà présente : mise à jour */
                t->valeurs[j] = valeur;
                return true;
            }
        } else {
            if (libre == -1) {
                libre = j;
            }
            if (t->etats[j] == VIDE) {         /* la clé ne peut pas se trouver plus loin */
                break;
            }
        }
    }
    if (libre == -1) {                         /* toutes les cases sont OCCUPE */
        return false;
    }
    t->cles[libre] = cle;
    t->valeurs[libre] = valeur;
    t->etats[libre] = OCCUPE;
    t->nb++;
    return true;
}

int chercher(Table *t, int cle)
{
    int n;
    int p = position(t, cle, &n);
    if (p == -1) {
        return ABSENT;
    }
    return t->valeurs[p];
}

bool supprimer(Table *t, int cle)
{
    int n;
    int p = position(t, cle, &n);
    if (p == -1) {
        return false;
    }
    t->etats[p] = SUPPRIME;                    /* surtout pas VIDE : la recherche s'y arrêterait */
    t->nb--;
    return true;
}

int sondages(Table *t, int cle)
{
    int n;
    position(t, cle, &n);
    return n;
}

/* ================= Chaînage séparé ================= */

bool tc_creer(TableChainee *t, int taille)
{
    t->alveoles = malloc(taille * sizeof *t->alveoles);
    if (t->alveoles == NULL) {
        t->taille = 0;
        t->nb = 0;
        return false;
    }
    for (int i = 0; i < taille; i++) {
        t->alveoles[i] = NULL;                 /* chaque liste est vide */
    }
    t->taille = taille;
    t->nb = 0;
    return true;
}

bool tc_inserer(TableChainee *t, int cle, int valeur)
{
    int i = reduire(cle, t->taille);
    for (Maillon *m = t->alveoles[i]; m != NULL; m = m->suivant) {
        if (m->cle == cle) {                   /* clé déjà présente : mise à jour */
            m->valeur = valeur;
            return true;
        }
    }
    Maillon *nouveau = malloc(sizeof *nouveau);
    if (nouveau == NULL) {
        return false;
    }
    nouveau->cle = cle;
    nouveau->valeur = valeur;
    nouveau->suivant = t->alveoles[i];         /* insertion en tête : O(1) */
    t->alveoles[i] = nouveau;
    t->nb++;
    return true;
}

int tc_chercher(TableChainee *t, int cle)
{
    for (Maillon *m = t->alveoles[reduire(cle, t->taille)]; m != NULL; m = m->suivant) {
        if (m->cle == cle) {
            return m->valeur;
        }
    }
    return ABSENT;
}

bool tc_supprimer(TableChainee *t, int cle)
{
    /* pp désigne le pointeur à modifier : la tête de liste, puis un champ suivant. */
    Maillon **pp = &t->alveoles[reduire(cle, t->taille)];
    while (*pp != NULL) {
        if ((*pp)->cle == cle) {
            Maillon *a_liberer = *pp;
            *pp = a_liberer->suivant;          /* on raccorde la liste avant de libérer */
            free(a_liberer);
            t->nb--;
            return true;
        }
        pp = &(*pp)->suivant;
    }
    return false;
}

int tc_longueur_max(TableChainee *t)
{
    int max = 0;
    for (int i = 0; i < t->taille; i++) {
        int n = 0;
        for (Maillon *m = t->alveoles[i]; m != NULL; m = m->suivant) {
            n++;
        }
        if (n > max) {
            max = n;
        }
    }
    return max;
}

bool tc_redimensionner(TableChainee *t, int nouvelle_taille)
{
    Maillon **nouvelles = malloc(nouvelle_taille * sizeof *nouvelles);
    if (nouvelles == NULL) {
        return false;                          /* l'ancienne table reste intacte */
    }
    for (int i = 0; i < nouvelle_taille; i++) {
        nouvelles[i] = NULL;
    }
    for (int i = 0; i < t->taille; i++) {
        Maillon *m = t->alveoles[i];
        while (m != NULL) {
            Maillon *suite = m->suivant;       /* à lire avant de modifier m->suivant */
            int j = reduire(m->cle, nouvelle_taille);   /* l'indice change avec la taille */
            m->suivant = nouvelles[j];
            nouvelles[j] = m;                  /* on déplace le maillon, sans le recopier */
            m = suite;
        }
    }
    free(t->alveoles);
    t->alveoles = nouvelles;
    t->taille = nouvelle_taille;
    return true;
}

void tc_detruire(TableChainee *t)
{
    for (int i = 0; i < t->taille; i++) {
        Maillon *m = t->alveoles[i];
        while (m != NULL) {
            Maillon *suite = m->suivant;
            free(m);
            m = suite;
        }
    }
    free(t->alveoles);
    t->alveoles = NULL;
    t->taille = 0;
    t->nb = 0;
}

/* ================= Clés textuelles ================= */

int hacher_somme(const char *s, int m)
{
    int h = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        h = (h + (unsigned char) s[i]) % m;
    }
    return h;
}

int hacher_polynome(const char *s, int m)
{
    /* h = (((c0 * 31 + c1) * 31 + c2) ...) mod m, réduit à chaque étape
       pour ne jamais dépasser 31 * m + 255. */
    int h = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        h = (h * 31 + (unsigned char) s[i]) % m;
    }
    return h;
}
