bool chercher_chainee(TableChainee *t, int cle)
{
    for (Maillon *m = t->cases[hacher_chainee(cle)]; m != NULL; m = m->suivant) {
        if (m->cle == cle) {
            return true;
        }
    }
    return false;
}