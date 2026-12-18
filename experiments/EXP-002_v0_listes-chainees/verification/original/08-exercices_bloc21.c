
bool a_un_cycle(Liste l) {
    Maillon *lent = l, *rapide = l;
    while (rapide != NULL && rapide->suivant != NULL) {
        lent = lent->suivant;
        rapide = rapide->suivant->suivant;
        if (lent == rapide) return true;    /* on compare des ADRESSES, pas des valeurs */
    }
    return false;                           /* le lièvre a trouvé la fin */
}
        