
void afficher(Liste l) {
    Maillon *p = l;
    printf("[");
    while (p != NULL) {
        printf("%d", p->valeur);
        if (p->suivant != NULL) printf(" -> ");   /* pas de flèche après le dernier */
        p = p->suivant;
    }
    printf("]\n");
}

int longueur(Liste l) {
    int n = 0;
    for (Maillon *p = l; p != NULL; p = p->suivant)
        n++;                      /* un tour de boucle = un maillon */
    return n;
}
        