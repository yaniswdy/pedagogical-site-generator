
Liste tete = NULL;                       /* étape 1 : liste vide      */
Maillon *a = creer_maillon(3);           /* étape 2                   */
Maillon *b = creer_maillon(7);
Maillon *c = creer_maillon(12);
a->suivant = b;                         /* étape 3 : on chaîne       */
b->suivant = c;
tete = a;                                /* étape 4 : on donne la tête */
    