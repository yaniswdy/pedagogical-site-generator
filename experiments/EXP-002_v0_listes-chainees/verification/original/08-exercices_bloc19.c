
void ajouter_queue_bug(Liste l, int v) {
    Maillon *m = malloc(sizeof(Maillon *));
    m->valeur = v;
    Maillon *p = l;
    while (p != NULL)
        p = p->suivant;
    p->suivant = m;
}
      