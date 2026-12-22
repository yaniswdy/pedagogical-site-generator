/* hachage.h : tables de hachage à clés entières.
   Deux réalisations :
   - adressage ouvert avec sondage linéaire (type Table, taille fixe TAILLE) ;
   - chaînage séparé (type TableChainee, alvéoles allouées sur le tas). */
#ifndef HACHAGE_H
#define HACHAGE_H

#include <stdbool.h>

/* ---------- Commun ---------- */

#define ABSENT (-1)   /* renvoyé par une recherche infructueuse : les valeurs stockées sont >= 0 */

/* Réduit une clé quelconque (même négative) à un indice entre 0 et taille - 1. */
int reduire(int cle, int taille);

/* ---------- Adressage ouvert, sondage linéaire ---------- */

#define TAILLE 7      /* nombre de cases : un nombre premier */

#define VIDE 0        /* case jamais utilisée : une recherche s'arrête ici */
#define OCCUPE 1      /* case qui contient une clé et sa valeur */
#define SUPPRIME 2    /* « pierre tombale » : case libérée, la recherche continue */

typedef struct {
    int cles[TAILLE];
    int valeurs[TAILLE];
    int etats[TAILLE];   /* VIDE, OCCUPE ou SUPPRIME */
    int nb;              /* nombre de cases OCCUPE */
} Table;

int hacher(int cle);                               /* reduire(cle, TAILLE) */
void initialiser(Table *t);                        /* toutes les cases VIDE, nb = 0 */
bool inserer(Table *t, int cle, int valeur);       /* ajoute ou met à jour ; false si pleine */
int chercher(Table *t, int cle);                   /* valeur associée, ou ABSENT */
bool supprimer(Table *t, int cle);                 /* false si la clé est absente */
int sondages(Table *t, int cle);                   /* cases examinées par chercher(t, cle) */

/* ---------- Chaînage séparé ---------- */

typedef struct Maillon Maillon;
struct Maillon {
    int cle;
    int valeur;
    Maillon *suivant;
};

typedef struct {
    Maillon **alveoles;  /* tableau de taille pointeurs de tête (NULL = liste vide) */
    int taille;          /* nombre d'alvéoles */
    int nb;              /* nombre de couples stockés */
} TableChainee;

bool tc_creer(TableChainee *t, int taille);        /* false si l'allocation échoue */
bool tc_inserer(TableChainee *t, int cle, int valeur);
int tc_chercher(TableChainee *t, int cle);         /* valeur, ou ABSENT */
bool tc_supprimer(TableChainee *t, int cle);
int tc_longueur_max(TableChainee *t);              /* plus longue liste */
bool tc_redimensionner(TableChainee *t, int nouvelle_taille);
void tc_detruire(TableChainee *t);

/* ---------- Clés textuelles (chapitre 2) ---------- */

int hacher_somme(const char *s, int m);            /* somme des codes : mauvaise idée */
int hacher_polynome(const char *s, int m);         /* schéma de Horner, base 31 */

#endif
