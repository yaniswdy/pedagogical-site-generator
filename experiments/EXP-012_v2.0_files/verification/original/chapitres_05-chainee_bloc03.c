bool fc_defiler(FileChainee *f)
{
    if (f->tete == NULL) {
        return false;
    }
    Maillon *ancien = f->tete;
    f->tete = ancien->suivant;
    if (f->tete == NULL) {
        f->queue = NULL;                                /* la file devient vide : queue ne doit pas pendre */
    }
    free(ancien);
    f->taille--;
    return true;
}