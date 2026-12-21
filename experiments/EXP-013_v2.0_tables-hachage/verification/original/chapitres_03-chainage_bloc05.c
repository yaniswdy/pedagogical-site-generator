void liberer_chainee(TableChainee *t)
{
    for (int i = 0; i < NB_CASES; i++) {
        Maillon *m = t->cases[i];
        while (m != NULL) {
            Maillon *suivant = m->suivant;  /* à lire AVANT free */
            free(m);
            m = suivant;
        }
        t->cases[i] = NULL;
    }
    t->taille = 0;
}