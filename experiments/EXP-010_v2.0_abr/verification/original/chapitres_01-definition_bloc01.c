typedef struct Noeud {
    int cle;               /* la clé rangée dans ce nœud */
    struct Noeud *gauche;  /* sous-arbre gauche : clés strictement plus petites */
    struct Noeud *droit;   /* sous-arbre droit : clés strictement plus grandes */
} Noeud;