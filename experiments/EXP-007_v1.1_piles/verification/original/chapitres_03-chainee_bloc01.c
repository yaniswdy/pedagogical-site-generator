typedef struct Cellule {
    int valeur;
    struct Cellule *suivant;    /* la cellule située juste en dessous */
} Cellule;