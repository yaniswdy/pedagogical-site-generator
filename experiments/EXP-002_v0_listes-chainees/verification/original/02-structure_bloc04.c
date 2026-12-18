
typedef struct Maillon {
    int valeur;                 /* la donnée stockée            */
    struct Maillon *suivant;    /* adresse du maillon suivant   */
} Maillon;

typedef Maillon *Liste;         /* une liste = adresse du 1er maillon */
        