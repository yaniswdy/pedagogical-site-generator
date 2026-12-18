
Arbre rechercher_iter(Arbre a, int x) {
    while (a != NULL && a->cle != x) {
        if (x < a->cle)
            a = a->gauche;
        else
            a = a->droit;
    }
    return a;       /* NULL si on est tombé sur un sous-arbre vide */
}
