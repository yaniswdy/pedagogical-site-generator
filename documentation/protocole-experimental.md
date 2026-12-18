# Protocole expérimental

Version 1.2 — 18/12/2026 — v1.1 **figée avant la première expérimentation** ; v1.2 après la baseline v0. Toute modification passe par une ADR.

Historique : v1.0 (18/12/2026) · v1.1 (18/12/2026, avant tout essai) : isolement des essais, mémoire automatique, vérification commune du code, comparaison baseline sur deux notions inédites, évaluateur — voir [ADR-006](decisions/ADR-006-corrections-audit-phase1.md) · v1.2 (18/12/2026, après la baseline v0) : contenus exclusivement en C, notion de test « interfaces en C », prompt inchangé — voir [ADR-008](decisions/ADR-008-langage-c-exclusif.md).

## 1. Objectif

Mesurer, dans des conditions comparables, (a) l'apport du skill par rapport à une génération sans skill, (b) l'effet de chaque nouvelle version du skill, (c) sa capacité à généraliser à des notions qui n'ont pas servi à sa conception, (d) son autonomie hors du dépôt de développement.

## 2. Variables contrôlées

Identiques pour tous les essais, consignées dans `meta.md` :

| Variable | Valeur |
|---|---|
| Modèle | `claude-opus-5-5` (Claude Opus 5.5) — ne pas en changer en cours de projet |
| Niveau d'effort | relevé à chaque essai (valeur affichée par l'application) |
| Session | **nouvelle session vierge** pour chaque essai, aucune autre demande avant le prompt ; mémoire automatique de Claude Code désactivée ou vidée avant chaque essai |
| Dossier de travail | **dossier vierge hors du dépôt**, contenant uniquement la version testée du skill (aucun pour v0) — l'IA n'a accès ni à la grille, ni au protocole, ni aux essais précédents |
| Environnement Claude Code | configuration contrôlée définie par l'ADR-005 (plugins, skills et hooks neutralisés) |
| Prompt | gabarit fixe (§4), seule la notion change |
| Version du skill | tag Git + hash de commit |
| Outils de vérification | versions de [environnement.md](environnement.md) |

## 3. Jeux de notions

Définis avant les tests. **Les notions de test ne doivent jamais être utilisées avant la phase 6** (sinon le skill risque d'être ajusté pour elles et la mesure de généralisation serait faussée).

| Jeu | Notions | Rôle |
|---|---|---|
| Conception | piles · listes chaînées · récursivité | Mettre au point et comparer les versions (v0, v1, v1.x, v2) |
| Test de généralisation | arbres binaires de recherche · files · interfaces en C (définition à fixer par l'étudiant avant l'essai) · tables de hachage (hors liste de l'énoncé) | Mesurer la généralisation avec la version finale |
| Robustesse | « arbre » (ambigu) · une notion hors informatique | Vérifier la demande de précision et le refus argumenté |

## 4. Gabarits de prompt

Le **même texte** est utilisé avec et sans skill, afin que la seule différence soit la présence du skill. Il ne reprend que les exigences de l'énoncé.

```text
Génère un site web pédagogique sur la notion suivante : {NOTION}.
Public : étudiants de deuxième année de licence d'informatique.
Le site doit proposer des explications progressives, des illustrations, des exemples de code commentés et des exercices corrigés.
Écris le site dans le dossier {DOSSIER_SORTIE}.
```

- Avec skill, on note si le skill s'est **déclenché automatiquement** (c'est une mesure de robustesse de sa `description`).
- S'il ne s'est pas déclenché, l'essai est conservé tel quel, puis un essai distinct est lancé avec invocation explicite `/generating-pedagogical-sites {NOTION}` et signalé comme tel.
- Le prompt ne nomme **aucun langage** : le C est une exigence du cours que le skill doit appliquer (ADR-008) ; le critère G5 de la grille mesure si elle est respectée.
- Le prompt réellement envoyé est copié **à l'identique** dans `prompt.md`, même s'il contient une faute.

## 5. Déroulement d'un essai

1. Vérifier que le dépôt est propre et noter le commit et le tag du skill.
2. Créer `experiments/EXP-NNN_<version>_<notion>/` à partir de `experiments/_modele/`.
3. Créer un **dossier d'essai vierge hors du dépôt**. Pour v1 et suivantes, y placer uniquement le skill extrait du tag testé (`<dossier d'essai>/.claude/skills/generating-pedagogical-sites/`) ; pour v0, le laisser vide.
4. Désactiver ou vider la mémoire automatique de Claude Code (méthode fixée par le test de validation de l'ADR-005).
5. Ouvrir une session vierge dans ce dossier, dans l'environnement contrôlé ; noter le modèle et l'effort.
6. Envoyer le prompt avec `{DOSSIER_SORTIE}` = `site` (relatif au dossier d'essai), sans aucune intervention ensuite (sauf question posée par l'IA, alors consignée avec la réponse donnée).
7. Noter la durée et les incidents dans `meta.md`, puis copier le dossier `site/` produit dans le dossier de l'expérience.
8. Lancer les vérifications automatiques et la vérification du code (§5 bis), enregistrer leur sortie brute dans `check.txt`.
9. Évaluer avec la [grille](grille-evaluation.md) dans `evaluation.md`, avec preuves et registre des erreurs, en indiquant l'évaluateur.
10. Mettre à jour le tableau de [experiments/README.md](../experiments/README.md) et le [journal de bord](journal-de-bord.md).
11. Commit par l'étudiant (« exp: … »).

Le contenu de `site/` n'est **jamais modifié à la main**.

**Évaluateur** : les critères automatiques (A) sont notés à partir des sorties des scripts. Pour les critères manuels (M), Claude peut proposer une note argumentée, mais **la note retenue est décidée par l'étudiant**. `evaluation.md` indique qui a noté chaque critère.

## 5 bis. Vérification du code (procédure commune à tous les essais)

Même procédure avec ou sans skill, pour que les niveaux C1 et C2 soient comparables.

1. **Code original** : chaque bloc de code du site (ou chaque fichier de `site/code/` s'il existe) est copié **sans modification** dans `verification/original/` du dossier de l'expérience.
2. **Ajouts de test** : si un extrait ne peut pas être compilé seul (fragment, absence de `main`), les ajouts strictement nécessaires (`#include`, `main` minimal, appel de la fonction) sont placés dans **des fichiers séparés** de `verification/ajouts/`, chacun commenté par `AJOUT ÉVALUATEUR`. Le code original n'est jamais retouché, même pour corriger une erreur évidente.
3. **Sortie attendue** : celle annoncée dans le site ; à défaut, le critère C2 est noté sur le comportement décrit dans le texte, et le fait est consigné.
4. **Erreur dans le code original** : elle est notée telle quelle (C1 à C4) et inscrite au registre des erreurs. Une version corrigée peut être testée à titre d'information dans `verification/correction/`, clairement séparée ; elle n'entre **jamais** dans la note.
5. Les fins de ligne sont normalisées (CRLF → LF) et les sorties décodées en UTF-8 avant comparaison (cf. [environnement.md](environnement.md)).
6. `check.txt` distingue pour chaque exemple : code original seul, avec ajouts, et liste des ajouts effectués.

## 6. Plan d'essais

> Depuis le 18/12/2026, les lignes « Première version », « Itérations » et « Évolution » sont remplacées par une comparaison v0 / V1 complète, menée une fois toutes les exigences obligatoires intégrées ([ADR-010](decisions/ADR-010-carte-interactivite-claude-design.md), [spécifications V1](specifications-v1.md)). Le prompt, les conditions et la grille ne changent pas.

| Étape | Version | Notions | Ce qu'on mesure |
|---|---|---|---|
| Baseline | v0 (sans skill) | conception | point de départ |
| Première version | v1.0 | conception | apport du skill (v0 → v1.0) |
| Itérations | v1.x | conception | effet de chaque correction |
| Évolution | v2.0 | conception | apport des visualisations (v1.x → v2.0) |
| Généralisation | version finale | test + robustesse | comportement sur notions inédites |
| Comparaison sur notions inédites | v0 (sans skill) | **arbres binaires de recherche** et **interfaces** (choisies avant tout essai) | apport du skill sur des notions qui n'ont pas servi à sa conception |
| Portabilité | version finale | une notion de test | autonomie hors du dépôt (§7) |

**Comparaison sur notions inédites — limites** : deux notions seulement (une structure de données et une notion de modularité, toutes deux en C), un seul essai par notion et par version. Elle donne une **indication** de l'apport du skill hors des notions de conception, pas une preuve générale ; les écarts faibles ne seront pas interprétés. Les deux autres notions de test (files, tables de hachage) ne sont évaluées qu'avec la version finale. Les résultats v0 des deux notions comparées ont été consultés avant la conception du skill : la comparaison n'est pas à l'aveugle (note ajoutée le 18/12/2026, [ADR-009](decisions/ADR-009-cadrage-skill-v1.md)).

**Variabilité** : la génération n'est pas déterministe. Lorsque le temps le permet, un essai est répété (même version, même notion) pour estimer l'écart entre deux générations. Sinon, cette limite est explicitement déclarée.

## 7. Test de portabilité

1. Copier **uniquement** le dossier du skill dans un dossier vierge situé hors du dépôt (`<dossier vierge>/.claude/skills/generating-pedagogical-sites/`), comme pour tout essai (§5).
2. Ouvrir une session vierge dans ce dossier, dans l'environnement contrôlé. Comme tous les essais sont désormais isolés du dépôt, ce test vérifie en plus que le skill fonctionne **après une simple copie de son dossier**, sans autre préparation.
3. Lancer le prompt standard sur une notion de test.
4. Succès si : le skill est découvert, il s'exécute sans référence au dépôt de développement, et le site obtenu passe les vérifications automatiques.

## 8. Règles d'honnêteté

- Aucun résultat, aucune note, aucune mesure n'est inventé ou estimé sans le dire.
- Une amélioration est dite **observée** seulement si les notes de la grille changent sur les mêmes notions dans les mêmes conditions ; sinon elle est dite **supposée**.
- Une vérification non réalisée est notée « non vérifiée », jamais « réussie ».
- Les erreurs de l'IA sont consignées même lorsqu'elles sont corrigées par une version ultérieure.
- Chaque modification du skill cite l'expérience qui l'a motivée (`CHANGELOG.md`).
