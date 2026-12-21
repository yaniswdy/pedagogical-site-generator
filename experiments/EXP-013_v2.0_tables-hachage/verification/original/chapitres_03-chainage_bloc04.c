bool supprimer_chainee(TableChainee *t, int cle)
{
    /* p désigne le pointeur à modifier : d'abord la tête de liste,
       puis le champ suivant du maillon précédent. */
    Maillon **p = &t->cases[hacher_chainee(cle)];
    while (*p != NULL) {
        if ((*p)->cle == cle) {
            Maillon *a_liberer = *p;
            *p = a_liberer->suivant;    /* on court-circuite le maillon */
            free(a_liberer);
            t->taille--;
            return true;
        }
        p = &(*p)->suivant;
    }
    return false;
}