
CORRESPONDANCE = {")": "(", "]": "[", "}": "{"}   # fermante -> ouvrante associée
OUVRANTES = set(CORRESPONDANCE.values())

def bien_parenthese(texte):
    """Renvoie True si et seulement si les délimiteurs de texte sont bien appariés."""
    p = Pile()                     # contient les ouvrantes non encore fermées
    for c in texte:
        if c in OUVRANTES:
            p.empiler(c)
        elif c in CORRESPONDANCE:
            # Une fermante doit fermer la DERNIÈRE ouvrante non fermée.
            if p.est_vide():
                return False       # fermante sans ouvrante : "( ) )"
            if p.depiler() != CORRESPONDANCE[c]:
                return False       # mauvais type : "( ]" ou chevauchement "( [ ) ]"
        # tout autre caractère est ignoré
    return p.est_vide()            # sinon des ouvrantes restent non fermées : "( ( )"
