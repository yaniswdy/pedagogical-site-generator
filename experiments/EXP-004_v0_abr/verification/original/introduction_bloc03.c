
void liberer(Arbre a) {
    if (a == NULL) return;
    liberer(a->gauche);   /* d'abord les sous-arbres... */
    liberer(a->droit);
    free(a);              /* ...puis le nœud lui-même   */
}
