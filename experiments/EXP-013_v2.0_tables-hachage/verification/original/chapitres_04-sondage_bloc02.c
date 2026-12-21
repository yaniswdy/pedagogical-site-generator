/* Toutes les cases deviennent VIDE : la table ne contient aucune clé. */
void initialiser(Table *t)
{
    for (int i = 0; i < CAPACITE; i++) {
        t->cles[i] = VIDE;
    }
    t->taille = 0;
}