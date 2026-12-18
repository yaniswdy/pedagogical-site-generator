
void liberer_rec(Liste l) {
    if (l == NULL) return;
    liberer_rec(l->suivant);   /* la suite d'abord...           */
    free(l);                    /* ...puis le maillon courant     */
}
    