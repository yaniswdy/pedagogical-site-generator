/* ==========================================================
   exercices.c — Corrections des exercices (chapitre 8)

   Compilation :  gcc -Wall -Wextra -std=c99 -o exercices exercices.c
   (réutilise les fonctions du cours définies dans liste.c)
   ========================================================== */

#define SANS_MAIN
#include "liste.c"

/* Exercice 1 — somme des éléments */
int somme(Liste l) {
    int s = 0;
    for (Maillon *p = l; p != NULL; p = p->suivant)
        s += p->valeur;
    return s;
}

/* Exercice 2 — nombre d'occurrences de v */
int occurrences(Liste l, int v) {
    if (l == NULL) return 0;
    return (l->valeur == v) + occurrences(l->suivant, v);
}

/* Exercice 3 — n-ième élément (indice 0 = tête) */
bool nieme(Liste l, int n, int *res) {
    if (n < 0) return false;
    Maillon *p = l;
    for (int i = 0; i < n && p != NULL; i++)
        p = p->suivant;
    if (p == NULL) return false;
    *res = p->valeur;
    return true;
}

/* Exercice 4 — affichage à l'envers (récursif) */
void afficher_envers(Liste l) {
    if (l == NULL) return;
    afficher_envers(l->suivant);   /* d'abord la suite...    */
    printf("%d ", l->valeur);      /* ...puis l'élément courant */
}

/* Exercice 6 — copie d'une liste (même ordre) */
Liste copier(Liste l) {
    Liste copie = NULL;
    Liste *fin = &copie;           /* adresse du champ où accrocher le prochain */
    for (Maillon *p = l; p != NULL; p = p->suivant) {
        *fin = creer_maillon(p->valeur);
        fin = &(*fin)->suivant;
    }
    return copie;
}

Liste copier_rec(Liste l) {
    if (l == NULL) return NULL;
    Maillon *m = creer_maillon(l->valeur);
    m->suivant = copier_rec(l->suivant);
    return m;
}

/* Exercice 7 — inversion en place */
Liste inverser(Liste l) {
    Maillon *prec = NULL;
    Maillon *cour = l;
    while (cour != NULL) {
        Maillon *suiv = cour->suivant;  /* 1. sauvegarder la suite      */
        cour->suivant = prec;           /* 2. retourner la flèche       */
        prec = cour;                    /* 3. avancer prec...           */
        cour = suiv;                    /*    ...et cour                */
    }
    return prec;                        /* prec = ancien dernier maillon */
}

Liste inverser_rec(Liste l) {
    if (l == NULL || l->suivant == NULL) return l;
    Liste reste = inverser_rec(l->suivant); /* tête de la suite inversée  */
    l->suivant->suivant = l;                /* l'ancien 2e pointe vers l  */
    l->suivant = NULL;                      /* l devient le dernier       */
    return reste;
}

/* Exercice 8 — supprimer toutes les occurrences de v */
int supprimer_toutes(Liste *pl, int v) {
    int n = 0;
    Liste *pp = pl;
    while (*pp != NULL) {
        if ((*pp)->valeur == v) {
            Maillon *a_suppr = *pp;
            *pp = a_suppr->suivant;     /* on ne fait PAS avancer pp */
            free(a_suppr);
            n++;
        } else {
            pp = &(*pp)->suivant;
        }
    }
    return n;
}

/* Exercice 8 — variante sans pointeur de pointeur */
int supprimer_toutes_v2(Liste *pl, int v) {
    int n = 0;
    while (*pl != NULL && (*pl)->valeur == v) {   /* occurrences en tête */
        supprimer_tete(pl, NULL);
        n++;
    }
    if (*pl == NULL) return n;
    Maillon *prec = *pl;                          /* prec->valeur != v */
    while (prec->suivant != NULL) {
        if (prec->suivant->valeur == v) {
            Maillon *a_suppr = prec->suivant;
            prec->suivant = a_suppr->suivant;
            free(a_suppr);
            n++;
        } else {
            prec = prec->suivant;
        }
    }
    return n;
}

/* Exercice 5 — la fonction mystère (affiche les éléments d'indice pair) */
void mystere(Liste l) {
    while (l != NULL && l->suivant != NULL) {
        printf("%d ", l->valeur);
        l = l->suivant->suivant;
    }
    if (l != NULL) printf("%d", l->valeur);
    printf("\n");
}

/* Exercice 9 — supprimer les doublons d'une liste triée */
void supprimer_doublons(Liste l) {
    Maillon *p = l;
    while (p != NULL && p->suivant != NULL) {
        if (p->valeur == p->suivant->valeur) {
            Maillon *a_suppr = p->suivant;
            p->suivant = a_suppr->suivant;
            free(a_suppr);              /* p ne bouge pas : il peut y avoir un 3e doublon */
        } else {
            p = p->suivant;
        }
    }
}

/* Exercice 10 — fusion de deux listes triées (sans allocation) */
Liste fusionner(Liste a, Liste b) {
    Maillon tete_fictive;               /* maillon sentinelle sur la pile */
    Maillon *fin = &tete_fictive;
    while (a != NULL && b != NULL) {
        if (a->valeur <= b->valeur) {
            fin->suivant = a;
            a = a->suivant;
        } else {
            fin->suivant = b;
            b = b->suivant;
        }
        fin = fin->suivant;
    }
    fin->suivant = (a != NULL) ? a : b; /* on accroche le reste */
    return tete_fictive.suivant;
}

Liste fusionner_rec(Liste a, Liste b) {
    if (a == NULL) return b;
    if (b == NULL) return a;
    if (a->valeur <= b->valeur) {
        a->suivant = fusionner_rec(a->suivant, b);
        return a;
    }
    b->suivant = fusionner_rec(a, b->suivant);
    return b;
}

/* Exercice 11 — milieu de la liste en un seul parcours */
Maillon *milieu(Liste l) {
    Maillon *lent = l, *rapide = l;
    while (rapide != NULL && rapide->suivant != NULL) {
        lent = lent->suivant;               /* avance de 1 */
        rapide = rapide->suivant->suivant;  /* avance de 2 */
    }
    return lent;
}

/* Exercice 12 (chasse aux bugs) : voir ajouter_queue dans liste.c */

/* Exercice 13 — détection de cycle (algorithme de Floyd) */
bool a_un_cycle(Liste l) {
    Maillon *lent = l, *rapide = l;
    while (rapide != NULL && rapide->suivant != NULL) {
        lent = lent->suivant;
        rapide = rapide->suivant->suivant;
        if (lent == rapide) return true;    /* le lièvre a rattrapé la tortue */
    }
    return false;                           /* le lièvre a atteint NULL */
}

/* Exercice 14 — tri par insertion d'une liste (en place) */
Liste trier(Liste l) {
    Liste triee = NULL;
    while (l != NULL) {
        Maillon *m = l;
        l = l->suivant;                     /* on détache m */
        Liste *pp = &triee;                 /* on cherche où l'insérer */
        while (*pp != NULL && (*pp)->valeur < m->valeur)
            pp = &(*pp)->suivant;
        m->suivant = *pp;
        *pp = m;
    }
    return triee;
}

/* Exercice 15 — liste doublement chaînée : suppression en O(1) */
typedef struct MaillonD {
    int valeur;
    struct MaillonD *prec;
    struct MaillonD *suiv;
} MaillonD;

typedef struct {
    MaillonD *tete;
    MaillonD *queue;
} ListeD;

void ajouter_queue_d(ListeD *l, int v) {
    MaillonD *m = malloc(sizeof(MaillonD));
    if (m == NULL) exit(EXIT_FAILURE);
    m->valeur = v;
    m->suiv = NULL;
    m->prec = l->queue;
    if (l->queue != NULL) l->queue->suiv = m;
    else l->tete = m;                       /* la liste était vide */
    l->queue = m;
}

void supprimer_maillon_d(ListeD *l, MaillonD *m) {
    if (m->prec != NULL) m->prec->suiv = m->suiv;
    else l->tete = m->suiv;                 /* m était la tête  */
    if (m->suiv != NULL) m->suiv->prec = m->prec;
    else l->queue = m->prec;                /* m était la queue */
    free(m);
}

void afficher_d(ListeD l) {
    printf("[");
    for (MaillonD *p = l.tete; p != NULL; p = p->suiv)
        printf("%d%s", p->valeur, p->suiv ? " <-> " : "");
    printf("]  à l'envers : [");
    for (MaillonD *p = l.queue; p != NULL; p = p->prec)
        printf("%d%s", p->valeur, p->prec ? " <-> " : "");
    printf("]\n");
}

void liberer_d(ListeD *l) {
    MaillonD *p = l->tete;
    while (p != NULL) {
        MaillonD *s = p->suiv;
        free(p);
        p = s;
    }
    l->tete = l->queue = NULL;
}

/* Construit une liste à partir d'un tableau (outil de test). */
Liste depuis_tableau(const int t[], int n) {
    Liste l = NULL;
    for (int i = n - 1; i >= 0; i--)
        l = inserer_tete(l, t[i]);
    return l;
}

int main(void) {
    int t[] = {4, 8, 15, 16, 23, 42};
    Liste l = depuis_tableau(t, 6);
    printf("liste : "); afficher(l);

    printf("Ex1 somme = %d\n", somme(l));                       /* 108 */
    ajouter_queue(&l, 8);
    printf("Ex2 occurrences de 8 = %d\n", occurrences(l, 8));   /* 2 */
    int x;
    if (nieme(l, 2, &x)) printf("Ex3 nieme(2) = %d\n", x);      /* 15 */
    printf("Ex3 nieme(10) : %s\n", nieme(l, 10, &x) ? "trouvé" : "hors limites");
    printf("Ex4 à l'envers : "); afficher_envers(l); printf("\n");

    Liste c = copier(l), c2 = copier_rec(l);
    printf("Ex6 copie : "); afficher(c);
    printf("Ex6 copie rec : "); afficher(c2);

    c = inverser(c);
    printf("Ex7 inversée : "); afficher(c);
    c = inverser_rec(c);
    printf("Ex7 réinversée (rec) : "); afficher(c);

    printf("Ex8 supprimées : %d -> ", supprimer_toutes(&l, 8)); afficher(l);
    ajouter_tete(&l, 4); ajouter_tete(&l, 4);
    supprimer_doublons(l);
    printf("Ex9 sans doublons : "); afficher(l);

    int ta[] = {1, 4, 9}, tb[] = {2, 3, 10, 11};
    Liste f = fusionner(depuis_tableau(ta, 3), depuis_tableau(tb, 4));
    printf("Ex10 fusion : "); afficher(f);
    Liste f2 = fusionner_rec(depuis_tableau(tb, 4), depuis_tableau(ta, 3));
    printf("Ex10 fusion rec : "); afficher(f2);

    printf("Ex11 milieu : %d\n", milieu(f)->valeur);            /* 4 (indice 3 sur 7) */
    int t4[] = {1, 2, 3, 4};
    Liste q = depuis_tableau(t4, 4);
    printf("Ex11 milieu de [1,2,3,4] : %d\n", milieu(q)->valeur); /* 3 */

    printf("Ex13 cycle ? %s\n", a_un_cycle(f) ? "oui" : "non");
    Maillon *dernier = f;
    while (dernier->suivant != NULL) dernier = dernier->suivant;
    dernier->suivant = f->suivant->suivant;                     /* on crée un cycle */
    printf("Ex13 cycle après bouclage ? %s\n", a_un_cycle(f) ? "oui" : "non");
    dernier->suivant = NULL;                                    /* on le défait */

    int tt[] = {5, 2, 9, 1, 5, 6};
    Liste s = trier(depuis_tableau(tt, 6));
    printf("Ex14 triée : "); afficher(s);

    ListeD d = {NULL, NULL};
    for (int i = 1; i <= 4; i++) ajouter_queue_d(&d, i * 10);
    printf("Ex15 : "); afficher_d(d);
    supprimer_maillon_d(&d, d.tete->suiv);   /* supprime 20 */
    supprimer_maillon_d(&d, d.queue);        /* supprime 40 */
    supprimer_maillon_d(&d, d.tete);         /* supprime 10 */
    printf("Ex15 après suppressions : "); afficher_d(d);

    /* Exercice 5 et variante de l'exercice 8 */
    int t5[] = {1, 2, 3, 4, 5}, t8[] = {5, 5, 1, 5, 2, 5};
    Liste m5 = depuis_tableau(t5, 5);
    printf("Ex5 mystere(1..5) : "); mystere(m5);                  /* 1 3 5 */
    printf("Ex5 mystere(1..4) : "); mystere(q);                   /* 1 3 */
    Liste m8 = depuis_tableau(t8, 6), m8b = depuis_tableau(t8, 6);
    printf("Ex8 v1 : %d -> ", supprimer_toutes(&m8, 5)); afficher(m8);
    printf("Ex8 v2 : %d -> ", supprimer_toutes_v2(&m8b, 5)); afficher(m8b);

    liberer(&l); liberer(&c); liberer(&c2); liberer(&f); liberer(&f2); liberer(&s);
    liberer(&q); liberer(&m5); liberer(&m8); liberer(&m8b);
    liberer_d(&d);
    return 0;
}
