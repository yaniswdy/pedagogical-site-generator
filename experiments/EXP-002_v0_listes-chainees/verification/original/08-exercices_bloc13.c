
int supprimer_toutes(Liste *pl, int v) {
    int n = 0;
    Liste *pp = pl;                    /* champ qui pointe sur le maillon examiné */
    while (*pp != NULL) {
        if ((*pp)->valeur == v) {
            Maillon *a_suppr = *pp;
            *pp = a_suppr->suivant;    /* court-circuit ; on n'avance PAS pp */
            free(a_suppr);
            n++;
        } else {
            pp = &(*pp)->suivant;     /* on avance seulement si on garde le maillon */
        }
    }
    return n;
}
        