void liberer_liste(Cellule *c)
{
    while (c != NULL) {
        Cellule *suivant = c->suivant;  /* sauvegarder le lien AVANT free */
        free(c);
        c = suivant;
    }
}