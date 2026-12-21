int taille_liste(Cellule *pile)
{
    int n = 0;
    while (pile != NULL) {     /* pile est une copie locale : la modifier ne change pas la pile de l'appelant */
        n++;
        pile = pile->suivant;
    }
    return n;
}