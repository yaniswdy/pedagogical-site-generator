
Liste copier(Liste l) {
    Liste copie = NULL;
    Liste *fin = &copie;          /* au début : on accroche à la tête de la copie */
    for (Maillon *p = l; p != NULL; p = p->suivant) {
        *fin = creer_maillon(p->valeur);
        fin = &(*fin)->suivant;  /* la prochaine fois : au suivant du nouveau */
    }
    return copie;
}
        