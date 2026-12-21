Cellule *ajouter_tete(Cellule *liste, int v)
{
    Cellule *c = malloc(sizeof(Cellule));
    if (c == NULL) {
        return liste;           /* échec : la liste reste inchangée */
    }
    c->valeur = v;
    c->suivant = liste;         /* 1. accrocher l'ancienne tête derrière c */
    return c;                   /* 2. c est la nouvelle tête */
}