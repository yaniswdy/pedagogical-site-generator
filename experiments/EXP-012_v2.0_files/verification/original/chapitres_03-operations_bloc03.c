bool defiler(File *f)
{
    if (est_vide(f)) {
        return false;                                   /* rien à retirer */
    }
    f->tete = (f->tete + 1) % CAPACITE;                 /* la tête avance d'une case, en faisant le tour */
    f->taille--;
    return true;
}

int premier(File *f)
{
    assert(!est_vide(f));                               /* précondition : au moins un élément */
    return f->donnees[f->tete];
}

int longueur(File *f)
{
    return f->taille;
}