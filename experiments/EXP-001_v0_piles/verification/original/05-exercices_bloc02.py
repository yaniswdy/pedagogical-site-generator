
def inverser(chaine):
    p = Pile()
    for c in chaine:          # le premier caractère se retrouve au fond...
        p.empiler(c)
    morceaux = []
    while not p.est_vide():   # ...et sort en dernier
        morceaux.append(p.depiler())
    return "".join(morceaux)  # plus efficace que des concaténations successives

def est_palindrome(chaine):
    return chaine == inverser(chaine)

print(inverser("pile"))          # elip
print(est_palindrome("kayak"))   # True
