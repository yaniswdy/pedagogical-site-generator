
int taille(Arbre a) {
    if (a == NULL) return 0;
    return 1 + taille(a->gauche) + taille(a->droit);
}

int max(int x, int y) { return x > y ? x : y; }

/* Hauteur en nombre d'arêtes ; -1 pour l'arbre vide. */
int hauteur(Arbre a) {
    if (a == NULL) return -1;
    return 1 + max(hauteur(a->gauche), hauteur(a->droit));
}
