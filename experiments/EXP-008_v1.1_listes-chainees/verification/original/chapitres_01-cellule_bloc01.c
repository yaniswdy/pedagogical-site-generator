typedef struct Cellule {
    int valeur;               /* la donnée portée par la cellule */
    struct Cellule *suivant;  /* la cellule suivante, ou NULL pour la dernière */
} Cellule;