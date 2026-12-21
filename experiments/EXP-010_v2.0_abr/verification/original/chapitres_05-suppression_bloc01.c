bool supprimer(Noeud **racine, int cle)
{
    Noeud *n = *racine;
    if (n == NULL) {
        return false;                   /* clé absente */
    }
    if (cle < n->cle) {
        return supprimer(&n->gauche, cle);
    }
    if (cle > n->cle) {
        return supprimer(&n->droit, cle);
    }
    /* n contient la clé. Cas 1 et 2 : au plus un enfant. */
    if (n->gauche == NULL) {
        *racine = n->droit;             /* l'enfant droit (ou NULL) prend la place */
        free(n);
        return true;
    }
    if (n->droit == NULL) {
        *racine = n->gauche;
        free(n);
        return true;
    }
    /* Cas 3 : deux enfants. On recopie la clé du successeur (le minimum du
       sous-arbre droit), puis on supprime ce successeur, qui n'a pas d'enfant gauche. */
    n->cle = minimum(n->droit);
    return supprimer(&n->droit, n->cle);
}