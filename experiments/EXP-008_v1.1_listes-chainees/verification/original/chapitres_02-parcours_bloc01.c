void afficher(Cellule *liste)
{
    for (Cellule *p = liste; p != NULL; p = p->suivant) {
        printf("%d -> ", p->valeur);
    }
    printf("NULL\n");
}