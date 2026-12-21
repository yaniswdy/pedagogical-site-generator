#ifndef HACHAGE_H
#define HACHAGE_H

#include <stdbool.h>

#define CAPACITE 7      /* nombre de cases : un nombre premier */
#define VIDE (-1)       /* case jamais occupée */
#define SUPPRIME (-2)   /* case libérée par une suppression */

/* Table de hachage à adressage ouvert et sondage linéaire.
   Une case contient une clé (entier >= 0), VIDE ou SUPPRIME. */
typedef struct {
    int cles[CAPACITE];
    int taille;         /* nombre de clés présentes */
} Table;

void initialiser(Table *t);
int hacher(int cle);
int lire_case(Table *t, int i);
bool chercher(Table *t, int cle);
bool inserer(Table *t, int cle);
bool supprimer(Table *t, int cle);

#endif
