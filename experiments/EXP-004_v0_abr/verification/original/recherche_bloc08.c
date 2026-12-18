
/* Renvoie le nœud contenant la plus petite clé > x, ou NULL.
   x n'a pas besoin d'être présente dans l'arbre. */
Arbre successeur(Arbre a, int x) {
    Arbre candidat = NULL;
    while (a != NULL) {
        if (x < a->cle) {
            candidat = a;      /* plus grand que x : on le retient */
            a = a->gauche;     /* et on cherche plus petit à gauche */
        } else {
            a = a->droit;      /* trop petit (ou égal) : à droite */
        }
    }
    return candidat;
}
