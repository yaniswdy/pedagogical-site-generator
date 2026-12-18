
def compter_intervalle(a, b_inf, b_sup):
    if a is None:
        return 0
    if a.cle < b_inf:                          # racine et sous-arbre gauche trop petits
        return compter_intervalle(a.droit, b_inf, b_sup)
    if a.cle > b_sup:                          # racine et sous-arbre droit trop grands
        return compter_intervalle(a.gauche, b_inf, b_sup)
    # b_inf <= a.cle <= b_sup : la racine compte, et on explore des deux côtés
    return (1 + compter_intervalle(a.gauche, b_inf, b_sup)
              + compter_intervalle(a.droit, b_inf, b_sup))
