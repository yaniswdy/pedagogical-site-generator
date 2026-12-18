
/* Usage : ajouter_tete(&l, 5); */
void ajouter_tete(Liste *pl, int v) {
    Maillon *m = creer_maillon(v);
    m->suivant = *pl;    /* *pl : la tête de l'appelant              */
    *pl = m;             /* on modifie directement la variable de l'appelant */
}
    