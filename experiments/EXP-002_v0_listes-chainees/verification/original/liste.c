/* ==========================================================
   liste.c — Listes simplement chaînées d'entiers
   Code complet du cours (chapitres 2 à 5).

   Compilation :  gcc -Wall -Wextra -std=c99 -o liste liste.c
   Vérification mémoire (Linux) :  valgrind --leak-check=full ./liste
   ========================================================== */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/* ---------- Chapitre 2 : la structure ---------- */

typedef struct Maillon {
    int valeur;                 /* la donnée stockée            */
    struct Maillon *suivant;    /* adresse du maillon suivant   */
} Maillon;

typedef Maillon *Liste;         /* une liste = adresse du 1er maillon */

/* Alloue un maillon isolé (suivant = NULL). */
Maillon *creer_maillon(int v) {
    Maillon *m = malloc(sizeof(Maillon));
    if (m == NULL) {                    /* l'allocation peut échouer */
        fprintf(stderr, "Erreur : mémoire insuffisante\n");
        exit(EXIT_FAILURE);
    }
    m->valeur = v;
    m->suivant = NULL;
    return m;
}

bool est_vide(Liste l) {
    return l == NULL;
}

/* ---------- Chapitre 3 : parcours ---------- */

void afficher(Liste l) {
    Maillon *p = l;
    printf("[");
    while (p != NULL) {
        printf("%d", p->valeur);
        if (p->suivant != NULL) printf(" -> ");
        p = p->suivant;
    }
    printf("]\n");
}

int longueur(Liste l) {
    int n = 0;
    for (Maillon *p = l; p != NULL; p = p->suivant)
        n++;
    return n;
}

int longueur_rec(Liste l) {
    if (l == NULL) return 0;
    return 1 + longueur_rec(l->suivant);
}

/* Renvoie l'adresse du premier maillon contenant v, ou NULL. */
Maillon *rechercher(Liste l, int v) {
    Maillon *p = l;
    while (p != NULL && p->valeur != v)
        p = p->suivant;
    return p;
}

/* ---------- Chapitre 4 : insertion ---------- */

/* Version 1 : on renvoie la nouvelle tête. Usage : l = inserer_tete(l, 5); */
Liste inserer_tete(Liste l, int v) {
    Maillon *m = creer_maillon(v);
    m->suivant = l;
    return m;
}

/* Version 2 : on passe l'adresse de la tête. Usage : ajouter_tete(&l, 5); */
void ajouter_tete(Liste *pl, int v) {
    Maillon *m = creer_maillon(v);
    m->suivant = *pl;
    *pl = m;
}

void ajouter_queue(Liste *pl, int v) {
    Maillon *m = creer_maillon(v);
    if (*pl == NULL) {              /* liste vide : m devient la tête */
        *pl = m;
        return;
    }
    Maillon *p = *pl;
    while (p->suivant != NULL)      /* on s'arrête SUR le dernier maillon */
        p = p->suivant;
    p->suivant = m;
}

/* Insère v pour qu'il occupe la position pos (0 = tête).
   Renvoie false si pos est invalide (pos < 0 ou pos > longueur). */
bool inserer_position(Liste *pl, int pos, int v) {
    if (pos < 0) return false;
    if (pos == 0) {
        ajouter_tete(pl, v);
        return true;
    }
    Maillon *p = *pl;
    for (int i = 0; i < pos - 1 && p != NULL; i++)   /* p -> maillon pos-1 */
        p = p->suivant;
    if (p == NULL) return false;
    Maillon *m = creer_maillon(v);
    m->suivant = p->suivant;        /* 1) le nouveau pointe vers la suite */
    p->suivant = m;                 /* 2) le précédent pointe vers lui    */
    return true;
}

/* Insertion dans une liste triée par ordre croissant. */
void inserer_trie(Liste *pl, int v) {
    Liste *pp = pl;                 /* pp : adresse du champ à modifier */
    while (*pp != NULL && (*pp)->valeur < v)
        pp = &(*pp)->suivant;
    Maillon *m = creer_maillon(v);
    m->suivant = *pp;
    *pp = m;
}

/* ---------- Chapitre 5 : suppression ---------- */

/* Supprime la tête et renvoie sa valeur dans *v. false si liste vide. */
bool supprimer_tete(Liste *pl, int *v) {
    if (*pl == NULL) return false;
    Maillon *a_suppr = *pl;
    if (v != NULL) *v = a_suppr->valeur;
    *pl = a_suppr->suivant;         /* on raccroche AVANT de libérer */
    free(a_suppr);
    return true;
}

/* Supprime la première occurrence de v. Renvoie true si trouvée. */
bool supprimer_valeur(Liste *pl, int v) {
    if (*pl == NULL) return false;
    if ((*pl)->valeur == v) return supprimer_tete(pl, NULL);
    Maillon *prec = *pl;
    while (prec->suivant != NULL && prec->suivant->valeur != v)
        prec = prec->suivant;
    if (prec->suivant == NULL) return false;   /* v absent */
    Maillon *a_suppr = prec->suivant;
    prec->suivant = a_suppr->suivant;          /* court-circuit */
    free(a_suppr);
    return true;
}

/* Même chose avec un pointeur de pointeur : pas de cas particulier. */
bool supprimer_valeur_pp(Liste *pl, int v) {
    Liste *pp = pl;
    while (*pp != NULL && (*pp)->valeur != v)
        pp = &(*pp)->suivant;
    if (*pp == NULL) return false;
    Maillon *a_suppr = *pp;
    *pp = a_suppr->suivant;
    free(a_suppr);
    return true;
}

void liberer(Liste *pl) {
    Maillon *p = *pl;
    while (p != NULL) {
        Maillon *suiv = p->suivant;    /* on mémorise la suite...      */
        free(p);                       /* ...avant de libérer p        */
        p = suiv;
    }
    *pl = NULL;                        /* plus de pointeur pendant     */
}

/* ---------- Programme de test ---------- */

#ifndef SANS_MAIN
int main(void) {
    Liste l = NULL;                    /* TOUJOURS initialiser à NULL ! */

    ajouter_queue(&l, 7);
    ajouter_queue(&l, 12);
    ajouter_tete(&l, 3);
    l = inserer_tete(l, 1);
    afficher(l);                                   /* [1 -> 3 -> 7 -> 12] */
    printf("longueur = %d (rec : %d)\n", longueur(l), longueur_rec(l));

    inserer_position(&l, 2, 5);
    afficher(l);                                   /* [1 -> 3 -> 5 -> 7 -> 12] */
    printf("inserer en 99 : %s\n", inserer_position(&l, 99, 0) ? "ok" : "refusé");

    inserer_trie(&l, 0);
    inserer_trie(&l, 6);
    inserer_trie(&l, 20);
    afficher(l);                                   /* [0 -> 1 -> 3 -> 5 -> 6 -> 7 -> 12 -> 20] */

    Maillon *m = rechercher(l, 7);
    printf("rechercher 7 : %s\n", m != NULL ? "trouvé" : "absent");
    printf("rechercher 8 : %s\n", rechercher(l, 8) != NULL ? "trouvé" : "absent");

    int v;
    supprimer_tete(&l, &v);
    printf("tête supprimée : %d\n", v);
    supprimer_valeur(&l, 6);
    supprimer_valeur_pp(&l, 20);
    supprimer_valeur(&l, 42);
    afficher(l);                                   /* [1 -> 3 -> 5 -> 7 -> 12] */

    liberer(&l);
    afficher(l);                                   /* [] */
    return 0;
}
#endif
