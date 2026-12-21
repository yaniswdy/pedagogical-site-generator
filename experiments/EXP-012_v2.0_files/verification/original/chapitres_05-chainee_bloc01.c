typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;
} Maillon;

/* Invariants : tete == NULL si et seulement si queue == NULL si et seulement si taille == 0.
   Sinon, queue désigne le dernier maillon et queue->suivant == NULL. */
typedef struct {
    Maillon *tete;   /* premier maillon (le prochain à sortir) */
    Maillon *queue;  /* dernier maillon (le dernier entré) */
    int taille;
} FileChainee;