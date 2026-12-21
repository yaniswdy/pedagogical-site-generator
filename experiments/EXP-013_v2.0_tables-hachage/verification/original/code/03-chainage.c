/* Table de hachage à chaînage : chaque case contient une liste chaînée. */
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

#define NB_CASES 5

typedef struct Maillon {
    int cle;
    struct Maillon *suivant;
} Maillon;

typedef struct {
    Maillon *cases[NB_CASES];   /* cases[i] : tête de la liste i, ou NULL */
    int taille;                 /* nombre total de clés */
} TableChainee;

int hacher_chainee(int cle)
{
    return cle % NB_CASES;      /* clé >= 0 supposée */
}

void initialiser_chainee(TableChainee *t)
{
    for (int i = 0; i < NB_CASES; i++) {
        t->cases[i] = NULL;     /* toutes les listes sont vides */
    }
    t->taille = 0;
}

bool chercher_chainee(TableChainee *t, int cle)
{
    for (Maillon *m = t->cases[hacher_chainee(cle)]; m != NULL; m = m->suivant) {
        if (m->cle == cle) {
            return true;
        }
    }
    return false;
}

/* Insertion en tête de liste, sans doublon. Renvoie false si la clé
   est déjà présente ou si la mémoire manque. */
bool inserer_chainee(TableChainee *t, int cle)
{
    if (chercher_chainee(t, cle)) {
        return false;
    }
    Maillon *m = malloc(sizeof(Maillon));
    if (m == NULL) {
        return false;
    }
    int i = hacher_chainee(cle);
    m->cle = cle;
    m->suivant = t->cases[i];   /* l'ancienne tête devient le second maillon */
    t->cases[i] = m;
    t->taille++;
    return true;
}

bool supprimer_chainee(TableChainee *t, int cle)
{
    /* p désigne le pointeur à modifier : d'abord la tête de liste,
       puis le champ suivant du maillon précédent. */
    Maillon **p = &t->cases[hacher_chainee(cle)];
    while (*p != NULL) {
        if ((*p)->cle == cle) {
            Maillon *a_liberer = *p;
            *p = a_liberer->suivant;    /* on court-circuite le maillon */
            free(a_liberer);
            t->taille--;
            return true;
        }
        p = &(*p)->suivant;
    }
    return false;
}

int longueur_max(TableChainee *t)
{
    int max = 0;
    for (int i = 0; i < NB_CASES; i++) {
        int n = 0;
        for (Maillon *m = t->cases[i]; m != NULL; m = m->suivant) {
            n++;
        }
        if (n > max) {
            max = n;
        }
    }
    return max;
}

void afficher_chainee(TableChainee *t)
{
    for (int i = 0; i < NB_CASES; i++) {
        printf("%d :", i);
        for (Maillon *m = t->cases[i]; m != NULL; m = m->suivant) {
            printf(" %d", m->cle);
        }
        printf("\n");
    }
}

void liberer_chainee(TableChainee *t)
{
    for (int i = 0; i < NB_CASES; i++) {
        Maillon *m = t->cases[i];
        while (m != NULL) {
            Maillon *suivant = m->suivant;  /* à lire AVANT free */
            free(m);
            m = suivant;
        }
        t->cases[i] = NULL;
    }
    t->taille = 0;
}

int main(void)
{
    TableChainee t;
    initialiser_chainee(&t);
    int cles[] = {12, 7, 3, 17, 8};
    for (int i = 0; i < 5; i++) {
        inserer_chainee(&t, cles[i]);
    }
    afficher_chainee(&t);
    printf("17 present : %d\n", chercher_chainee(&t, 17));
    printf("22 present : %d\n", chercher_chainee(&t, 22));
    printf("longueur max : %d\n", longueur_max(&t));
    supprimer_chainee(&t, 7);
    afficher_chainee(&t);
    printf("taille : %d\n", t.taille);
    liberer_chainee(&t);
    return 0;
}
