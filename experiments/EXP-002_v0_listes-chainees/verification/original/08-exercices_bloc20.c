
void ajouter_queue(Liste *pl, int v) {
    Maillon *m = creer_maillon(v);     /* corrige 1, 2 et 3 */
    if (*pl == NULL) {                 /* corrige 5         */
        *pl = m;
        return;
    }
    Maillon *p = *pl;
    while (p->suivant != NULL)        /* corrige 4         */
        p = p->suivant;
    p->suivant = m;
}
        