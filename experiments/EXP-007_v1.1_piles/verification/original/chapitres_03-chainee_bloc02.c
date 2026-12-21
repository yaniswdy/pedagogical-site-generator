bool empiler_c(Cellule **pile, int v)
{
    Cellule *nouvelle = malloc(sizeof(Cellule));
    if (nouvelle == NULL) {
        return false;           /* plus de mémoire : la pile est inchangée */
    }
    nouvelle->valeur = v;
    nouvelle->suivant = *pile;  /* l'ancien sommet passe dessous */
    *pile = nouvelle;           /* la nouvelle cellule devient le sommet */
    return true;
}