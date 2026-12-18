# ADR-004 — Langage des exemples : C par défaut

- Statut : remplacée par [ADR-008](ADR-008-langage-c-exclusif.md) (18/12/2026)
- Date : 17/12/2026
- Origine : décision de l'étudiant (langage du cours) ; l'énoncé ne fixe aucun langage

## Contexte

L'énoncé cite des notions de structures de données et d'algorithmique (listes chaînées, piles, files, ABR, récursivité) mais aussi une notion orientée objet (interfaces), qui n'existe pas en C.

## Décision

Règle appliquée par le skill, dans cet ordre :
1. langage demandé explicitement par l'utilisateur → ce langage ;
2. notion orientée objet (interfaces, héritage, polymorphisme…) → **Java** ;
3. sinon → **C**.

Le langage retenu est annoncé à l'utilisateur. Python est pris en charge sur demande.

## Options écartées

- **Java pour tout** : éloigné du cours, et masque la gestion mémoire (pointeurs, `malloc`/`free`), qui est au cœur des structures chaînées.
- **Python pour tout** : idem, et ne correspond pas au cours.
- **C pour tout** : impossible d'illustrer correctement la notion d'interface.

## Conséquences

- Le script de vérification doit gérer trois chaînes de compilation et d'exécution (C, Java, Python).
- Le C impose une attention particulière à la mémoire (niveau C3), dont la vérification automatique est limitée sous Windows (ADR-003).
