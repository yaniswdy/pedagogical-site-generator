
void inserer_trie_v1(Liste *pl, int v) {
    if (*pl == NULL || (*pl)->valeur >= v) {  /* insertion en tête */
        ajouter_tete(pl, v);
        return;
    }
    Maillon *p = *pl;              /* invariant : p->valeur < v */
    while (p->suivant != NULL && p->suivant->valeur < v)
        p = p->suivant;
    Maillon *m = creer_maillon(v);
    m->suivant = p->suivant;
    p->suivant = m;
}
    