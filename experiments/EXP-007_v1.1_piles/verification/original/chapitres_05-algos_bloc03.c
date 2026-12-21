        } else if (c == '+' || c == '-' || c == '*') {
            int droite = depiler(&p);        /* dépilé en premier : l'opérande de DROITE */
            int gauche = depiler(&p);
            if (c == '+') {
                empiler(&p, gauche + droite);
            } else if (c == '-') {
                empiler(&p, gauche - droite);
            } else {
                empiler(&p, gauche * droite);
            }
        }