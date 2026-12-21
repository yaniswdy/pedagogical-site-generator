/* AJOUT ÉVALUATEUR : vérifie deux affirmations du texte sur des codes fautifs.
   Ch. 3, exercice 1 : avec le test « taille > CAPACITE », enfiler dans une file pleine (tete = 3) écrase la tête et taille passe à 9.
   Ch. 3, erreur fréquente : avec un passage par valeur, la file de l'appelant reste inchangée. */
#include <stdio.h>
#include "file.h"

static bool enfiler_faux(File *f, int v) { if (f->taille > CAPACITE) return false; f->donnees[(f->tete + f->taille) % CAPACITE] = v; f->taille++; return true; }
static bool enfiler_par_valeur(File f, int v) { return enfiler(&f, v); }

int main(void)
{
    File f; initialiser(&f);
    for (int i = 0; i < 3; i++) { enfiler(&f, 0); defiler(&f); }       /* tete = 3 */
    for (int i = 1; i <= 8; i++) enfiler(&f, 10 * i);                   /* pleine, tête = 10 dans la case 3 */
    printf("avant : tete=%d taille=%d premier=%d\n", f.tete, f.taille, premier(&f));
    bool r = enfiler_faux(&f, 99);   /* appel séparé : l'ordre d'évaluation des arguments de printf n'est pas fixé */
    printf("enfiler_faux(99)=%d : tete=%d taille=%d premier=%d (case 3 = %d)\n", r, f.tete, f.taille, f.donnees[f.tete], f.donnees[3]);
    File g; initialiser(&g);
    bool rv = enfiler_par_valeur(g, 4);
    printf("enfiler_par_valeur=%d ; longueur de la file de l'appelant : %d\n", rv, longueur(&g));
    return 0;
}
