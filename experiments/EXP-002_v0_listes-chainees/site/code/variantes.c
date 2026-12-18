/* ==========================================================
   variantes.c — Code des chapitres 4 à 6 absent de liste.c :
   insertion triée (version 1), libération récursive,
   liste avec queue (File), pile, liste doublement chaînée,
   liste circulaire, liste avec sentinelle.

   Compilation :  gcc -Wall -Wextra -std=c99 -o variantes variantes.c
   ========================================================== */

#define SANS_MAIN
#include "liste.c"

/* ---------- Chapitre 4 ---------- */

void inserer_trie_v1(Liste *pl, int v) {
    if (*pl == NULL || (*pl)->valeur >= v) {   /* insertion en tête */
        ajouter_tete(pl, v);
        return;
    }
    Maillon *p = *pl;                          /* invariant : p->valeur < v */
    while (p->suivant != NULL && p->suivant->valeur < v)
        p = p->suivant;
    Maillon *m = creer_maillon(v);
    m->suivant = p->suivant;
    p->suivant = m;
}

/* ---------- Chapitre 5 ---------- */

void liberer_rec(Liste l) {
    if (l == NULL) return;
    liberer_rec(l->suivant);
    free(l);
}

/* ---------- Chapitre 6.1 et 6.5 : liste avec queue = File ---------- */

typedef struct {
    Maillon *tete;
    Maillon *queue;
    int taille;
} File;

void initialiser(File *f) {
    f->tete = f->queue = NULL;
    f->taille = 0;
}

void ajouter_fin(File *f, int v) {
    Maillon *m = creer_maillon(v);
    if (f->queue == NULL)
        f->tete = m;
    else
        f->queue->suivant = m;
    f->queue = m;
    f->taille++;
}

void enfiler(File *f, int v) { ajouter_fin(f, v); }

bool defiler(File *f, int *v) {
    if (f->tete == NULL) return false;
    Maillon *a_suppr = f->tete;
    *v = a_suppr->valeur;
    f->tete = a_suppr->suivant;
    if (f->tete == NULL) f->queue = NULL;
    free(a_suppr);
    f->taille--;
    return true;
}

typedef Liste Pile;
void empiler(Pile *p, int v)  { ajouter_tete(p, v); }
bool depiler(Pile *p, int *v) { return supprimer_tete(p, v); }

/* ---------- Chapitre 6.2 : doublement chaînée ---------- */

typedef struct MaillonD {
    int valeur;
    struct MaillonD *prec;
    struct MaillonD *suiv;
} MaillonD;

typedef struct {
    MaillonD *tete;
    MaillonD *queue;
} ListeD;

void inserer_apres(ListeD *l, MaillonD *p, int v) {
    MaillonD *m = malloc(sizeof *m);
    if (m == NULL) exit(EXIT_FAILURE);
    m->valeur = v;
    m->prec = p;
    m->suiv = p->suiv;
    if (p->suiv != NULL) p->suiv->prec = m;
    else l->queue = m;
    p->suiv = m;
}

void supprimer_maillon(ListeD *l, MaillonD *m) {
    if (m->prec != NULL) m->prec->suiv = m->suiv;
    else l->tete = m->suiv;
    if (m->suiv != NULL) m->suiv->prec = m->prec;
    else l->queue = m->prec;
    free(m);
}

void afficher_deux_sens(ListeD l) {
    for (MaillonD *p = l.tete; p != NULL; p = p->suiv) printf("%d ", p->valeur);
    printf("| ");
    for (MaillonD *p = l.queue; p != NULL; p = p->prec) printf("%d ", p->valeur);
    printf("\n");
}

/* ---------- Chapitre 6.3 : circulaire ---------- */

void afficher_circulaire(Liste l) {
    if (l == NULL) { printf("[]\n"); return; }
    Maillon *p = l;
    do {
        printf("%d ", p->valeur);
        p = p->suivant;
    } while (p != l);
    printf("\n");
}

/* ---------- Chapitre 6.4 : sentinelle ---------- */

void inserer_trie_s(Liste l, int v) {
    Maillon *prec = l;
    while (prec->suivant != NULL && prec->suivant->valeur < v)
        prec = prec->suivant;
    Maillon *m = creer_maillon(v);
    m->suivant = prec->suivant;
    prec->suivant = m;
}

int main(void) {
    /* insertion triée v1 */
    Liste l = NULL;
    int t[] = {7, 3, 12, 1, 7, 20};
    for (int i = 0; i < 6; i++) inserer_trie_v1(&l, t[i]);
    printf("trie v1      : "); afficher(l);           /* [1 -> 3 -> 7 -> 7 -> 12 -> 20] */
    liberer_rec(l);

    /* file et pile */
    File f; initialiser(&f);
    for (int i = 1; i <= 3; i++) enfiler(&f, i);
    int v;
    printf("file (FIFO)  : ");
    while (defiler(&f, &v)) printf("%d ", v);         /* 1 2 3 */
    printf("| taille=%d tete=%p queue=%p\n", f.taille, (void *)f.tete, (void *)f.queue);
    enfiler(&f, 9);                                   /* la file vidée reste utilisable */
    defiler(&f, &v);
    printf("réutilisée   : %d\n", v);

    Pile p = NULL;
    for (int i = 1; i <= 3; i++) empiler(&p, i);
    printf("pile (LIFO)  : ");
    while (depiler(&p, &v)) printf("%d ", v);         /* 3 2 1 */
    printf("\n");

    /* doublement chaînée */
    ListeD d = {NULL, NULL};
    MaillonD *a = malloc(sizeof *a);
    if (a == NULL) return 1;
    a->valeur = 3; a->prec = a->suiv = NULL;
    d.tete = d.queue = a;
    inserer_apres(&d, a, 12);                         /* 3 12        */
    inserer_apres(&d, a, 7);                          /* 3 7 12      */
    inserer_apres(&d, d.queue, 20);                   /* 3 7 12 20   */
    printf("double       : "); afficher_deux_sens(d); /* 3 7 12 20 | 20 12 7 3 */
    supprimer_maillon(&d, a->suiv);                   /* retire 7    */
    supprimer_maillon(&d, d.tete);                    /* retire 3    */
    printf("après suppr. : "); afficher_deux_sens(d); /* 12 20 | 20 12 */
    supprimer_maillon(&d, d.tete);
    supprimer_maillon(&d, d.tete);
    printf("vide         : tete=%p queue=%p\n", (void *)d.tete, (void *)d.queue);

    /* circulaire */
    Liste c = NULL;
    ajouter_queue(&c, 3); ajouter_queue(&c, 7); ajouter_queue(&c, 12);
    Maillon *dernier = c->suivant->suivant;
    dernier->suivant = c;                             /* on referme le cercle */
    printf("circulaire   : "); afficher_circulaire(c);       /* 3 7 12 */
    printf("depuis le 2e : "); afficher_circulaire(c->suivant); /* 7 12 3 */
    dernier->suivant = NULL;                          /* on rouvre avant de libérer */
    liberer(&c);

    /* sentinelle */
    Liste s = creer_maillon(0);                       /* la sentinelle */
    inserer_trie_s(s, 7); inserer_trie_s(s, 3); inserer_trie_s(s, 12); inserer_trie_s(s, 1);
    printf("sentinelle   : "); afficher(s->suivant);  /* [1 -> 3 -> 7 -> 12] */
    liberer(&s);
    return 0;
}
