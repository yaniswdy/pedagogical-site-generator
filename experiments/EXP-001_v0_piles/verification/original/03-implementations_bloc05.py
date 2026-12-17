
>>> p = Pile()
>>> for c in "abc":
...     p.empiler(c)
>>> p
Pile(fond → a b c ← sommet)
>>> p.depiler(), p.depiler(), p.sommet()
('c', 'b', 'a')
