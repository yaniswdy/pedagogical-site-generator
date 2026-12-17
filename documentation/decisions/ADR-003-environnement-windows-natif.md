# ADR-003 — Environnement Windows natif et vérification du code

- Statut : acceptée
- Date : 18/12/2026
- Origine : décision de l'étudiant (rester sous Windows), conséquences mesurées en phase 1

## Contexte

Deux environnements étaient possibles : Windows natif ou WSL (Ubuntu, déjà installé, avec GCC 15.2 et AddressSanitizer fonctionnel). L'étudiant a choisi de rester sous Windows. Les tests de la phase 1 ([environnement.md](../environnement.md)) montrent que MinGW ne fournit ni AddressSanitizer ni la bibliothèque UBSan.

## Décision

- Toute la vérification du code se fait sous Windows : GCC 16.2 (WinLibs/MinGW-w64), JDK 21, Python 3.13.
- Options de compilation C : `-std=c11 -Wall -Wextra -pedantic -Werror`, plus une seconde compilation `-fsanitize=undefined -fsanitize-trap=all` pour les comportements indéfinis détectables.
- Java exécuté avec `-Dstdout.encoding=UTF-8`, Python avec `-X utf8` ; sorties décodées en UTF-8.
- Un échec se détecte par un code retour **non nul** (pas par une valeur précise : 0xC0000409 sous Windows pour un `assert`).
- Niveau C3 de la grille (cas limites, mémoire) : tests de cas limites automatiques + **relecture manuelle** des allocations et libérations.

## Options écartées

- **WSL** : aurait apporté AddressSanitizer, mais écarté par choix de l'étudiant (un seul environnement, plus simple à documenter et à reproduire).
- **Dr. Memory** (détecteur de fuites pour Windows) : outil supplémentaire à installer ; à reconsidérer si les expériences révèlent des erreurs mémoire non détectées.

## Conséquences

- **Limite à déclarer dans le rapport** : les fuites mémoire et dépassements sur le tas ne sont pas détectés automatiquement ; le niveau C3 repose en partie sur une relecture humaine.
- Le skill doit fonctionner avec `python` (et non `python3`, alias du Microsoft Store sous Windows).
