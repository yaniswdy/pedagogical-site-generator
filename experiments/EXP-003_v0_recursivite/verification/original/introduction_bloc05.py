
def fact_sans_fin(n):
    return n * fact_sans_fin(n - 1)    # aucun cas de base !

fact_sans_fin(3)
