
Liste fusionner(Liste a, Liste b) {
    Maillon tete_fictive;               /* sentinelle sur la pile (pas de malloc) */
    Maillon *fin = &tete_fictive;      /* dernier maillon du résultat           */
    while (a != NULL && b != NULL) {
        if (a->valeur <= b->valeur) {
            fin->suivant = a;           /* on accroche la tête de a */
            a = a->suivant;
        } else {
            fin->suivant = b;
            b = b->suivant;
        }
        fin = fin->suivant;
    }
    fin->suivant = (a != NULL) ? a : b; /* l'une des deux est vide : on accroche l'autre */
    return tete_fictive.suivant;
}
        