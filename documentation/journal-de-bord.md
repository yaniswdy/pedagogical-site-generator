# Journal de bord

Une entrée par séance : ce qui a été fait, appris, décidé, et ce qui reste ouvert. Les entrées ne sont jamais réécrites après coup ; une erreur est corrigée par une nouvelle entrée.

---

## 17/12/2026 — Phase 0 : analyse et planification

**Fait**
- Analyse de l'énoncé : exigences sur le travail (E1–E7), sur le rapport (8 sections), critères d'évaluation.
- Recherche documentaire sur les skills Claude Code (documentation officielle : structure, `SKILL.md`, divulgation progressive, bonnes pratiques, sous-agents).
- Plan de travail en 9 phases, validé après une révision.

**Décisions** (validées par l'étudiant)
- C par défaut, Java pour les notions objet, Python sur demande.
- Exactitude du code en 4 niveaux (compilation, fonctionnement, cas limites, exactitude algorithmique).
- Baseline v0 sans skill ; notions de test jamais vues pendant la conception ; test de portabilité final.
- Visualisations interactives et animations reportées en v2.
- Sous-agents introduits seulement si les expériences montrent leur utilité.
- Rester sous Windows natif plutôt que WSL.

**Difficultés**
- Python, GCC et JDK absents sous Windows. Installation par winget ; l'extraction de WinLibs semblait bloquée : en réalité elle avançait lentement, ralentie par l'analyse antivirus de Windows Defender (11 874 fichiers). Deux tentatives précédentes avaient été interrompues.

---

## 18/12/2026 — Phase 1 : fondations

**Fait**
- Vérification de l'environnement (voir [environnement.md](environnement.md)) : versions, compilation stricte en C, Java, Python.
- Inventaire des plugins, skills et hooks actifs.
- Dossier de travail de Claude Code replacé sur la racine du dépôt.
- Rédaction du cahier des charges, du protocole expérimental, de la grille d'évaluation, des ADR 001 à 005, de la structure `experiments/`.

**Appris**
- AddressSanitizer et la bibliothèque UBSan ne sont pas disponibles avec MinGW ; seul le mode `-fsanitize-trap` fonctionne.
- Les sorties Java et Python ont besoin d'options explicites pour être en UTF-8 (`-Dstdout.encoding=UTF-8`, `-X utf8`).
- Une session Claude Code ne voit pas les outils installés après son démarrage.
- Plusieurs plugins actifs (superpowers, ponytail) injectent des consignes à chaque session : ils doivent être neutralisés pour les expériences.

**Validé par l'étudiant (fin de phase 1)**
- ADR-005 acceptée : expériences en CLI avec un `CLAUDE_CONFIG_DIR` dédié et vide.
- Grille d'évaluation v1.0 et protocole expérimental v1.0 figés.
- Jeux de notions : conception (piles, listes chaînées, récursivité) ; test (ABR, files, interfaces, tables de hachage) ; robustesse (« arbre », notion hors informatique).
- Dépôt maintenu dans OneDrive (risque de conflit de synchronisation accepté).

**Audit des fondations et corrections (avant le commit de la phase 1)**
- Audit ciblé sans sous-agent : 4 problèmes majeurs, 5 mineurs. Limite : audit fait de mémoire ; les passages ont été relus dans les fichiers avant correction.
- Corrections validées et appliquées ([ADR-006](decisions/ADR-006-corrections-audit-phase1.md)) : essais isolés hors du dépôt, mémoire automatique neutralisée, procédure commune de vérification du code (code original jamais corrigé avant notation), T1 requalifié, normalisation des fins de ligne, rôle de l'évaluateur, version de la CLI.
- Comparaison avec la baseline étendue à deux notions inédites : ABR et interfaces (limites documentées dans le protocole §6).
- Protocole et grille passés en v1.1 ; création de [prompts-conception.md](prompts-conception.md).
- Principe retenu pour la suite : sous-agents seulement si leur apport justifie leur coût, vérifications automatisées privilégiées, pas d'audit répétitif.

**Reste à faire avant la phase 2**
- Test de validation de l'environnement contrôlé (ADR-005), sans génération de site. Partie 1 (sans connexion) faite : outils disponibles, configuration isolée, plugins personnels absents ([environnement.md](environnement.md) §5). Partie 2 en attente de la connexion au compte dans le dossier dédié.
- Environnement expérimental validé par l'étudiant le 18/12/2026 : la phase 2 peut commencer.
