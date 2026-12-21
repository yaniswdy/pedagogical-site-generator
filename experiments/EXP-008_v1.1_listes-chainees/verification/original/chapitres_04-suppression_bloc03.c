void liberer(Cellule **liste)
{
    Cellule *p = *liste;
    while (p != NULL) {
        Cellule *suite = p->suivant; /* sauvegarder la suite avant free */
        free(p);
        p = suite;
    }
    *liste = NULL;              /* plus de pointeur pendant */
}