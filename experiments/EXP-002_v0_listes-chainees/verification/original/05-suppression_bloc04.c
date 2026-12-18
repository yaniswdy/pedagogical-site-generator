
void liberer_faux(Liste l) {
    Maillon *p = l;
    while (p != NULL) {
        free(p);
        p = p->suivant;  /* p est déjà libéré ! */
    }
}
        