
int occurrences(Liste l, int v) {
    if (l == NULL) return 0;
    if (l->valeur == v) return 1 + occurrences(l->suivant, v);
    return occurrences(l->suivant, v);
}
        