#ifndef COMPTE_H
#define COMPTE_H

#include <stdbool.h>

typedef struct {
    int solde;
    int plafond;
} Compte;

void ouvrir(Compte *c, int plafond);
bool deposer(Compte *c, int v);
int solde(Compte *c);

#endif
