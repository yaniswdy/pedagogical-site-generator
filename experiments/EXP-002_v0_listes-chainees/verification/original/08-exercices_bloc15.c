
void supprimer_doublons(Liste l) {
    Maillon *p = l;
    while (p != NULL && p->suivant != NULL) {
        if (p->valeur == p->suivant->valeur) {
            Maillon *a_suppr = p->suivant;
            p->suivant = a_suppr->suivant;
            free(a_suppr);        /* p ne bouge pas : il peut y avoir un 3e exemplaire */
        } else {
            p = p->suivant;
        }
    }
}
        