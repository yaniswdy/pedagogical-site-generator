bool inserer_chainee(TableChainee *t, int cle)
{
    if (chercher_chainee(t, cle)) {
        return false;
    }
    Maillon *m = malloc(sizeof(Maillon));
    if (m == NULL) {
        return false;
    }
    int i = hacher_chainee(cle);
    m->cle = cle;
    m->suivant = t->cases[i];   /* l'ancienne tête devient le second maillon */
    t->cases[i] = m;
    t->taille++;
    return true;
}