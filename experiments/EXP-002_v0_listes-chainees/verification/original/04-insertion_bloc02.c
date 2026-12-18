
/* Usage : l = inserer_tete(l, 5); */
Liste inserer_tete(Liste l, int v) {
    Maillon *m = creer_maillon(v);
    m->suivant = l;
    return m;            /* c'est l'appelant qui met à jour sa variable */
}
    