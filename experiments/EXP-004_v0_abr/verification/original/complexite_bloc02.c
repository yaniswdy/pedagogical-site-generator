
/* Remplit t[i], t[i+1], ... avec les clés de a dans l'ordre infixe ;
   renvoie l'indice de la prochaine case libre. */
int remplir(Arbre a, int t[], int i) {
    if (a == NULL) return i;
    i = remplir(a->gauche, t, i);
    t[i++] = a->cle;
    return remplir(a->droit, t, i);
}

void tri_abr(int t[], int n) {
    Arbre a = NULL;
    for (int i = 0; i < n; i++)
        a = inserer(a, t[i]);
    remplir(a, t, 0);
    liberer(a);
}
