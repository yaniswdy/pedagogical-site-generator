
int occurrences(Liste l, int v) {
    if (l == NULL) return 0;                              /* cas de base   */
    return (l->valeur == v) + occurrences(l->suivant, v);
}
        