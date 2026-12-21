/* Parcours infixe : gauche, racine, droite. Affiche les clés en ordre croissant. */
void afficher_infixe(Noeud *racine)
{
    if (racine == NULL) {
        return;
    }
    afficher_infixe(racine->gauche);
    printf("%d ", racine->cle);
    afficher_infixe(racine->droit);
}