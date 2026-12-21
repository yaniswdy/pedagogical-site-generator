int compter(Maillon *l, int x)
{
    if (l == NULL)
        return 0;
    if (l->valeur == x)
        return 1 + compter(l->suivant, x);
    return compter(l->suivant, x);
}