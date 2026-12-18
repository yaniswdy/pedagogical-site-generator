
void afficher_envers(Liste l) {
    if (l == NULL) return;
    afficher_envers(l->suivant);   /* d'abord toute la suite...       */
    printf("%d ", l->valeur);      /* ...puis l'élément courant       */
}
        