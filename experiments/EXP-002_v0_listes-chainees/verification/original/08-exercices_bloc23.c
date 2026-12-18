
void ajouter_queue_d(ListeD *l, int v) {
    MaillonD *m = malloc(sizeof(MaillonD));
    if (m == NULL) exit(EXIT_FAILURE);
    m->valeur = v;
    m->suiv = NULL;
    m->prec = l->queue;
    if (l->queue != NULL) l->queue->suiv = m;
    else l->tete = m;                       /* la liste était vide */
    l->queue = m;
}

void supprimer_maillon_d(ListeD *l, MaillonD *m) {
    if (m->prec != NULL) m->prec->suiv = m->suiv;
    else l->tete = m->suiv;                 /* m était la tête  */
    if (m->suiv != NULL) m->suiv->prec = m->prec;
    else l->queue = m->prec;                /* m était la queue */
    free(m);
}

void afficher_d(ListeD l) {
    printf("[");
    for (MaillonD *p = l.tete; p != NULL; p = p->suiv)
        printf("%d%s", p->valeur, p->suiv ? " <-> " : "");
    printf("]  à l'envers : [");
    for (MaillonD *p = l.queue; p != NULL; p = p->prec)
        printf("%d%s", p->valeur, p->prec ? " <-> " : "");
    printf("]\n");
}
        