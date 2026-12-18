
Liste fusionner_rec(Liste a, Liste b) {
    if (a == NULL) return b;
    if (b == NULL) return a;
    if (a->valeur <= b->valeur) {
        a->suivant = fusionner_rec(a->suivant, b);
        return a;
    }
    b->suivant = fusionner_rec(a, b->suivant);
    return b;
}
        