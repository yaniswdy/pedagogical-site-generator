#include <stdbool.h>
#include <stdio.h>
#include "pile.h"

bool empiler_deux(Pile *p, int a, int b)
{
    empiler(p, a);
    empiler(p, b);
    return true;
}
