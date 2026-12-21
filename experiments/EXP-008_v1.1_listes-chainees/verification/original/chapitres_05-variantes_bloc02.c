void retirer_d(ListeD *l, CelluleD *c)
{
    if (c->prec == NULL) {
        l->tete = c->suivant;   /* c était la tête */
    } else {
        c->prec->suivant = c->suivant;
    }
    if (c->suivant == NULL) {
        l->queue = c->prec;     /* c était la queue */
    } else {
        c->suivant->prec = c->prec;
    }
    free(c);
}