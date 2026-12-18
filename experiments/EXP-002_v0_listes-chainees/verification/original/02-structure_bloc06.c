
/* Alloue un maillon isolé (suivant = NULL). */
Maillon *creer_maillon(int v) {
    Maillon *m = malloc(sizeof(Maillon));   /* taille d'un MAILLON, pas d'un pointeur */
    if (m == NULL) {                        /* l'allocation peut échouer */
        fprintf(stderr, "Erreur : mémoire insuffisante\n");
        exit(EXIT_FAILURE);
    }
    m->valeur = v;
    m->suivant = NULL;                     /* jamais de champ non initialisé ! */
    return m;
}

bool est_vide(Liste l) {
    return l == NULL;
}
        