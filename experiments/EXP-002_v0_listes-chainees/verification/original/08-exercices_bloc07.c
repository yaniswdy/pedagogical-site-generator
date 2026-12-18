
void mystere(Liste l) {
    while (l != NULL && l->suivant != NULL) {
        printf("%d ", l->valeur);
        l = l->suivant->suivant;
    }
    if (l != NULL) printf("%d", l->valeur);
    printf("\n");
}
      