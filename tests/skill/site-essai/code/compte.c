#include "compte.h"

void ouvrir(Compte *c, int plafond)
{
    c->solde = 0;
    c->plafond = plafond;
}

bool deposer(Compte *c, int v)
{
    if (c->solde + v > c->plafond) {
        return false;
    }
    c->solde += v;
    return true;
}

int solde(Compte *c)
{
    return c->solde;
}
