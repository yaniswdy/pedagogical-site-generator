int depiler_c(Cellule **pile)
{
    assert(*pile != NULL);
    Cellule *ancienne = *pile;
    int v = ancienne->valeur;   /* lire AVANT de libérer */
    *pile = ancienne->suivant;  /* le sommet descend d'un cran */
    free(ancienne);
    return v;
}