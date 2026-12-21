void pile_inverser(Pile *p)
{
    Pile aux1;
    Pile aux2;
    pile_initialiser(&aux1);
    pile_initialiser(&aux2);
    transferer(p, &aux1);
    transferer(&aux1, &aux2);
    transferer(&aux2, p);
}