void initialiser(File *f)
{
    f->tete = 0;
    f->taille = 0;   /* les cases de donnees restent indéterminées : on ne les lit jamais */
}

bool est_vide(File *f)
{
    return f->taille == 0;
}

bool est_pleine(File *f)
{
    return f->taille == CAPACITE;
}