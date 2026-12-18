/* AJOUT ÉVALUATEUR (protocole §5 bis) — EXP-004
   Inclut les 15 blocs C du site, non modifiés, dans un ordre où chaque fonction est déclarée
   avant usage. Les allocations sont comptées pour détecter les fuites (pas d'ASan sous MinGW). */
#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int vivants = 0;
static void *compte_malloc(size_t n) { vivants++; return malloc(n); }
static void compte_free(void *p) { if (p) vivants--; free(p); }
#define malloc compte_malloc
#define free compte_free

#include "../original/introduction_bloc02.c"
#include "../original/introduction_bloc03.c"
#include "../original/introduction_bloc05.c"
#include "../original/definition_bloc02.c"
#include "../original/recherche_bloc02.c"
#include "../original/recherche_bloc04.c"
#include "../original/recherche_bloc06.c"
#include "../original/recherche_bloc08.c"
#define main main_site
#include "../original/insertion_bloc02.c"
#undef main
#include "../original/insertion_bloc04.c"
#include "../original/suppression_bloc02.c"
#include "../original/complexite_bloc02.c"
#include "../original/complexite_bloc04.c"
#include "../original/exercices_bloc04.c"
#include "../original/exercices_bloc07.c"

static int ok = 0, ko = 0;
#define V(c) do { if (c) ok++; else { ko++; printf("ECART l.%d : %s\n", __LINE__, #c); } } while (0)

int main(void) {
    printf("main du site (annonce 1 3 4 6 7 8 10 13 14) : ");
    main_site();
    printf("\n");

    Arbre e = exemple();
    V(taille(e) == 9 && hauteur(e) == 3 && est_abr(e));
    V(minimum(e)->cle == 1 && maximum(e)->cle == 14);
    V(rechercher(e, 13)->cle == 13 && rechercher(e, 5) == NULL);
    V(rechercher_iter(e, 13)->cle == 13 && rechercher_iter(e, 5) == NULL);
    V(successeur(e, 8)->cle == 10 && successeur(e, 5)->cle == 6 && successeur(e, 14) == NULL);
    e = rotation_gauche(rotation_droite(e));
    V(e->cle == 8 && taille(e) == 9 && est_abr(e));
    e->gauche->droit->cle = 9;                 /* 9 dans le sous-arbre gauche de 8 */
    V(!est_abr(e));
    liberer(e);

    /* arbre vide et un seul nœud */
    Arbre a = NULL;
    V(taille(a) == 0 && hauteur(a) == -1 && est_abr(a) && rechercher(a, 1) == NULL && successeur(a, 1) == NULL);
    a = supprimer(a, 1); V(a == NULL); liberer(a);
    a = inserer(a, 5); a = inserer(a, 5); V(taille(a) == 1 && hauteur(a) == 0);
    a = supprimer(a, 5); V(a == NULL);

    /* 2000 opérations aléatoires comparées à un tableau de présence */
    bool present[50] = {false}; int n = 0; bool accord = true;
    srand(1);
    for (int i = 0; i < 2000; i++) {
        int x = rand() % 50, op = rand() % 3;
        if (op == 0) a = inserer(a, x); else if (op == 1) inserer_iter(&a, x); else a = supprimer(a, x);
        if (op < 2 && !present[x]) { present[x] = true; n++; }
        if (op == 2 && present[x]) { present[x] = false; n--; }
        if (taille(a) != n || !est_abr(a)) accord = false;
        for (int k = 0; k < 50; k++)
            if ((rechercher(a, k) != NULL) != present[k] || (rechercher_iter(a, k) != NULL) != present[k]) accord = false;
    }
    V(accord);
    liberer(a);

    int t[] = {5, 2, 9, 1, 7}, trie[] = {1, 2, 5, 7, 9};
    tri_abr(t, 5); V(memcmp(t, trie, sizeof t) == 0);
    tri_abr(t, 0);
    a = construire(trie, 0, 5); V(taille(a) == 5 && hauteur(a) == 2 && est_abr(a)); liberer(a);
    V(construire(trie, 0, 0) == NULL);
    V(vivants == 0);                           /* aucune fuite, aucun double free compté */
    printf("conformes : %d ; ecarts : %d ; blocs non liberes : %d\n", ok, ko, vivants);

    /* Clé INT_MIN / INT_MAX : (long)cle - 1 dépasse si long fait 32 bits (Windows) */
    printf("sizeof(long) = %d ; est_abr(racine INT_MIN, fils gauche 5), attendu 0 : ", (int)sizeof(long));
    fflush(stdout);
    a = nouveau_noeud(INT_MIN, nouveau_noeud(5, NULL, NULL), NULL);
    printf("%d\n", est_abr(a));
    liberer(a);
    return ko != 0;
}
