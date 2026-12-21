Cellule *inserer_trie(Cellule *liste, int v)
{
    Cellule *c = malloc(sizeof(Cellule));
    if (c == NULL) {
        return liste;
    }
    c->valeur = v;
    /* Cas 1 : liste vide, ou v plus petit que la tête : insertion en tête. */
    if (liste == NULL || v <= liste->valeur) {
        c->suivant = liste;
        return c;
    }
    /* Cas 2 : chercher la dernière cellule dont la valeur est < v. */
    Cellule *prec = liste;
    while (prec->suivant != NULL && prec->suivant->valeur < v) {
        prec = prec->suivant;
    }
    c->suivant = prec->suivant;
    prec->suivant = c;
    return liste;
}