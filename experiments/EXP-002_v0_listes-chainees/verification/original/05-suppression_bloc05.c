
void liberer(Liste *pl) {
    Maillon *p = *pl;
    while (p != NULL) {
        Maillon *suiv = p->suivant; /* 1. mémoriser */
        free(p);                     /* 2. libérer   */
        p = suiv;                    /* 3. avancer   */
    }
    *pl = NULL;  /* la liste de l'appelant est vide */
}
        