    while (liste != NULL) {
        Cellule *suite = liste->suivant;  /* lire la suite AVANT free */
        free(liste);
        liste = suite;
    }