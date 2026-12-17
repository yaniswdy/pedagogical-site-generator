
p = Pile()
for x in [3, 7, 1]:
    p.empiler(x)       # pile (fond → sommet) : 3 7 1
print(p.depiler())     # 1     pile : 3 7
print(p.sommet())      # 7     pile inchangée : 3 7
p.empiler(5)           #       pile : 3 7 5
while not p.est_vide():
    print(p.depiler()) # 5 puis 7 puis 3
