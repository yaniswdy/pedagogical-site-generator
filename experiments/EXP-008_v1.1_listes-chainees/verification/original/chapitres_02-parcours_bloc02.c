Cellule *rechercher(Cellule *liste, int v)
{
    for (Cellule *p = liste; p != NULL; p = p->suivant) {
        if (p->valeur == v) {
            return p;
        }
    }
    return NULL;
}