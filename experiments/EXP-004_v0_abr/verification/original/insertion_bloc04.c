
/* Version itérative avec un pointeur de pointeur : p désigne
   « la case mémoire où se trouve le lien à suivre ».
   Plus besoin de traiter à part l'arbre vide ni de retenir le père. */
void inserer_iter(Arbre *p, int x) {
    while (*p != NULL) {
        if (x == (*p)->cle) return;           /* déjà présente */
        p = (x < (*p)->cle) ? &(*p)->gauche : &(*p)->droit;
    }
    *p = nouveau_noeud(x, NULL, NULL);        /* on écrit dans le lien vide */
}

/* Utilisation : Arbre a = NULL; inserer_iter(&a, 8); inserer_iter(&a, 3); */
