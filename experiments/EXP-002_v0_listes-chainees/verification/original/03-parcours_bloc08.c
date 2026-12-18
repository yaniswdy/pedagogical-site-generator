
int longueur_rec(Liste l) {
    if (l == NULL) return 0;                 /* cas de base : liste vide     */
    return 1 + longueur_rec(l->suivant);    /* 1 (la tête) + longueur(queue) */
}

Maillon *rechercher_rec(Liste l, int v) {
    if (l == NULL) return NULL;              /* liste vide : absent           */
    if (l->valeur == v) return l;           /* trouvé en tête                */
    return rechercher_rec(l->suivant, v);   /* sinon on cherche dans la queue */
}
        