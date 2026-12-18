# Cahier des charges

Version 1.0 — 18/12/2026 — figé avant toute expérimentation.

Légende : **[E]** exigence de l'enseignant · **[C]** choix de conception (justifié, modifiable par ADR).

## 1. Exigences de l'énoncé [E]

| # | Exigence | Traduction vérifiable |
|---|---|---|
| E1 | Se renseigner en autonomie sur les skills | Section 2 du rapport, sources officielles citées |
| E2 | Outils et modèles libres | Choix justifié : Claude Code + Claude Opus 5.5 |
| E3 | Générer un site pédagogique à partir d'une notion fournie | Le skill prend une notion en argument |
| E4 | Explications progressives, illustrations, code commenté, exercices corrigés | Quatre critères **bloquants** de la grille (G1–G4) |
| E5 | Qualité pédagogique, exactitude scientifique, ergonomie | Familles P, S/C, U de la grille |
| E6 | Tester sur au moins trois notions différentes | Notions de test jamais utilisées pendant la conception |
| E7 | Expérimenter, analyser, améliorer progressivement | Versions taguées, comparaisons dans les mêmes conditions |
| E8 | Rapport en 8 sections, dont le **contenu intégral du skill** et les **demandes exactes** adressées à l'IA | `rapport/`, alimenté par `documentation/` et `experiments/` |

Critères d'évaluation annoncés : qualité, robustesse, réutilisabilité du skill ; regard critique sur les productions de l'IA.

## 2. Exigences fonctionnelles

- **F1 Entrée** [E+C] : une notion en texte libre. Option : niveau (défaut : L2).
- **F2 Langage** [C] : explications, exemples, exercices et corrections **exclusivement en C**, y compris pour les interfaces ; HTML, CSS et JavaScript servent seulement à la réalisation du site. (ADR-008, qui remplace l'ADR-004)
- **F3 Sortie** [C] : un dossier autonome `<slug-notion>/` contenant un site statique (`index.html` ouvrable par double-clic, publiable tel quel).
- **F4 Structure pédagogique** [E+C] — même squelette pour toutes les notions (depuis le 18/12/2026 : noyau obligatoire, autres parties selon la pertinence, [ADR-010](decisions/ADR-010-carte-interactivite-claude-design.md), [spécifications V1](specifications-v1.md)) :
  1. objectifs et prérequis ;
  2. intuition / analogie ;
  3. définition précise ;
  4. représentation visuelle ;
  5. opérations, une par une, avec code commenté et complexité ;
  6. erreurs fréquentes et cas limites ;
  7. exercices gradués (facile → difficile) avec **corrections détaillées masquables** ;
  8. synthèse.
- **F5 Illustrations** [C] : schémas SVG intégrés à la page, avec texte alternatif.
- **F6 Code vérifiable** [C] : chaque exemple existe aussi comme fichier source autonome dans `<site>/code/`, avec un programme de test et la sortie attendue. Il est compilé et exécuté avant intégration ; l'extrait affiché provient de ce fichier.
- **F7 Robustesse des entrées** [C] : notion ambiguë → demande de précision ; notion hors informatique → refus argumenté.

## 3. Exigences non fonctionnelles

- **NF1 Exactitude** [E] : définitions, complexités et corrections exactes ; code vérifié selon 4 niveaux (compilation, fonctionnement, cas limites, exactitude algorithmique).
- **NF2 Ergonomie** [E] : sommaire de navigation, lecture confortable sur mobile, contrastes suffisants, contenu principal lisible sans JavaScript.
- **NF3 Robustesse technique** [C] : aucune ressource externe (pas de CDN), aucune étape de compilation du site. (ADR-002)
- **NF4 Réutilisabilité** [E] : aucune connaissance propre à une notion dans le skill ; installation par simple copie de son dossier ; démontrée par un test de portabilité hors du dépôt.
- **NF5 Maintenabilité** [C] : `SKILL.md` concis (< 500 lignes, recommandation officielle), détails dans des fichiers de référence, `CHANGELOG.md` justifiant chaque version.

## 4. Périmètre par version

> Depuis le 18/12/2026, l'interactivité fait partie de la V1 ([ADR-010](decisions/ADR-010-carte-interactivite-claude-design.md), [spécifications V1](specifications-v1.md)). Le tableau ci-dessous est conservé comme plan d'origine.

| Version | Contenu prévu |
|---|---|
| v0 | Aucune : baseline, prompt simple **sans skill** |
| v1.0 | Workflow, références pédagogiques, gabarit HTML/CSS, scripts de vérification (structure, code C) |
| v1.x | Corrections justifiées par les défauts observés |
| v2.0 | Visualisations interactives et animations (composant générique), quiz et sous-agent relecteur **seulement si** les expériences en montrent l'utilité |

## 5. Hors périmètre

- Génération de sites non pédagogiques ou hors informatique.
- Hébergement autre que GitHub Pages.
- Retouches manuelles des sites générés (elles fausseraient l'évaluation).
