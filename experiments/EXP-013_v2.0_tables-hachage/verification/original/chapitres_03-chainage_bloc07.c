int longueur_max(TableChainee *t)
{
    int max = 0;
    for (int i = 0; i < NB_CASES; i++) {
        int n = 0;
        for (Maillon *m = t->cases[i]; m != NULL; m = m->suivant) {
            n++;
        }
        if (n > max) {
            max = n;
        }
    }
    return max;
}