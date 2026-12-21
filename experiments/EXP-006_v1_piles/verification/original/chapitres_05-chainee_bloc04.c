int depiler_liste(Cellule **pile)
{
    assert(!est_vide_liste(*pile));
    Cellule *c = *pile;
    int v = c->valeur;         /* lire la valeur AVANT de libérer la cellule */
    *pile = c->suivant;        /* le sommet descend d'un cran */
    free(c);
    return v;
}