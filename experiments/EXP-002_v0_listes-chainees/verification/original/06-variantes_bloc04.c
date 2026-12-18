
void afficher_circulaire(Liste l) {
    if (l == NULL) { printf("[]\n"); return; }
    Maillon *p = l;
    do {
        printf("%d ", p->valeur);
        p = p->suivant;
    } while (p != l);           /* on s'arrête quand on est revenu au début */
    printf("\n");
}
    