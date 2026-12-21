#define NB_CASES 5

typedef struct Maillon {
    int cle;
    struct Maillon *suivant;
} Maillon;

typedef struct {
    Maillon *cases[NB_CASES];   /* cases[i] : tête de la liste i, ou NULL */
    int taille;                 /* nombre total de clés */
} TableChainee;