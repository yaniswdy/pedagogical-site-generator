/* AJOUT ÉVALUATEUR — EXP-002 : extraits C du site absents de site/code/, plus cas limites de liste.c.
   Code original inclus tel quel ; seuls des renommages par #define évitent les doublons avec liste.c. */
#define main main_liste
#include "../original/liste.c"
#undef main
#include "../original/01-motivation_bloc01.c"
#define longueur_rec longueur_rec_html
#include "../original/03-parcours_bloc08.c"
#undef longueur_rec
#include "../original/08-exercices_bloc04.c"
#include <assert.h>

static Liste construction_manuelle(void) {
#include "../original/02-structure_bloc08.c"
    return tete;
}

int main(void) {
    int t[6] = {1, 2, 4, 5}, n = 4;
    inserer_tableau(t, &n, 2, 3); inserer_tableau(t, &n, 0, 0);
    printf("inserer_tableau : n=%d [%d %d %d %d %d %d]\n", n, t[0], t[1], t[2], t[3], t[4], t[5]); /* 0 1 2 3 4 5 */

    Liste l = construction_manuelle();
    printf("construction manuelle : "); afficher(l);                                   /* [3 -> 7 -> 12] */
    printf("longueur_rec html : %d ; vide : %d\n", longueur_rec_html(l), longueur_rec_html(NULL));
    printf("rechercher_rec 7 : %s ; 8 : %s ; liste vide : %s\n", rechercher_rec(l, 7) ? "trouvé" : "absent",
           rechercher_rec(l, 8) ? "trouvé" : "absent", rechercher_rec(NULL, 1) ? "trouvé" : "absent");
    ajouter_queue(&l, 7);
    printf("occurrences de 7 : %d ; de 5 : %d ; liste vide : %d\n", occurrences(l, 7), occurrences(l, 5), occurrences(NULL, 7));

    /* cas limites de liste.c */
    Liste v = NULL; int x;
    int st = supprimer_tete(&v, &x), sv = supprimer_valeur(&v, 1), sp = supprimer_valeur_pp(&v, 1);
    printf("vide : est_vide=%d longueur=%d supprimer_tete=%d supprimer_valeur=%d supprimer_valeur_pp=%d\n",
           est_vide(v), longueur(v), st, sv, sp);
    int r1 = inserer_position(&v, 1, 9);   /* une instruction par appel : ordre d'évaluation */
    int r0 = inserer_position(&v, 0, 9);
    printf("inserer_position(vide, 1) = %d ; puis (vide, 0) = %d -> ", r1, r0); afficher(v);
    printf("supprimer_valeur seul élément = %d -> ", supprimer_valeur(&v, 9)); afficher(v);
    inserer_trie(&v, 5); inserer_trie(&v, 1); inserer_trie(&v, 9); inserer_trie(&v, 5);
    printf("inserer_trie : "); afficher(v);                                          /* [1 -> 5 -> 5 -> 9] */
    printf("supprimer_valeur_pp dernier = %d -> ", supprimer_valeur_pp(&v, 9)); afficher(v);
    liberer(&v); liberer(&v);
    printf("liberer deux fois : l=%s\n", v == NULL ? "NULL" : "non NULL");
    liberer(&l);
    return 0;
}
