
int supprimer_toutes_v2(Liste *pl, int v) {
    int n = 0;
    while (*pl != NULL && (*pl)->valeur == v) {   /* occurrences en tête */
        supprimer_tete(pl, NULL);
        n++;
    }
    if (*pl == NULL) return n;
    Maillon *prec = *pl;                            /* prec->valeur != v */
    while (prec->suivant != NULL) {
        if (prec->suivant->valeur == v) {
            Maillon *a_suppr = prec->suivant;
            prec->suivant = a_suppr->suivant;
            free(a_suppr);
            n++;
        } else {
            prec = prec->suivant;
        }
    }
    return n;
}
        