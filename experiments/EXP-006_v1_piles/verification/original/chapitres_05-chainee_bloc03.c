bool empiler_liste(Cellule **pile, int v)
{
    Cellule *c = malloc(sizeof(Cellule));
    if (c == NULL) {
        return false;          /* mémoire épuisée : la pile est inchangée */
    }
    c->valeur = v;
    c->suivant = *pile;        /* la nouvelle cellule pointe vers l'ancien sommet */
    *pile = c;                 /* puis elle devient le sommet */
    return true;
}