int compter_rec(Cellule *liste)
{
    if (liste == NULL) {
        return 0;               /* cas d'arrêt : la liste vide */
    }
    return 1 + compter_rec(liste->suivant);
}