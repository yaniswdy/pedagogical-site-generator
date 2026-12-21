void afficher(File *f)
{
    for (int i = 0; i < f->taille; i++) {
        printf("%d ", f->donnees[(f->tete + i) % CAPACITE]);
    }
    printf("\n");
}