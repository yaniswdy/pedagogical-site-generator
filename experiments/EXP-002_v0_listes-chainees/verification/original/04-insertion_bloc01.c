
void inserer_tete_faux(Liste l, int v) {
    Maillon *m = creer_maillon(v);
    m->suivant = l;
    l = m;              /* modifie la COPIE locale de la tête... */
}                       /* ...qui disparaît ici                  */

int main(void) {
    Liste l = NULL;
    inserer_tete_faux(l, 5);
    afficher(l);        /* affiche [] : la liste de main est toujours vide ! */
}
    