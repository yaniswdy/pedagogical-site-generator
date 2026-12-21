bool enfiler(File *f, int v)
{
    if (est_pleine(f)) {
        return false;                                   /* aucune case libre */
    }
    int libre = (f->tete + f->taille) % CAPACITE;       /* première case libre, juste après le dernier */
    f->donnees[libre] = v;
    f->taille++;
    return true;
}