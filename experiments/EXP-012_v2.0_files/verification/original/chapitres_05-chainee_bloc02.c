bool fc_enfiler(FileChainee *f, int v)
{
    Maillon *m = malloc(sizeof(Maillon));
    if (m == NULL) {
        return false;                                   /* plus de mémoire : la file est inchangée */
    }
    m->valeur = v;
    m->suivant = NULL;                                  /* le nouveau maillon sera le dernier */
    if (f->queue == NULL) {
        f->tete = m;                                    /* file vide : il est aussi le premier */
    } else {
        f->queue->suivant = m;                          /* on l'accroche après l'ancien dernier */
    }
    f->queue = m;
    f->taille++;
    return true;
}