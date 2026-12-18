
Liste inverser(Liste l) {
    Maillon *prec = NULL;              /* partie déjà inversée (vide au départ) */
    Maillon *cour = l;                 /* maillon à traiter                     */
    while (cour != NULL) {
        Maillon *suiv = cour->suivant; /* 1. sauvegarder la suite      */
        cour->suivant = prec;          /* 2. retourner la flèche       */
        prec = cour;                    /* 3. avancer prec...           */
        cour = suiv;                    /*    ...et cour                */
    }
    return prec;                        /* prec = ancien dernier maillon */
}
            