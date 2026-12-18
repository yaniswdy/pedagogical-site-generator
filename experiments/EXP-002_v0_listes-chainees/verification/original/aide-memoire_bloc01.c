
typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;
} Maillon;

typedef Maillon *Liste;

Liste l = NULL;   /* liste vide */
      