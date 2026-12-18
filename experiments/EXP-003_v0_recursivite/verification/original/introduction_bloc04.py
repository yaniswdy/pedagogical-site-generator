
import turtle  # module de dessin de la bibliothèque standard

def arbre(longueur, profondeur):
    if profondeur == 0:          # cas de base : rien à dessiner
        return
    turtle.forward(longueur)     # le tronc
    turtle.left(25)
    arbre(longueur * 0.7, profondeur - 1)   # sous-arbre gauche, plus petit
    turtle.right(50)
    arbre(longueur * 0.7, profondeur - 1)   # sous-arbre droit, plus petit
    turtle.left(25)
    turtle.backward(longueur)    # on revient au pied du tronc

turtle.left(90)
arbre(100, 7)
turtle.done()
