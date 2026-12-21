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