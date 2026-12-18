
/* Insère v à la position pos dans t, qui contient *n éléments
   (on suppose qu'il reste au moins une case libre). */
void inserer_tableau(int t[], int *n, int pos, int v) {
    for (int i = *n; i > pos; i--)   /* décalage vers la droite,     */
        t[i] = t[i - 1];               /* en partant de la fin         */
    t[pos] = v;
    (*n)++;
}
    