
typedef struct {
    Maillon *tete;
    Maillon *queue;    /* dernier maillon (NULL si la liste est vide) */
    int taille;
} File;                /* on verra plus bas pourquoi ce nom */

void initialiser(File *f) {
    f->tete = f->queue = NULL;
    f->taille = 0;
}

/* Ajout en queue en O(1) : plus aucun parcours. */
void ajouter_fin(File *f, int v) {
    Maillon *m = creer_maillon(v);
    if (f->queue == NULL)         /* liste vide : m est à la fois tête et queue */
        f->tete = m;
    else
        f->queue->suivant = m;   /* on accroche m après l'ancien dernier       */
    f->queue = m;
    f->taille++;
}
    