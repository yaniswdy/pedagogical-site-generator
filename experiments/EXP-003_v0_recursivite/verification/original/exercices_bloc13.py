
import random

def tri_rapide(L):
    if len(L) <= 1:
        return L
    pivot = L[0]
    petits = [x for x in L[1:] if x < pivot]
    grands = [x for x in L[1:] if x >= pivot]
    return tri_rapide(petits) + [pivot] + tri_rapide(grands)

def tri_rapide_alea(L):
    if len(L) <= 1:
        return L
    pivot = random.choice(L)                    # pivot aléatoire
    petits = [x for x in L if x < pivot]
    egaux = [x for x in L if x == pivot]        # évite aussi le pire cas avec beaucoup de doublons
    grands = [x for x in L if x > pivot]
    return tri_rapide_alea(petits) + egaux + tri_rapide_alea(grands)
