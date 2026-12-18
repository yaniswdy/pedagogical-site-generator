
Liste copier_rec(Liste l) {
    if (l == NULL) return NULL;
    Maillon *m = creer_maillon(l->valeur);  /* copie de la tête            */
    m->suivant = copier_rec(l->suivant);    /* suivie de la copie de la queue */
    return m;
}
        