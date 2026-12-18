
bool supprimer_valeur_pp(Liste *pl, int v) {
    Liste *pp = pl;                     /* adresse du champ qui pointe sur le maillon courant */
    while (*pp != NULL && (*pp)->valeur != v)
        pp = &(*pp)->suivant;
    if (*pp == NULL) return false;
    Maillon *a_suppr = *pp;
    *pp = a_suppr->suivant;             /* modifie la tête ou un champ suivant */
    free(a_suppr);
    return true;
}
      