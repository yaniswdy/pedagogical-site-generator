
/* l désigne la sentinelle : la tête ne change jamais, Liste suffit. */
void inserer_trie_s(Liste l, int v) {
    Maillon *prec = l;                       /* la sentinelle est un prédécesseur valable */
    while (prec->suivant != NULL && prec->suivant->valeur < v)
        prec = prec->suivant;
    Maillon *m = creer_maillon(v);
    m->suivant = prec->suivant;
    prec->suivant = m;                      /* aucun cas particulier ! */
}
    