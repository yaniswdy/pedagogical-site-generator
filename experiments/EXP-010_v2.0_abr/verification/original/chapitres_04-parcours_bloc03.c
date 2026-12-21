/* Parcours postfixe : on libère les enfants avant le parent. */
void detruire(Noeud **racine)
{
    if (*racine == NULL) {
        return;
    }
    detruire(&(*racine)->gauche);
    detruire(&(*racine)->droit);
    free(*racine);
    *racine = NULL;                     /* plus de pointeur vers une zone libérée */
}