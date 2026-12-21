typedef struct Cellule {
    int valeur;
    struct Cellule *suivant; /* cellule juste en dessous, NULL pour le fond */
} Cellule;