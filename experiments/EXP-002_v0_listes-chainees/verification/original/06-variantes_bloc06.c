
/* ----- Pile : la liste elle-même, la tête est le sommet ----- */
typedef Liste Pile;

void empiler(Pile *p, int v)  { ajouter_tete(p, v); }
bool depiler(Pile *p, int *v) { return supprimer_tete(p, v); }

/* ----- File : la structure File du §6.1 ----- */
void enfiler(File *f, int v) { ajouter_fin(f, v); }

bool defiler(File *f, int *v) {
    if (f->tete == NULL) return false;
    Maillon *a_suppr = f->tete;
    *v = a_suppr->valeur;
    f->tete = a_suppr->suivant;
    if (f->tete == NULL) f->queue = NULL;   /* la file est devenue vide : invariant ! */
    free(a_suppr);
    f->taille--;
    return true;
}
    