
/* Insère x dans l'ABR a et renvoie la racine de l'arbre obtenu.
   Utilisation : a = inserer(a, x); */
Arbre inserer(Arbre a, int x) {
    if (a == NULL)
        return nouveau_noeud(x, NULL, NULL);  /* nouvelle feuille */
    if (x < a->cle)
        a->gauche = inserer(a->gauche, x);    /* on rebranche à gauche */
    else if (x > a->cle)
        a->droit = inserer(a->droit, x);      /* on rebranche à droite */
    /* si x == a->cle : déjà présente, rien à faire */
    return a;
}

int main(void) {
    int cles[] = {8, 3, 10, 1, 6, 14, 4, 7, 13};
    Arbre a = NULL;                           /* arbre vide au départ */
    for (int i = 0; i < 9; i++)
        a = inserer(a, cles[i]);
    infixe(a);                                /* affiche 1 3 4 6 7 8 10 13 14 */
    liberer(a);
    return 0;
}
