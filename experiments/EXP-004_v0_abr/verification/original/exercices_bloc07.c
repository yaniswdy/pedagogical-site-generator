
/* ABR de hauteur minimale contenant t[debut..fin-1] (t trié). */
Arbre construire(const int t[], int debut, int fin) {
    if (debut >= fin) return NULL;
    int m = debut + (fin - debut) / 2;    /* évite un dépassement de capacité */
    return nouveau_noeud(t[m],
                         construire(t, debut, m),
                         construire(t, m + 1, fin));
}
/* Appel : Arbre a = construire(t, 0, n); */
