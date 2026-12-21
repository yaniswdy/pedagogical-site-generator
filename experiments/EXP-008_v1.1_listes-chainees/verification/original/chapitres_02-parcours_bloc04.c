int occurrences(Cellule *liste, int v)
{
    int n = 0;
    for (Cellule *p = liste; p != NULL; p = p->suivant) {
        if (p->valeur == v) {
            n++;
        }
    }
    return n;
}