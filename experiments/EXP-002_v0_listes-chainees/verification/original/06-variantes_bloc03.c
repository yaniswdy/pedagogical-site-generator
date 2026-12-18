
void inserer_apres(ListeD *l, MaillonD *p, int v) {
    MaillonD *m = malloc(sizeof *m);
    if (m == NULL) exit(EXIT_FAILURE);
    m->valeur = v;
    m->prec = p;
    m->suiv = p->suiv;
    if (p->suiv != NULL) p->suiv->prec = m;
    else l->queue = m;                    /* p était le dernier */
    p->suiv = m;
}

/* Suppression d'un maillon connu : O(1), aucun parcours ! */
void supprimer_maillon(ListeD *l, MaillonD *m) {
    if (m->prec != NULL) m->prec->suiv = m->suiv;
    else l->tete = m->suiv;               /* m était la tête  */
    if (m->suiv != NULL) m->suiv->prec = m->prec;
    else l->queue = m->prec;              /* m était la queue */
    free(m);
}
    