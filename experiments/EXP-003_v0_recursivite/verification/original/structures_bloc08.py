
def hanoi(n, depart, arrivee, intermediaire):
    """Affiche les déplacements qui amènent n disques de depart vers arrivee."""
    if n == 0:                                     # aucun disque : rien à faire
        return
    hanoi(n - 1, depart, intermediaire, arrivee)   # 1. libérer le plus grand disque
    print(f"disque {n} : {depart} → {arrivee}")    # 2. déplacer le plus grand disque
    hanoi(n - 1, intermediaire, arrivee, depart)   # 3. reposer les n-1 disques dessus

hanoi(3, "A", "C", "B")
