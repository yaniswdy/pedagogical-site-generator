
void ajouter_queue(Liste *pl, int v) {
    Maillon *m = creer_maillon(v);    /* m->suivant vaut déjà NULL */
    if (*pl == NULL) {                /* liste vide : m devient la tête */
        *pl = m;
        return;
    }
    Maillon *p = *pl;
    while (p->suivant != NULL)       /* on s'arrête SUR le dernier maillon */
        p = p->suivant;
    p->suivant = m;
}
        