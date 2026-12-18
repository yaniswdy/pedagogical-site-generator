
void inserer_trie(Liste *pl, int v) {
    Liste *pp = pl;                     /* pp : adresse du champ à modifier */
    while (*pp != NULL && (*pp)->valeur < v)
        pp = &(*pp)->suivant;         /* adresse du champ suivant          */
    Maillon *m = creer_maillon(v);
    m->suivant = *pp;
    *pp = m;                            /* modifie la tête OU un champ suivant */
}
      