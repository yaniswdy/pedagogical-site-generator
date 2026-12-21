void trier(Pile *p)
{
    Pile aux;              /* invariant : de son fond à son sommet, aux est décroissante */
    initialiser(&aux);
    while (!est_vide(p)) {
        int x = depiler(p);
        /* rendre à p les éléments de aux plus petits que x */
        while (!est_vide(&aux) && sommet(&aux) < x) {
            empiler(p, depiler(&aux));
        }
        empiler(&aux, x);  /* x se pose sur un élément plus grand ou égal */
    }
    /* le plus petit est au sommet de aux : il revient le premier, donc au fond de p */
    while (!est_vide(&aux)) {
        empiler(p, depiler(&aux));
    }
}