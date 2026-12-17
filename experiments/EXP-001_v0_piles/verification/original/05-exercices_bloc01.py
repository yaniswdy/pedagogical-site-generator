
p = Pile()
for i in range(1, 6):
    p.empiler(i)
print(p.depiler())
print(p.depiler())
p.empiler(10)
p.empiler(p.depiler() - p.depiler())
print(p.sommet())
print(len(p))
x = p.depiler()
p.empiler(p.sommet() * x)
print(p)
