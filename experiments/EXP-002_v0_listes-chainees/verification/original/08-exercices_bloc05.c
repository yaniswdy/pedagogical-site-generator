
bool nieme(Liste l, int n, int *res) {
    if (n < 0) return false;
    Maillon *p = l;
    for (int i = 0; i < n && p != NULL; i++)   /* au plus n pas */
        p = p->suivant;
    if (p == NULL) return false;                 /* liste trop courte */
    *res = p->valeur;
    return true;
}
        