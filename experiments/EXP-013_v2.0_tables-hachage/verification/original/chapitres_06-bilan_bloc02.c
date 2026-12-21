/* Rehachage : capacité 2c + 1. Chaque clé est réinsérée, car son
   indice cle % capacite change avec la capacité. */
static bool agrandir(TableDyn *t)
{
    int ancienne_capacite = t->capacite;
    int *anciennes = t->cles;
    int *cles = nouvelles_cases(2 * ancienne_capacite + 1);
    if (cles == NULL) {
        return false;               /* l'ancienne table reste utilisable */
    }
    t->cles = cles;
    t->capacite = 2 * ancienne_capacite + 1;
    t->taille = 0;
    for (int i = 0; i < ancienne_capacite; i++) {
        if (anciennes[i] != LIBRE) {
            placer(t, anciennes[i]);
        }
    }
    free(anciennes);
    return true;
}