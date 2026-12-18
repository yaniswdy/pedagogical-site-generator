
Liste inverser_rec(Liste l) {
    if (l == NULL || l->suivant == NULL) return l;  /* 0 ou 1 élément     */
    Liste reste = inverser_rec(l->suivant);         /* tête de la queue inversée */
    l->suivant->suivant = l;                       /* l'ancien 2e pointe vers l */
    l->suivant = NULL;                              /* l devient le dernier      */
    return reste;
}
        