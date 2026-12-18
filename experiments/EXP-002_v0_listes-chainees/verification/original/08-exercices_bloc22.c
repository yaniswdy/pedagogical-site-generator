
Liste trier(Liste l) {
    Liste triee = NULL;
    while (l != NULL) {
        Maillon *m = l;
        l = l->suivant;                /* on détache m (AVANT de modifier m->suivant) */
        Liste *pp = &triee;            /* on cherche où insérer m dans triee          */
        while (*pp != NULL && (*pp)->valeur < m->valeur)
            pp = &(*pp)->suivant;
        m->suivant = *pp;
        *pp = m;
    }
    return triee;
}
        