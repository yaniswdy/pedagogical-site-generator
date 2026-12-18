
typedef struct MaillonD {
    int valeur;
    struct MaillonD *prec;   /* maillon précédent (NULL pour le premier) */
    struct MaillonD *suiv;   /* maillon suivant   (NULL pour le dernier) */
} MaillonD;

typedef struct {
    MaillonD *tete;
    MaillonD *queue;
} ListeD;
    