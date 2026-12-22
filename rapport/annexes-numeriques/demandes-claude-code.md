# Demandes adressées à l'IA pendant la conception

Sert à la section 5 du rapport (« demandes adressées à l'IA et réalisations correspondantes »).
Les prompts des **expérimentations** sont conservés séparément, dans `experiments/EXP-*/prompt.md`.
Les trois demandes adressées à **Claude Design** sont dans [conception-artistique/prompts-claude-design.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/conception-artistique/prompts-claude-design.md).

Règles :
- les demandes de l'étudiant sont recopiées **à l'identique**, fautes comprises ;
- les réalisations sont résumées ; le détail se trouve dans les fichiers produits et le journal de bord ;
- aucun échange n'est reconstitué : ce qui n'a pas été conservé est signalé comme manquant ;
- les passages anonymisés sont remplacés par une mention entre crochets et signalés ;
- les balises techniques ajoutées par l'application autour d'un texte collé sont retirées.

Source : les deux transcriptions locales de Claude Code, du 17/12/2026 au 22/12/2026. Les heures sont celles de Paris.

Outil : Claude Code dans l'application Claude Desktop. Modèle : Claude Opus 5.5 (`claude-opus-5-5`), puis Claude Opus 5.6 (`claude-opus-5-6`) à partir de l'évaluation d'EXP-013. Le modèle qui génère les sites, lui, n'a pas changé.

Numérotation : B pour la baseline, D pour le reste. Les numéros D1 à D14 déjà attribués sont conservés ; les demandes B, retrouvées ensuite, sont placées à leur date.

Passages anonymisés : D5 (nom d'utilisateur et nom de la machine) et D13, D63 (chemin personnel du fichier joint). Aucun mot de passe, clé ou jeton n'a été trouvé dans les demandes.

## Correspondance entre essais et demandes

Le prompt envoyé à l'IA génératrice se trouve dans le `prompt.md` de chaque essai. Il n'est pas recopié ici.

| Essai | Lancement | Validation |
|---|---|---|
| [EXP-001](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-001_v0_piles/prompt.md) | B6 à B8 | B9 |
| [EXP-002](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-002_v0_listes-chainees/prompt.md) | B10 | B11 |
| [EXP-003](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-003_v0_recursivite/prompt.md) | B12 | B13 |
| [EXP-004](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-004_v0_abr/prompt.md) | B16, B17 | B18 |
| [EXP-005](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-005_v0_interfaces/prompt.md) | B19 | B20 |
| [EXP-006](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-006_v1_piles/prompt.md) | D26 | D27 |
| [EXP-007](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-007_v1.1_piles/prompt.md) | D29 | D31, D32 |
| [EXP-008](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-008_v1.1_listes-chainees/prompt.md) | D32 | D33, D34 |
| [EXP-009](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-009_v1.1_recursivite/prompt.md) | D34 | D35 |
| [EXP-010](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-010_v2.0_abr/prompt.md) | D43 | D45, D46 |
| [EXP-011](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-011_v2.0_interfaces/prompt.md) | D46 | D47, D48 |
| [EXP-012](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-012_v2.0_files/prompt.md) | D48 | D49 |
| [EXP-013](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-013_v2.0_tables-hachage/prompt.md) | D50 | D52 |
| [EXP-014](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-014_v2.1_abr/prompt.md) | D55 | D56, D57 |
| [EXP-015](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-015_v2.1_tables-hachage/prompt.md) | D57 | D58, D59 |
| [EXP-016](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-016_v2.1_arbre/prompt.md) | D60 | D61 |
| [EXP-017](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-017_v2.1_photosynthese/prompt.md) | D60 | D61 |

---

## Séance 1 — Phases 0 et 1 (17–18/12/2026)

### D1 — Cadrage, analyse et planification (phase 0)

Demande (texte collé dans la conversation) :

```text
Nous allons réaliser ensemble un projet universitaire de conception d'un skill de génération de contenus pédagogiques.
1. Énoncé officiel du projet
Voici l'intégralité de l'énoncé fourni par mon enseignant. Toutes les exigences doivent être respectées.
Conception d’un skill de génération de contenus pédagogiques
L’objectif de ce projet est de concevoir un skill permettant de générer automatiquement des sites web pédagogiques portant sur les notions abordées en cours.
1. Travail demandé

* Vous devrez vous renseigner en autonomie sur ce qu’est un skill, son fonctionnement, sa conception et son utilisation.
* Vous êtes libres de choisir les outils et les modèles d’intelligence artificielle utilisés.
* Votre skill devra permettre de générer un site pédagogique à partir d’une notion fournie par l’utilisateur (listes chaînées, piles, files, arbres binaires de recherche, interfaces, récursivité, etc.).
* Les sites générés devront proposer des explications progressives, des illustrations, des exemples de code commentés et des exercices corrigés.
* Une attention particulière sera portée à la qualité pédagogique, à l’exactitude scientifique et à l’ergonomie des réalisations.
* Vous devrez tester votre skill sur au moins trois notions différentes afin d’évaluer sa capacité de généralisation.
* Vous devrez expérimenter, analyser les résultats obtenus et améliorer progressivement votre skill.

2. Rapport de projet
Votre rapport devra obligatoirement comporter les éléments suivants.

1. Une introduction présentant les objectifs du projet.
2. Une présentation des skills, de leur fonctionnement et des outils utilisés.
3. Une description de votre démarche de conception et une justification de vos choix.
4. Le contenu intégral de votre skill et les instructions nécessaires à son utilisation.
5. Les demandes adressées à l’IA et les réalisations correspondantes.
6. Une analyse comparative des résultats obtenus au cours des différentes expérimentations.
7. Une analyse critique présentant les réussites, les difficultés, les erreurs, les limites et les améliorations envisageables.
8. Une conclusion présentant les enseignements tirés de cette expérience.

L’évaluation portera principalement sur la qualité, la robustesse et la réutilisabilité de votre skill, ainsi que sur votre capacité à porter un regard critique sur les productions de l’intelligence artificielle.
2. Mon contexte
Je suis étudiant en deuxième année de licence MIAGE à l'Université Paris Nanterre.
Je souhaite réaliser un projet de grande qualité, en adoptant une démarche professionnelle, méthodique et rigoureuse.
Je ne souhaite pas simplement obtenir trois sites pédagogiques visuellement réussis. Je souhaite concevoir un véritable skill robuste, réutilisable, maintenable et capable de généraliser son fonctionnement à différentes notions informatiques.
Je souhaite également comprendre les choix effectués afin de pouvoir les justifier dans mon rapport et présenter mon travail à mon enseignant.
3. Mon environnement de travail
Voici les outils que j'utilise actuellement :

* Claude Code depuis Claude Desktop.
* Claude Opus 5.5.
* WebStorm comme environnement de développement.
* Git pour le versionnement.
* GitHub pour l'hébergement du dépôt.
* GitHub Desktop pour la gestion des commits, des branches et des pushs.

Le dépôt GitHub est déjà créé, cloné localement, ouvert dans WebStorm et associé à mon projet Claude Code.
Je gérerai personnellement les commits et les pushs avec GitHub Desktop. Tu pourras me recommander les moments appropriés pour effectuer un commit ainsi que les messages de commit correspondants.
4. Démarche de travail souhaitée
Je souhaite que nous adoptions une démarche progressive comprenant notamment :

* Une phase de recherche et de compréhension des skills.
* Une analyse approfondie des exigences de l'énoncé.
* La définition d'un cahier des charges.
* La conception d'une architecture adaptée.
* La création d'une première version du skill.
* Des expérimentations sur plusieurs notions informatiques.
* Une analyse critique des résultats obtenus.
* Des améliorations successives du skill, justifiées par les résultats des expérimentations.
* Des vérifications pédagogiques, scientifiques et techniques.
* Des tests de généralisation.
* Une documentation complète du projet.
* Une publication des réalisations finales, si cela est pertinent.
* La rédaction du rapport universitaire.

Je souhaite également étudier la pertinence des fonctionnalités suivantes, sans les imposer dès le départ :

* Des illustrations et visualisations interactives.
* Des animations pédagogiques.
* Des quiz interactifs.
* Des exercices à difficulté progressive.
* Des corrections détaillées.
* Des sous-agents spécialisés dans la vérification pédagogique, scientifique et ergonomique.
* Des tests automatisés.
* Un déploiement des sites avec GitHub Pages.

Ces fonctionnalités sont des pistes d'amélioration et non des exigences supplémentaires de l'énoncé. Leur intégration devra être justifiée par leur utilité réelle.
5. Rigueur expérimentale
Je souhaite que notre démarche permette de démontrer objectivement les améliorations apportées au skill.
Nous devrons notamment :

* Conserver les différentes versions du skill.
* Conserver les demandes exactes adressées à l'IA.
* Identifier le modèle utilisé lors de chaque expérimentation.
* Conserver les sites générés lors des différentes expérimentations.
* Définir des critères d'évaluation avant de commencer les tests.
* Comparer les résultats dans des conditions aussi similaires que possible.
* Identifier et documenter les erreurs de l'IA.
* Vérifier l'exactitude scientifique des contenus et des exemples de code.
* Distinguer les améliorations réellement observées des améliorations simplement supposées.
* Tester la capacité du skill à traiter des notions qui n'ont pas servi à sa conception.
* Justifier chaque modification importante du skill.

Nous ne devons jamais inventer de résultats expérimentaux, de mesures, de tests ou de conclusions.
La documentation devra être alimentée progressivement afin de faciliter la rédaction du rapport final.
6. Ton rôle
Tu dois agir comme un mentor technique, un architecte logiciel et un accompagnateur méthodologique.
Tu dois :

* M'expliquer les décisions techniques.
* Justifier les choix proposés.
* Me signaler les erreurs, les risques et les limites.
* Éviter la complexité technique inutile.
* Privilégier la qualité, la robustesse et la réutilisabilité.
* Me permettre de comprendre le fonctionnement de chaque composant.
* Ne pas chercher systématiquement à valider mes propositions si elles ne sont pas pertinentes.
* T'appuyer sur la documentation officielle lorsque cela est nécessaire.
* Distinguer clairement les exigences de mon enseignant de tes propres recommandations.
* Me demander une validation avant les décisions importantes.
* Travailler étape par étape, sans réaliser l'intégralité du projet en une seule fois.

7. Première mission : analyse et planification
Pour cette première session uniquement, je souhaite que tu :

1. Analyses précisément l'intégralité de l'énoncé.
2. Identifies chaque exigence obligatoire et chaque critère d'évaluation.
3. M'expliques ce qu'est un skill Claude Code, son fonctionnement, sa structure, sa conception et son utilisation, en t'appuyant sur la documentation officielle.
4. Proposes un cahier des charges détaillé.
5. Proposes une architecture professionnelle du dépôt.
6. Proposes les technologies les plus adaptées et justifies tes choix.
7. Définisses un protocole expérimental rigoureux et reproductible.
8. Proposes une grille d'évaluation objective des sites générés.
9. Proposes une stratégie de versionnement du skill.
10. Proposes une méthode de documentation des expérimentations.
11. Évalues la pertinence de l'utilisation de sous-agents spécialisés.
12. Établisses une feuille de route détaillée, découpée en phases et en étapes.
13. Identifies les principaux risques et les difficultés potentielles du projet.

Pour chaque proposition importante, explique pourquoi elle contribue aux objectifs et aux critères d'évaluation de l'enseignant.
8. Restrictions pour cette première session
Pour le moment :

* Ne crée aucun fichier.
* Ne modifie aucun fichier existant.
* Ne crée pas encore le fichier SKILL.md.
* Ne crée aucun sous-agent.
* Ne génère aucun site pédagogique.
* N'installe aucune dépendance.
* N'effectue aucun commit ni push.
* Ne commence pas l'implémentation.

Présente-moi uniquement ton analyse, tes recommandations et ton plan de travail.
Attends impérativement ma validation avant de passer à la phase suivante.
```

Réalisation :
- Claude a délégué à un sous-agent la lecture de la documentation officielle (pages *skills*, *best practices*, *sub-agents*). Texte exact : voir « Demandes internes aux sous-agents ».
- Plan en 13 points rédigé en mode planification (fichier de plan hors du dépôt, non conservé ici) : analyse de l'énoncé, explication des skills, cahier des charges, architecture, technologies, protocole, grille, versionnement, sous-agents, feuille de route, risques.

### D2 — Révision du plan

Demande (réponse au plan proposé) :

```text
Je valide globalement le plan, l'architecture du dépôt, les technologies proposées et la démarche expérimentale. Je souhaite néanmoins apporter les modifications suivantes :

1. Utiliser le C comme langage par défaut pour les structures de données et l'algorithmique, car c'est le langage utilisé dans mes cours. Le skill devra néanmoins s'adapter à d'autres langages, notamment Java pour les interfaces et Python si demandé.

2. Adapter les mécanismes de compilation, d'exécution et de vérification des exemples au langage utilisé.

3. Prévoir, dans les versions ultérieures du skill, des visualisations interactives et des animations pédagogiques permettant de manipuler les structures de données et de visualiser le déroulement des algorithmes.

4. Ajouter un test final de portabilité du skill dans un dossier indépendant du dépôt de développement afin de démontrer son autonomie et sa réutilisabilité.

5. Distinguer clairement la compilation du code, son bon fonctionnement, le traitement des cas limites et son exactitude algorithmique et scientifique.

6. Prendre en compte les plugins et skills installés dans l'environnement afin de contrôler les conditions expérimentales et d'éviter de fausser les comparaisons entre les versions.

7. Vérifier la disponibilité de Python, d'un compilateur C et d'un JDK lors de la phase 1.

8. Vérifier que le dossier de travail correspond bien à la racine du dépôt Git.

Je confirme la conservation de la baseline V0 sans skill, des tests de généralisation, des ADR, du journal de bord, du versionnement par tags et de l'introduction progressive des sous-agents.

Je gérerai personnellement les commits et les pushs avec GitHub Desktop.

Conserve le reste du plan. Présente-moi sa version révisée avant de commencer l'implémentation.
```

Réalisation : plan révisé (C par défaut, vérification par langage, niveaux C1–C4, v2 interactive, test de portabilité, contrôle des extensions), validé par l'étudiant. Premiers contrôles en lecture seule : Python, GCC et JDK absents sous Windows ; WSL disponible avec GCC et AddressSanitizer.

### D3 — Choix de l'environnement

Demande (réponse à la question « WSL ou Windows ? ») :

```text
Rester sous Windows
```

Réalisation : commandes d'installation winget proposées (installation faite par l'étudiant) ; limite AddressSanitizer annoncée.

### D4 — Vérification des installations

```text
verifie les installations
```

Réalisation : Python 3.13.17 et JDK 21 détectés ; GCC absent, l'installation de WinLibs ayant été interrompue (code 0x80004004).

### D5 — Sortie de commande collée

Nom d'utilisateur et nom de la machine anonymisés.

```text
[utilisateur anonymisé]@[machine anonymisée]:/mnt/c/WINDOWS/system32$ gcc --version
gcc (Ubuntu 15.2.0-16ubuntu1) 15.2.0
Copyright (C) 2025 Free Software Foundation, Inc.
This is free software; see the source for copying conditions.  There is NO
warranty; not even for MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
```

Réalisation : Claude a relevé que cette sortie provenait de WSL (Ubuntu), pas de Windows, et a confirmé l'absence de GCC côté Windows.

### D6 — Diagnostic de l'installation bloquée

```text
L'installation de WinLibs via winget semble bloquée à l'étape « Extraction des archives ». Vérifie les processus Windows, leur activité CPU et disque ainsi que les journaux d'installation pour déterminer si l'extraction est toujours en cours.

Ne termine aucun processus et ne modifie rien sans mon autorisation.
```

Réalisation : extraction en cours (11 818 fichiers sur 11 874), ralentie par l'analyse de Windows Defender ; deux tentatives précédentes interrompues d'après les journaux winget. Aucun processus arrêté.

### D7 — Lancement de la phase 1

```text
Les installations sont terminées. Python, GCC et le JDK Java sont désormais disponibles et fonctionnels sous Windows.
Je valide définitivement le plan révisé. Tu peux commencer la phase 1 : Fondations du projet.
1. Vérification de l'environnement

* Vérifie que le dossier de travail correspond à la racine du dépôt Git.
* Vérifie les versions et le fonctionnement de Python, GCC, Java et Javac.
* Vérifie les capacités de compilation et d'exécution des programmes.
* Identifie les éventuelles limitations de notre environnement Windows.
* Effectue l'inventaire des plugins, skills et hooks actifs conformément au plan.

2. Initialisation du projet
Mets en place les fondations du projet conformément à l'architecture validée :

* Arborescence initiale.
* README.md.
* .gitignore.
* documentation/cahier-des-charges.md.
* documentation/protocole-experimental.md.
* documentation/grille-evaluation.md.
* documentation/journal-de-bord.md.
* documentation/environnement.md.
* Premières fiches ADR.
* Structure initiale du dossier experiments.

3. Exigences de travail

* Respecte strictement l'énoncé universitaire et le plan validé.
* Distingue les exigences de l'enseignant de nos choix de conception.
* Justifie et documente les décisions importantes.
* Explique-moi les actions réalisées et leur utilité afin que je comprenne la démarche de conception.
* Ne complexifie pas inutilement le projet.
* Ne modifie pas ma configuration personnelle ni mes plugins sans mon autorisation.
* Ne présente jamais une vérification non réalisée comme réussie.
* N'invente aucun résultat expérimental.

4. Limites de cette phase

* Ne crée pas encore le contenu du skill.
* Ne génère aucun site pédagogique.
* Ne commence aucune expérimentation.
* Ne commence pas la phase 2.
* N'effectue aucun commit ni push. Je les gérerai personnellement avec GitHub Desktop.

5. Bilan de fin de phase
À la fin de la phase 1, présente-moi :

* Les vérifications effectuées et leurs résultats.
* Les fichiers créés ou modifiés.
* L'arborescence obtenue.
* Les décisions techniques prises et leurs justifications.
* Les difficultés et limitations éventuelles.
* Les éléments nécessitant encore ma validation.
* Le message de commit recommandé.

Arrête-toi ensuite et attends ma validation avant de poursuivre vers la phase 2.
```

Réalisation : environnement vérifié et limites relevées ([environnement.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/environnement.md)) ; inventaire des extensions ; création du README, du `.gitignore`, du cahier des charges, du protocole, de la grille, du journal, des ADR 001 à 005 et de la structure `experiments/`. Un sous-agent a consulté la documentation officielle sur `CLAUDE_CONFIG_DIR` et les options de la CLI ; texte exact : voir « Demandes internes aux sous-agents ».

### D8 — Validation de fin de phase 1

```text
Je valide tout
```

Réalisation : ADR-005 acceptée ; validations consignées dans le journal de bord.

### D9 — Audit des fondations

```text
Avant le commit de la phase 1, effectue un audit ciblé en lecture seule des fondations du projet.
Vérifie principalement la conformité à l'énoncé universitaire, la méthodologie expérimentale, les incohérences éventuelles et les risques techniques importants.
Privilégie une consommation minimale de tokens sans compromettre la qualité. Ne lance pas plusieurs sous-agents. Si une relecture indépendante est réellement nécessaire, utilise au maximum un sous-agent Sonnet, si disponible.
Ne refais pas les vérifications déjà concluantes sans justification.
Présente uniquement les problèmes détectés, leur gravité et les corrections nécessaires.
Pour la suite du projet, applique systématiquement les principes suivants :

* Utiliser les sous-agents uniquement lorsque leur apport justifie leur coût.
* Éviter les lectures redondantes et les audits répétitifs.
* Privilégier les vérifications automatisées.
* Limiter les réponses inutilement longues.
* Préserver la rigueur scientifique et la reproductibilité des expérimentations.

Ne modifie aucun fichier, ne fais aucun commit ni push et ne commence pas la phase 2.
```

Réalisation : audit sans sous-agent ; 4 problèmes majeurs (M1–M4) et 5 mineurs (m1–m5) relevés. Limite : l'audit reposait sur la mémoire des documents rédigés par Claude, sans relecture complète des fichiers.

### D10 — Application des corrections

```text
Je valide les corrections M1 à M4 ainsi que m1, m2, m4 et m5.
Concernant m3, afin de maîtriser la consommation de tokens, prévois une comparaison supplémentaire avec la baseline sur seulement deux notions inédites, sélectionnées avant les expérimentations. Documente les limites de cette comparaison.
Applique les corrections suivantes :

* Mettre à jour le protocole et la grille d'évaluation en version 1.1.
* Documenter les modifications dans l'ADR-006.
* Mettre à jour environnement.md.
* Créer prompts-conception.md et y consigner les véritables demandes adressées à l'IA et les réalisations correspondantes, sans inventer les échanges manquants.
* Mettre à jour le journal de bord et les documents concernés.

Puisque ton audit reposait sur ta mémoire, consulte les passages concernés dans les fichiers réels avant de les modifier.
Pour les vérifications du code de la baseline, distingue clairement le code original généré par l'IA des éventuels ajouts nécessaires aux tests. Ne corrige pas silencieusement les erreurs du code original.
Continue à privilégier une consommation minimale de tokens :

* Aucun sous-agent pour ces corrections.
* Aucune réécriture complète des documents si une modification ciblée suffit.
* Aucun nouvel audit général.
* Bilan final synthétique.

Ne commence pas la phase 2, ne réalise aucun commit ni push.
Indique-moi simplement les modifications effectuées, les éventuels points bloquants et le message de commit final.
```

Réalisation : voir [ADR-006](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/decisions/ADR-006-corrections-audit-phase1.md) — protocole et grille en v1.1 ; mises à jour de `environnement.md`, de l'ADR-005, du modèle d'évaluation et du journal ; création de ce document.

## Séance 2 — Validation de l'environnement et phase 2 : baseline v0 (18/12/2026)

### B1 — Test de l'environnement expérimental

18/12/2026, 00 h 16.

```text
La phase 1 est terminée, validée et sauvegardée sur GitHub.
Avant de commencer les expérimentations de la phase 2, réalise uniquement le test de validation de l'environnement expérimental prévu dans les ADR-005 et ADR-006.
Vérifie notamment :

* La disponibilité de Python, GCC, Java et Javac après le redémarrage.
* L'isolation du dossier de configuration Claude Code.
* La neutralisation des plugins, hooks et skills externes.
* L'absence de contamination par la mémoire automatique.
* L'isolation des dossiers d'expérimentation.
* La possibilité de reproduire cet environnement pour chaque essai.

Privilégie la méthode la plus simple, fiable et économique en tokens.
Ne modifie pas ma configuration personnelle. Si une reconnexion à mon compte ou une intervention manuelle est nécessaire, explique-moi précisément comment procéder.
N'utilise aucun sous-agent pour cette tâche.
Documente uniquement les résultats réellement vérifiés dans les fichiers concernés.
Ne génère encore aucun site pédagogique, ne lance aucune expérimentation et n'effectue aucun commit ni push.
Présente un bilan synthétique et attends ma validation.
```

Réalisation : partie du test ne demandant pas de connexion : outils disponibles, configuration isolée, plugins personnels absents. Marche à suivre donnée pour la connexion. Résultats dans [environnement.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/environnement.md).

### B2 — Connexion effectuée

18/12/2026, 00 h 19.

```text
Connexion faite
```

Réalisation : seconde partie du test, puis bilan soumis à validation. Fichiers : [environnement.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/environnement.md), [ADR-005](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/decisions/ADR-005-environnement-experimental-controle.md), [journal](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/journal-de-bord.md).

### B3 — Validation de l'environnement

18/12/2026, 00 h 21.

```text
Je valide
```

Réalisation : validation consignée dans le journal de bord ; la phase 2 peut commencer.

### B4 — Accord pour le commit

18/12/2026, 00 h 21. Réponse à la question de Claude : « Veux-tu que je fasse le commit de ces trois fichiers de documentation avant de commencer la phase 2 ? »

```text
Oui, commit
```

Réalisation : commit `82c906f` (trois fichiers de documentation), fait par Claude à la demande de l'étudiant.

### B5 — Accord pour le push

18/12/2026, 00 h 22. Réponse à la question de Claude : « Veux-tu que je pousse ce commit sur `origin/main` ? »

```text
Oui, push
```

Réalisation : commit poussé sur GitHub.

### B6 — Lancement de la phase 2, EXP-001

18/12/2026, 00 h 23.

```text
L'environnement expérimental est validé et les modifications sont sauvegardées sur GitHub.
Tu peux commencer la phase 2 : Baseline V0, conformément au protocole expérimental v1.1.
L'objectif est de mesurer les capacités du modèle sans notre skill, sur les trois notions suivantes :

* Les piles.
* Les listes chaînées.
* La récursivité.

Respecte strictement les conditions expérimentales validées :

* Modèle et niveau d'effort fixés par le protocole.
* Dossier vierge et session indépendante pour chaque essai.
* Configuration expérimentale isolée.
* Absence de notre skill, de mémoire et de skills personnels.
* Aucune exposition à la grille d'évaluation ni aux résultats précédents.
* Conservation des prompts et des productions originales.
* Traçabilité des paramètres, de la durée et de la consommation de tokens lorsque ces informations sont disponibles.

Commence uniquement par l'expérience sur les piles.
Ne corrige pas et n'améliore pas le site généré après sa production. Nous devons conserver le résultat original pour garantir l'intégrité de l'expérience.
Effectue les vérifications et l'évaluation prévues par le protocole, en distinguant les résultats automatiques des appréciations manuelles qui nécessitent ma validation.
Concernant la consommation de tokens :

* N'utilise aucun sous-agent.
* Ne réalise aucune vérification redondante.
* Utilise les scripts et outils locaux lorsque cela est possible.
* Ne génère pas plusieurs versions du même site.
* Présente un bilan synthétique.

Si une intervention manuelle dans PowerShell est nécessaire, donne-moi les commandes exactes à exécuter.
Ne commence pas les deux autres expériences avant ma validation du premier essai.
Ne commence pas la conception du skill et n'effectue aucun commit ni push. Je continuerai à gérer Git avec GitHub Desktop.
```

Réalisation : [EXP-001](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-001_v0_piles) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-001_v0_piles/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-001_v0_piles/evaluation.md)) ; script [verifier_site.py](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/outils/verifier_site.py).

### B7 — Effort et permissions des essais

18/12/2026, 00 h 24. Réponses de l'étudiant, par choix proposés, à deux questions de Claude.

```text
Question de Claude : Le protocole v1.1 fixe le modèle (claude-opus-5-5) mais pas le niveau d'effort : il dit seulement de le relever. Ce niveau devra rester le même pour tous les essais (v0, v1, v2…). Lequel fixer ?
Réponse choisie : medium (Recommandé)

Question de Claude : L'essai se fait sans intervention : je le lance en mode non interactif (claude -p), mode validé lors du test, ce qui donne la durée et les tokens. Dans ce mode, toute action non autorisée d'avance est refusée. Quelles permissions donner à l'IA (identiques pour tous les essais) ?
Réponse choisie : Fichiers + compilateurs (Recommandé)
```

Réalisation : [ADR-007](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/decisions/ADR-007-effort-et-permissions-des-essais.md), appliquée à tous les essais.

### B8 — Reprise après interruption

18/12/2026, 00 h 29.

```text
non continue
```

Réalisation : le premier lancement d'EXP-001 avait été arrêté à l'arrivée de ce message (incident 1 de [meta.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-001_v0_piles/meta.md)). L'essai a été relancé dans un dossier vierge.

### B9 — Validation d'EXP-001

18/12/2026, 00 h 52. Réponse à la question de Claude sur les notes proposées.

```text
Je valide
```

Réalisation : notes retenues ; tableau de synthèse ([experiments/README.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/README.md)) et journal complétés ; commit `295e3bc`.

### B10 — Lancement d'EXP-002

18/12/2026, 00 h 58.

```text
Oui, lance EXP-002 sur les listes chaînées dans les mêmes conditions expérimentales. Réutilise les outils existants, minimise la consommation de tokens et attends ma validation à la fin de l'expérience. Aucun commit ni push.
```

Réalisation : [EXP-002](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-002_v0_listes-chainees) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-002_v0_listes-chainees/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-002_v0_listes-chainees/evaluation.md)) ; script [resume_session.py](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/outils/resume_session.py).

### B11 — Validation d'EXP-002

18/12/2026, 01 h 26. La « revue » est celle de la commande `/ponytail:ponytail-review` (voir « Commandes de l'application »).

```text
J'ai consulté le site et je suis satisfait du résultat. Il présente une approche différente de celui des piles.

Je valide les notes proposées. Applique les correctifs 1 et 2 de la revue, finalise EXP-002 et mets à jour le journal de bord et le tableau de synthèse.

Ne modifie pas le site original. Aucun nouvel audit. Indique-moi le message de commit.
```

Réalisation : correctifs demandés appliqués, EXP-002 finalisé, journal et tableau mis à jour ; commit `a047f11`.

### B12 — Lancement d'EXP-003

18/12/2026, 01 h 28.

```text
Lance EXP-003 sur la récursivité dans les mêmes conditions expérimentales que les précédents essais. Réutilise les outils existants, minimise la consommation de tokens et attends ma validation à la fin. Aucun nouvel audit, aucun sous-agent, aucun commit ni push.
```

Réalisation : [EXP-003](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-003_v0_recursivite) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-003_v0_recursivite/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-003_v0_recursivite/evaluation.md)).

### B13 — Validation d'EXP-003

18/12/2026, 01 h 57. Réponse à la question de Claude sur les notes proposées.

```text
Je valide
```

Réalisation : notes retenues, tableau et journal complétés ; commit `9a605cc`.

### B14 — Correction du besoin : C exclusif

18/12/2026, 02 h 03.

```text
Correction importante : toutes les notions abordées dans le cadre de ce projet sont enseignées en C, y compris les interfaces.

Les contenus pédagogiques, exemples de code et exercices doivent donc exclusivement utiliser le langage C. HTML, CSS et JavaScript restent autorisés pour la réalisation technique des sites, ainsi que Python pour nos outils internes de vérification.

Suspends le lancement de nouvelles expérimentations. Analyse les conséquences de cette correction sur notre protocole et propose la démarche la plus rigoureuse et la moins coûteuse en tokens.

Conserve toutes les expérimentations existantes et l'historique Git. Ne modifie aucun fichier pour l'instant.
```

Réalisation : analyse des conséquences et démarches proposées, dont la démarche A ; aucun fichier modifié à ce stade.

### B15 — Choix de la démarche A

18/12/2026, 02 h 04.

```text
Je valide A
```

Réalisation : [ADR-008](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/decisions/ADR-008-langage-c-exclusif.md) ; critère G5 ajouté à la [grille](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/grille-evaluation.md) (v1.2) et appliqué a posteriori ; [protocole](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/protocole-experimental.md) v1.2 ; [cahier des charges](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/cahier-des-charges.md). Prompt inchangé, aucun essai relancé ; commit `9350072`.

### B16 — Lancement d'EXP-004

18/12/2026, 02 h 07.

```text
Les modifications sont validées, commitées et pushées.

Lance EXP-004 sur les arbres binaires de recherche, sans skill, conformément au protocole v1.2. Conserve le prompt et les conditions expérimentales établis.

Réutilise les outils existants, minimise la consommation de tokens et attends ma validation à la fin. Aucun nouvel audit, aucun sous-agent, aucun commit ni push.
```

Réalisation : premier lancement arrêté par la limite d'utilisation du forfait, archivé sans évaluation (voir B17).

### B17 — Reprise

18/12/2026, 18 h 07.

```text
basy reprend
```

Réalisation : essai relancé dans un dossier vierge, aux mêmes conditions : [EXP-004](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-004_v0_abr) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-004_v0_abr/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-004_v0_abr/evaluation.md)).

### B18 — Validation d'EXP-004

18/12/2026, 18 h 28. Réponse à la question de Claude : « Valides-tu ces notes, y compris la gravité « bloquante » pour les figures ? »

```text
Je valide
```

Réalisation : notes retenues, dont l'erreur bloquante sur les figures ; journal complété.

### B19 — Périmètre des interfaces en C, EXP-005

18/12/2026, 18 h 35.

```text
J'ai vérifié mon cours universitaire sur les interfaces en C. Voici précisément le périmètre pédagogique attendu pour EXP-005.
La notion d'interface désigne ici l'ensemble des opérations permettant de manipuler une structure de données, indépendamment de sa représentation en mémoire.
Le cours aborde les notions suivantes :

* Distinction entre type abstrait de données, interface, représentation et implémentation.
* Séparation entre les opérations proposées au programme utilisateur et leur réalisation interne.
* Encapsulation des données par des fonctions contrôlées.
* Possibilité d'utiliser une même interface avec différentes représentations, notamment un tableau ou une liste chaînée.
* Définition des contrats des opérations : paramètres, comportement attendu, réussite, échec et préservation de l'état de l'objet.
* Vérification des indices et prévention des accès hors limites.
* Gestion de la mémoire, des allocations, de l'initialisation et des libérations.
* Distinction entre une valeur manipulée et un statut de réussite ou d'échec.
* Distinction entre possession et emprunt de données, ainsi que les conséquences de la copie d'un pointeur.

L'exemple central du cours est un vecteur de taille fixe représenté par une structure contenant un pointeur vers les données et un entier représentant la taille. Il ne s'agit pas d'un vecteur redimensionnable.
Les opérations étudiées dans le TD sont :

* `creation_vecteur(taille)` : crée le vecteur, retourne son adresse ou `NULL` en cas d'échec. Les cases ne sont pas encore initialisées.
* `modifier_vecteur(v, val, position)` : retourne 1 en cas de réussite et 0 si l'indice est invalide, sans modifier le vecteur en cas de refus.
* `valeur_vecteur(v, position)` : retourne la valeur de la case ou -1 si l'indice est invalide. Le cours souligne l'ambiguïté de cette convention puisque -1 peut aussi être une valeur stockée.
* `initialiser_vecteur(v)` : initialise toutes les cases à zéro sans modifier la taille.

Les cas limites importants sont notamment les tailles négatives ou nulles, les indices négatifs ou supérieurs ou égaux à la taille, les échecs d'allocation et la préservation des données après une opération refusée.
Les types opaques et la dissimulation de la définition d'une structure sont seulement évoqués comme un prolongement possible. Ils ne sont pas demandés dans cet atelier. Les tables de pointeurs de fonctions et la simulation du polymorphisme ne font pas partie du contenu fourni.
Consignes expérimentales :
Utilise ces informations exclusivement comme référence pédagogique pour l'évaluation manuelle d'EXP-005, et non comme instructions supplémentaires pour l'agent générateur.

* Ne modifie pas le prompt de la baseline v0.
* Ne transmets pas ce référentiel à l'agent chargé de générer le site.
* Conserve les mêmes conditions expérimentales, permissions, modèle et effort de raisonnement.
* Ne modifie aucun des quatre essais précédents.
* Distingue les erreurs scientifiques, les omissions pédagogiques et les approfondissements valides dépassant le programme.
* Ne transforme pas rétroactivement les particularités de mon cours en nouvelles exigences bloquantes de la grille.
* Vérifie réellement l'affichage des illustrations dans un navigateur, compte tenu de l'erreur constatée dans EXP-004.

Tu peux poursuivre EXP-005 conformément au protocole établi.
```

Réalisation : [référentiel du cours](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-005_v0_interfaces/referentiel-cours.md), non transmis à l'IA génératrice ; [EXP-005](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-005_v0_interfaces) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-005_v0_interfaces/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-005_v0_interfaces/evaluation.md)).

### B20 — Validation d'EXP-005

18/12/2026, 19 h 03. Réponse à la question de Claude : « Valides-tu ces notes pour EXP-005 ? »

```text
Je valide
```

Réalisation : notes retenues, tableau et journal complétés ; commit `8a3853e` (EXP-004 et EXP-005).

### B21 — Synthèse de la baseline

18/12/2026, 19 h 04.

```text
Rédige la synthèse
```

Réalisation : [synthese-baseline-v0.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/synthese-baseline-v0.md).

### B22 — Validation de la synthèse

18/12/2026, 19 h 06.

```text
Je valide la synthèse et les deux propositions.

Le script Python devra respecter les permissions existantes. Documente également le fait que les résultats des deux notions réservées à la généralisation ont déjà été consultés.

Ne commence pas encore la conception du skill. Je souhaite d'abord définir précisément mes attentes fonctionnelles, pédagogiques et visuelles.
```

Réalisation : [ADR-009](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/decisions/ADR-009-cadrage-skill-v1.md) : notion ambiguë, script Python, notions réservées déjà consultées ; commit `5bd61fd`.

## Séance 3 — Phase 3 : spécifications et socle (18–21/12/2026)

### D11 — Exigences du skill V1

```text
Nous allons commencer la phase 3 de notre projet. Après réflexion et analyse de la baseline v0, j'ai défini de nouvelles exigences fonctionnelles, pédagogiques et artistiques pour le skill V1.
1. Vision générale
Le skill devra générer automatiquement une plateforme pédagogique immersive, interactive, visuellement distinctive et professionnelle.
Nous ne voulons ni un site générique généré par IA, ni un véritable jeu vidéo. Nous voulons une plateforme d'apprentissage dont la navigation s'inspire des cartes de progression des jeux vidéo rétro.
2. Direction artistique

* Pixel art haut de gamme avec une identité graphique originale.
* Carte d'aventure immersive constituant la navigation principale.
* Pages de cours au design éditorial, minimaliste et professionnel.
* Cohérence graphique entre la carte et les pages pédagogiques.
* Typographie soignée, palette distinctive, icônes homogènes.
* Thèmes clair et sombre.
* Responsive design et accessibilité.
* Éviter les dégradés génériques bleu-violet, les emojis décoratifs, les accumulations de cartes et les effets visuels excessifs.

Nous utiliserons Claude Design uniquement pendant la conception initiale du design system et du prototype, puis Claude Code pour l'implémentation. Claude Design ne devra pas être nécessaire lors des générations ultérieures du skill.
3. Carte de progression

* Chemin reliant les différents chapitres, représentés par des niveaux numérotés.
* Adaptation automatique au nombre de chapitres.
* Marqueur de progression constitué uniquement d'une tête de personnage originale en pixel art avec une flèche pointant précisément vers le niveau actuel.
* Aucun personnage entier, contrôle au clavier, moteur physique ou mécanique de jeu de plateforme.
* Déplacement animé du marqueur entre les niveaux.
* Transition immersive lors de l'entrée et de la sortie d'un chapitre.
* Distinction visuelle entre les niveaux disponibles, terminés et verrouillés.
* Mini-défi pédagogique à la fin de chaque chapitre permettant de débloquer le suivant.
* Sauvegarde locale de la progression.
* Possibilité de revisiter les chapitres terminés.
* Mode de révision libre permettant d'accéder aux contenus sans blocage pédagogique.
* Animations environnementales légères, si elles ne nuisent pas aux performances ou à l'accessibilité.

4. Contenus pédagogiques

* Explications progressives, rigoureuses et adaptées à la notion.
* Prérequis, intuition, théorie, représentation, opérations, implémentation, complexité, erreurs fréquentes, exercices et synthèse, selon la pertinence pour chaque notion.
* Tous les contenus de programmation pédagogique exclusivement en C.
* Exemples commentés, vérifiés, copiables et téléchargeables lorsqu'ils constituent des programmes complets.
* Illustrations adaptées à chaque notion.
* Exercices progressifs avec corrections expliquées et indices lorsque cela est pertinent.

5. Laboratoires interactifs
L'étudiant doit pouvoir manipuler directement les structures de données.
Par exemple, pour une pile, il doit pouvoir saisir une valeur, empiler, dépiler, consulter le sommet et observer les transformations en animation.
Ce principe devra être généralisé aux différentes notions, avec des opérations et des visualisations adaptées.
6. Synchronisation du code et des illustrations
Certains exemples pédagogiques devront permettre à l'étudiant de modifier des instructions C, puis de lancer une simulation qui transforme réellement la représentation visuelle de la structure.
Exigences :

* Éditeur de code modifiable.
* Coloration syntaxique et numéros de ligne.
* Surlignage de l'instruction en cours.
* Exécution pas à pas.
* Animation synchronisée avec les opérations.
* Réinitialisation.
* Détection et explication des instructions invalides.
* Validation interactive des exercices lorsque cela est pertinent.

Fonctionnalités souhaitées : pause, réglage de la vitesse, visualisation des variables, des pointeurs et de la mémoire.
La solution technique exacte reste à déterminer par prototypage. Une simulation JavaScript d'un sous-ensemble d'instructions C ne devra jamais être présentée comme une véritable compilation du C.
7. Contraintes techniques
Conserver les contraintes déjà validées : sites statiques, autonomes, compatibles avec GitHub Pages, sans dépendance réseau indispensable, accessibles et réutilisables.
Prévoir des composants génériques réutilisables afin de ne pas reconstruire le design, la carte, le système de progression et les mécanismes communs à chaque génération.
Les contenus essentiels devront rester accessibles sans JavaScript, même si les fonctionnalités interactives nécessitent JavaScript.
8. Travail demandé maintenant
Pour cette étape uniquement :

1. Consigne ces exigences dans un document de spécifications dédié à la V1.
2. Crée un ADR documentant le choix de la navigation par carte pixel art, de l'interactivité pédagogique et de l'utilisation ponctuelle de Claude Design.
3. Distingue clairement les exigences validées, les fonctionnalités souhaitées et les choix techniques restant à expérimenter.
4. Mets à jour le journal de bord et les références documentaires strictement nécessaires.
5. Préserve intégralement les résultats de la baseline et les critères de comparaison historiques. Les nouvelles fonctionnalités devront faire l'objet d'une évaluation complémentaire distincte afin de ne pas fausser rétroactivement les comparaisons.
6. Signale les éventuelles contradictions avec nos décisions précédentes, sans les résoudre arbitrairement.

Ne commence pas encore à coder le skill, le template, la carte ou les simulateurs.
Ne lance aucune expérimentation, aucun sous-agent et aucun audit global.
Économise les tokens, évite les lectures redondantes et limite les modifications aux documents concernés.
À la fin, présente un résumé concis des fichiers modifiés, des décisions consignées et des éventuels points à valider.
Ne fais aucun commit ni push avant ma validation.
```

Réalisation : [specifications-v1.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/specifications-v1.md) et [ADR-010](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/decisions/ADR-010-carte-interactivite-claude-design.md) ; aucun code, aucune expérimentation.

### D12 — Validation des spécifications V1

```text
Je valide les spécifications V1, l'ADR-010 et les six propositions K1 à K6, avec les précisions suivantes :

* K1 : le développement sera progressif, avec des tests techniques intermédiaires ciblés. Cependant, toutes les fonctionnalités obligatoires de la V1 devront être intégrées avant les expérimentations comparatives officielles. Nous ne souhaitons pas multiplier inutilement les générations de sites et les coûts en tokens.
* K2 : privilégier des composants génériques, composables et réutilisables. Le skill devra adapter les visualisations et les interactions à chaque notion, sans embarquer de cours ou de simulateurs complets prédéfinis pour les notions évaluées.
* K3 à K6 : propositions validées sans modification.

Concernant les demandes de la phase 2 manquantes dans prompts-conception.md, conserve cette tâche dans les éléments à compléter pour le rapport. Ne les reconstitue pas de mémoire et n'entreprends pas cette recherche maintenant.
Finalise les documents concernés, passe l'ADR-010 au statut accepté et mets à jour le journal de bord.
Ne commence aucune implémentation ni conception graphique. Aucun sous-agent, aucun audit supplémentaire.
Présente-moi simplement les modifications finales et les fichiers à inclure dans le commit. Ne fais ni commit ni push.
```

Réalisation : spécifications et ADR-010 finalisées (K1 à K6 tranchées) ; aucune implémentation.

### Conception artistique avec Claude Design (18/12/2026)

Trois demandes faites hors de Claude Code, entre D12 et D13 : trois directions artistiques, choix et perfectionnement de l'Archipel, pages pédagogiques. Texte exact, réalisations et comparaison avec la version livrée : [prompts-claude-design.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/conception-artistique/prompts-claude-design.md).

### D13 — Plan d'intégration du design system

```text
@"[chemin personnel anonymisé]\zip\Pedagogical Site Generator — Design System.zip"

La phase de conception artistique avec Claude Design est terminée. Je valide définitivement la direction artistique de l'Archipel des Piliers ainsi que les interfaces pédagogiques.
Je te fournis l'archive `Pedagogical Site Generator — Design System.zip`, contenant les prototypes, le code JavaScript, les styles CSS, les design tokens, les ressources graphiques originales et leur documentation.
Objectif
Transformer ce Design System en une base technique autonome, modulaire et réutilisable par notre futur skill V1, conformément aux spécifications déjà validées.
Travail demandé

1. Examine le contenu de l'archive et identifie les composants directement réutilisables.
2. Propose leur intégration dans l'architecture existante du projet.
3. Identifie les dépendances à l'environnement Claude Design et propose leur suppression.
4. Prévois l'utilisation locale des polices et des ressources graphiques afin de garantir le fonctionnement hors ligne.
5. Analyse la modularité de la carte, notamment son adaptation à différents nombres de chapitres.
6. Analyse la généralisation des laboratoires, des éditeurs et des simulateurs à différentes notions informatiques, sans dépendre de composants exclusivement consacrés aux piles.
7. Prévois la navigation réelle entre la carte et les chapitres, le déverrouillage des niveaux et la sauvegarde locale de la progression.
8. Définis les tests techniques nécessaires avant l'intégration au skill.
9. Prévois la conservation de l'export original et la documentation de notre démarche de conception artistique pour le rapport.

Contraintes

* Préserver fidèlement le design validé.
* Réutiliser le code et les ressources existants plutôt que les régénérer.
* Respecter les spécifications V1 et les décisions architecturales déjà validées.
* Conserver des sites statiques, autonomes et compatibles avec GitHub Pages.
* Garantir que les contenus pédagogiques essentiels restent accessibles sans JavaScript.
* Ne jamais présenter la simulation de code comme une véritable compilation du C.
* Ne pas modifier les résultats des expérimentations V0.

Organisation du travail
Propose une implémentation progressive avec des étapes courtes, des tests ciblés et des commits intermédiaires.
Minimise la consommation de tokens. Évite les lectures redondantes, les réécritures inutiles et les audits généraux. N'utilise aucun sous-agent pour cette phase de planification.
Pour le moment, analyse uniquement l'archive et propose ton plan d'intégration.
Ne modifie aucun fichier, ne commence pas l'implémentation du skill et n'effectue aucun commit ni push.
Attends ma validation.
```

Réalisation : analyse de l'export et plan en sept étapes, présenté dans la conversation ; aucun fichier modifié. Le chemin personnel de l'archive est anonymisé dans la demande ci-dessus.

### D14 — Validation du plan, révision du simulateur, archivage

```text
Je valide globalement ton plan d'intégration ainsi que les cinq choix proposés.
Je souhaite néanmoins revoir l'étape 5 concernant l'interpréteur C.
La création d'un interpréteur avancé prenant en charge les pointeurs, malloc, les structures, les fonctions, les boucles et la récursivité risque d'introduire une complexité excessive, une consommation importante de tokens et des erreurs scientifiques difficiles à détecter.
Je souhaite conserver toutes les fonctionnalités pédagogiques validées :

* Manipulation directe des structures.
* Modification des instructions C dans l'éditeur.
* Simulation des opérations.
* Synchronisation entre le code et les illustrations.
* Exécution pas à pas.
* Visualisation des états, variables et pointeurs lorsque cela est pertinent.
* Exercices avec validation interactive.

Privilégie cependant un moteur générique, modulaire et limité aux instructions nécessaires à chaque activité pédagogique.
Les opérations et règles de simulation propres à chaque notion devront pouvoir être définies par le skill, sans imposer la création d'un interpréteur C généraliste.
Toute instruction non prise en charge devra être explicitement signalée. Ne simule pas silencieusement une instruction dont le comportement n'est pas maîtrisé.
Nous testerons progressivement la faisabilité de cette approche sur les piles, les listes chaînées et la récursivité. Les exemples de véritable code C continueront à être vérifiés séparément avec GCC.
Concernant la carte, je valide la plage de 3 à 10 niveaux pour la V1. Il ne faudra toutefois pas sacrifier la progression pédagogique uniquement pour respecter cette limite.
Vérifie également que la sauvegarde de la progression fonctionne réellement entre les différentes pages, notamment lorsque le site est ouvert directement depuis les fichiers locaux. Prévois un fonctionnement dégradé propre si le stockage est indisponible.
Pour le reste, je valide ton plan.
Tu peux commencer uniquement l'étape 1 : archiver l'export original et documenter la démarche artistique.
Conserve les prompts, les trois directions explorées, notre choix final et les améliorations successives pour le rapport.
Minimise la consommation de tokens. Aucun sous-agent, aucun audit supplémentaire et aucune implémentation anticipée des étapes suivantes.
Présente-moi un bilan synthétique et le message de commit recommandé. Je gérerai les commits et les pushs avec GitHub Desktop.
```

Réalisation : étape 1 seulement : [conception-artistique/](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/conception-artistique/README.md). Plan retenu et révision du simulateur consignés dans le [journal de bord](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/journal-de-bord.md).

### D15 — Justification du choix artistique

19/12/2026, 00 h 12.

```text
La direction C, L'Archipel des Piliers, a été retenue pour les raisons suivantes :

* Une identité visuelle originale, immersive et éloignée des interfaces génériques générées par IA.
* Une palette de couleurs élégante et cohérente.
* Une représentation naturelle de la progression pédagogique à travers les îles et les ponts.
* Un univers fantastique mature, adapté à des étudiants universitaires.
* Un meilleur équilibre entre esthétique, lisibilité et immersion selon mon appréciation visuelle.
* La possibilité de réutiliser les ressources graphiques pour différentes notions.

Ce choix résulte d'une comparaison subjective des trois prototypes et ne constitue pas une mesure expérimentale.
Consigne cette justification dans la documentation de conception artistique.
```

Réalisation : justification ajoutée à [conception-artistique/README.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/conception-artistique/README.md) ; commit `bc18f7f`.

### D16 — Étape 2 : socle graphique

19/12/2026, 00 h 13.

```text
L'étape 1 est validée, commitée et pushée.
Tu peux commencer l'étape 2 : construction du socle graphique autonome, conformément au plan validé.

* Réutilise les ressources graphiques, les styles et les design tokens de l'export.
* Préserve fidèlement le design original.
* Intègre les polices localement, en conservant leurs licences.
* Supprime les dépendances à Claude Design et les ressources réseau indispensables.
* Vérifie le rendu hors ligne dans Edge et son ouverture par double-clic.
* Compare visuellement le résultat avec le prototype original.

Privilégie la réutilisation du code et minimise la consommation de tokens.
Ne commence pas encore la modularisation de la carte, le moteur de progression, le simulateur ou le skill.
Aucun sous-agent, aucun commit ni push. Présente un bilan synthétique à la fin de l'étape.
```

Réalisation : [socle](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/.claude/skills/generating-pedagogical-sites/assets/socle/README.md), polices locales, comparaison au prototype avec `tests/socle/comparer.py` ; commit `ba797fc`.

### D17 — Étape 3 : carte modulaire

19/12/2026, 00 h 31.

```text
L'étape 2 est validée, commitée et pushée.
Tu peux commencer l'étape 3 : modularisation de la carte.
Respecte les spécifications validées :

* Adaptation automatique de la carte à un nombre de chapitres compris entre 3 et 10.
* Positionnement cohérent des îles, des ponts et des niveaux.
* Conservation du sanctuaire pour le défi final.
* Conservation du marqueur, des animations et de l'identité visuelle.
* Adaptation aux différentes tailles d'écran, sans niveau inaccessible ni panneau masqué.
* Navigation accessible au clavier et respect de la réduction des animations.

Réutilise au maximum le moteur et les ressources existants.
Effectue les tests prévus dans le plan d'intégration et conserve leurs résultats.
Ne commence pas encore l'étape 4 concernant la navigation et la sauvegarde de la progression.
Minimise la consommation de tokens. Aucun sous-agent, aucun commit ni push. Présente un bilan synthétique et attends ma validation.
```

Réalisation : carte de 3 à 10 niveaux, `tests/socle/tester_carte.mjs` ([résultats](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/tests/socle/resultats/carte.md)) ; commit `de1d53a`.

### D18 — Étape 4 : navigation et progression

19/12/2026, 01 h 00.

```text
L'étape 3 est validée, commitée et pushée.
Tu peux commencer l'étape 4 : navigation et progression.
Implémente les fonctionnalités prévues dans nos spécifications :

* Navigation réelle entre la carte et les chapitres.
* Navigation entre les sections pédagogiques.
* Validation des défis et déverrouillage des niveaux suivants.
* Déplacement animé du marqueur.
* Validation du défi final.
* Sauvegarde et restauration de la progression.
* Isolation de la progression entre les différents sites générés.
* Mode de révision libre.
* Réinitialisation de la progression.
* Comportement dégradé lorsque le stockage local est indisponible.
* Accessibilité des contenus essentiels sans JavaScript.

Préserve le design et les animations validés.
Vérifie notamment la persistance de la progression après fermeture et réouverture du site, ainsi que lors de la navigation entre plusieurs pages ouvertes depuis les fichiers locaux.
Utilise des défis de démonstration pour tester le parcours, sans anticiper le développement du moteur de simulation.
Réutilise les composants existants, effectue les tests prévus et conserve leurs résultats.
Minimise la consommation de tokens. Aucun sous-agent, aucun commit ni push. Ne commence pas l'étape 5.
Présente un bilan synthétique et attends ma validation.
```

Réalisation : `parcours.js`, site de démonstration `tests/socle/site/`, `tester_parcours.mjs` ([résultats](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/tests/socle/resultats/parcours.md)).

### D19 — Règle de déverrouillage

19/12/2026, 01 h 18.

```text
Je valide l'étape 4, avec une seule modification concernant le déverrouillage des niveaux.

En mode progression normal, seul le premier niveau est initialement disponible. La réussite du défi d'un niveau débloque le niveau immédiatement suivant.

Le mode révision libre permet toujours d'accéder à tous les chapitres sans restriction.

Je valide les autres règles proposées.

Applique cette modification ciblée, adapte les tests concernés et documente la décision. Préserve le design et les animations existants.

Aucun nouvel audit général, aucun sous-agent, aucun commit ni push. Ne commence pas encore l'étape 5.
```

Réalisation : seul le premier niveau est ouvert au départ ; tests adaptés, décision au journal ; commit `bd2300d`.

### D20 — Carte sans bandes blanches

19/12/2026, 01 h 28. Une image était jointe ; elle n'est pas reproduite dans le dépôt.

```text
J'ai testé personnellement le parcours complet et je valide toutes les fonctionnalités.

Il reste cependant un léger défaut visuel sur mon écran : des bandes blanches apparaissent à gauche, à droite et sous la carte.

Identifie la cause et adapte l'affichage pour que la carte et son environnement occupent toute la surface disponible du navigateur.

Préserve les proportions, la netteté du pixel art et la position des panneaux. Aucun niveau ne doit être masqué et l'adaptation aux différentes tailles d'écran doit continuer à fonctionner.

Je souhaite un affichage immersif, sans bandes blanches, et non une déformation ou une refonte du design.

Effectue uniquement cette correction ciblée et les vérifications directement concernées. Aucun nouvel audit général, aucun sous-agent, aucun commit ni push.
```

Réalisation : `carte.js` : la carte couvre toute la fenêtre, sans déformation ; tests complétés à 18 tailles d'écran ; commit `26e163b`.

### D21 — Étape 5 : moteur de simulation

19/12/2026, 01 h 39.

```text
L'étape 4 est validée, commitée et pushée.
Tu peux commencer l'étape 5 : développement du moteur générique de simulation pédagogique.
Conformément à nos décisions précédentes, ne développe pas un interpréteur C généraliste.
Construis un moteur modulaire et réutilisable permettant :

* L'analyse d'un sous-ensemble clairement défini d'instructions C.
* La définition d'opérations propres à chaque notion pédagogique.
* L'exécution et le suivi des transformations d'état.
* L'exécution pas à pas.
* La synchronisation entre les instructions, les variables et les représentations visuelles.
* La détection des instructions non prises en charge et des opérations invalides.
* La limitation du nombre d'étapes afin d'éviter les blocages.
* La réinitialisation de la simulation.

N'exécute pas arbitrairement le texte saisi comme du JavaScript, notamment avec eval ou new Function.
Teste le moteur sur les piles, les listes chaînées et la récursivité, sans utiliser les notions réservées à la généralisation.
Compare les résultats simulés aux résultats de programmes C équivalents exécutés avec GCC lorsque cela est possible.
Le simulateur doit rester transparent sur ses limites et ne jamais être présenté comme un véritable compilateur C.
Réutilise les composants existants et privilégie la solution la plus simple permettant de respecter nos spécifications V1.
Ne commence pas encore l'intégration complète des laboratoires et défis prévue à l'étape 6.
Minimise la consommation de tokens. Aucun sous-agent, aucun commit ni push.
Présente les tests réalisés, les résultats obtenus et les limites restantes avant ma validation.
```

Réalisation : `moteur.js`, `simulateur.js`, comparaison à GCC avec `tester_moteur.mjs` ([résultats](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/tests/socle/resultats/moteur.md)) ; commit `1d4c1b5`.

### D22 — Étape 6 : laboratoires et défis

19/12/2026, 20 h 38.

```text
L'étape 5 est validée, commitée et pushée.
Tu peux commencer l'étape 6 : intégration des laboratoires, des visualisations interactives et des défis pédagogiques.
Réutilise le moteur de simulation générique développé à l'étape précédente et les composants graphiques du Design System.
Implémente :

* Les laboratoires permettant de manipuler directement les structures.
* La synchronisation entre les instructions C modifiables et les illustrations animées.
* La visualisation des variables, des états, des liens, des pointeurs et des appels lorsque cela est pertinent.
* Les exercices interactifs avec validation automatique.
* Les indices progressifs et les retours pédagogiques explicatifs.
* Les corrections détaillées.
* La liaison entre la réussite des défis et le système de progression.

Utilise les piles, les listes chaînées et la récursivité comme notions de démonstration et de validation.
Les composants du socle doivent rester génériques. Les opérations, les données, les règles de validation et les visualisations propres à une notion doivent pouvoir être définies par le futur skill.
Respecte les limites du sous-ensemble C pris en charge. Toute instruction non prise en charge doit être signalée explicitement. Les exemples de véritable code C restent vérifiés séparément avec GCC.
Vérifie particulièrement la cohérence entre les manipulations directes, le code simulé, l'état affiché et la validation des défis.
Préserve intégralement le design, les animations, la navigation et la progression déjà validés.
Effectue les tests fonctionnels et les vérifications de non-régression nécessaires. Consigne les résultats et les limites réelles.
Minimise la consommation de tokens. Aucun sous-agent, aucun audit global, aucun commit ni push.
Ne commence pas encore l'étape 7 ni la rédaction du SKILL.md.
Présente un bilan synthétique et attends ma validation.
```

Réalisation : `vues.js`, `activites.js`, site `tests/socle/activites/`, `tester_activites.mjs` ([résultats](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/tests/socle/resultats/activites.md)) ; commit `7325b19`.

### D23 — Étape 7 : validation du socle

21/12/2026, 00 h 40.

```text
L'étape 6 est validée, commitée et pushée.
Tu peux commencer l'étape 7 : intégration et validation finale du socle pédagogique.
Je souhaite apporter une modification mineure au barème : ne pénalise pas les tentatives incorrectes, afin d'encourager l'expérimentation. Conserve les pénalités liées aux indices et à la consultation de la correction. Le déverrouillage doit dépendre de la réussite du défi, indépendamment du score.
Réutilise le site de démonstration existant plutôt que de créer un nouveau site complet inutilement.
Vérifie que tous les composants fonctionnent ensemble :

* Carte modulaire et transitions.
* Navigation pédagogique.
* Laboratoires interactifs.
* Éditeur C et simulation synchronisée.
* Exercices, indices et corrections.
* Défis et progression sauvegardée.
* Thèmes clair et sombre.
* Fonctionnement autonome hors ligne.
* Accessibilité des contenus essentiels sans JavaScript.

Vérifie également que le socle ne contient aucun contenu pédagogique spécifique aux notions testées et que ses interfaces permettront au futur skill de générer de nouvelles activités.
Conserve les limitations connues dans la documentation. Ne présente pas la validation de quelques cas de test comme une preuve générale de correction algorithmique.
Corrige uniquement les défauts réellement constatés.
Minimise la consommation de tokens, réutilise les tests existants et évite les audits redondants.
Ne lance aucune expérimentation officielle, n'utilise pas les notions réservées à la généralisation et ne commence pas encore la rédaction du SKILL.md.
Aucun sous-agent, aucun commit ni push.
Présente un bilan final du socle, les éventuels points bloquants et le message de commit recommandé.
```

Réalisation : barème sans pénalité pour les essais faux, test des deux thèmes, non-régression ; commit `069a2f2`.

## Séance 4 — Phase 3 : skill V1 et essais de développement (21/12/2026)

### D24 — Conception du skill V1

21/12/2026, 00 h 51.

```text
L'étape 7 est validée, commitée et pushée. Le socle pédagogique est désormais terminé.
Nous pouvons commencer la conception et l'implémentation du véritable skill V1 : generating-pedagogical-sites.
Objectif
Le skill doit permettre de générer automatiquement un site pédagogique complet à partir d'une notion informatique fournie par l'utilisateur, conformément à l'énoncé universitaire, au cahier des charges et aux spécifications V1 validées.
Fonctionnement attendu
Le skill devra :

1. Analyser la notion, le niveau de l'étudiant et les éventuels documents de cours fournis.
2. Construire une progression pédagogique cohérente de 3 à 10 chapitres.
3. Générer des explications, illustrations, exemples commentés et exercices corrigés.
4. Utiliser exclusivement le langage C pour les contenus de programmation pédagogique.
5. Réutiliser le socle graphique existant sans réinventer son design.
6. Configurer la carte, les chapitres, les laboratoires et les défis selon la notion.
7. Exploiter le moteur générique de simulation en respectant strictement ses capacités.
8. Vérifier les contenus scientifiques, les exemples C, les corrections et les interactions.
9. Corriger les défauts constatés avant de livrer le site.
10. Produire un site autonome, consultable hors ligne et compatible avec GitHub Pages.

Structure du skill
Crée un SKILL.md concis et efficace, contenant les instructions essentielles du processus de génération.
Répartis les informations complémentaires dans les références, les ressources et les scripts nécessaires, conformément à l'architecture déjà validée.
Privilégie le chargement progressif des références pour éviter une consommation excessive de contexte.
Documente précisément les interfaces du socle et la manière dont le skill doit définir les données, les activités, les opérations et les règles de validation.
Le skill doit être entièrement portable : il ne doit dépendre ni du dossier tests, ni des anciennes expérimentations, ni de la documentation externe à son propre dossier.
Qualité et vérifications
Prévois une procédure de validation comprenant :

* Conformité aux exigences pédagogiques.
* Exactitude scientifique et vérification des exemples C avec GCC lorsque les permissions le permettent.
* Cohérence entre le code simulé, les illustrations et les défis.
* Vérification des liens et des ressources.
* Affichage effectif des illustrations et des interactions lorsqu'un navigateur est disponible.
* Fonctionnement hors ligne.
* Accessibilité des contenus essentiels sans JavaScript.

Toute vérification indisponible doit être signalée explicitement.
N'invente aucun résultat de test et ne contourne aucune permission.
Généralisation
N'intègre aucun cours ni aucune activité prédéfinie propre aux notions évaluées.
Le skill doit apprendre à exploiter des composants génériques plutôt qu'à reproduire les sites de démonstration.
Respecte les limitations de notre protocole et ne consulte pas les notions réservées à la généralisation pour optimiser le skill.
Organisation
Commence par examiner les interfaces existantes du socle, puis implémente le skill et ses ressources nécessaires.
Vérifie sa structure, ses références, sa portabilité et la validité de ses instructions, sans générer encore de cours complet.
Minimise la consommation de tokens. Évite de réécrire les composants déjà fonctionnels et de multiplier les documents inutiles.
Aucun sous-agent, aucun audit global, aucune expérimentation officielle, aucun commit ni push.
À la fin, présente-moi l'arborescence du skill, son fonctionnement, ses vérifications et ses éventuelles limitations.
Attends ma validation avant le lancement de la première génération V1.
```

Réalisation : [SKILL.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/.claude/skills/generating-pedagogical-sites/SKILL.md), références, modèles, scripts de préparation et de vérification ; tests dans `tests/skill/`.

### D25 — Validation du skill V1 avant essai

21/12/2026, 01 h 12.

```text
Je valide la structure et le fonctionnement du skill V1.
Je valide également les huit parties obligatoires de F4 réparties sur l'ensemble du site, sans imposer leur répétition dans chaque chapitre.
Je valide le lancement d'un navigateur depuis Python pour vérifier les sites locaux, à condition de respecter strictement les permissions de l'environnement expérimental. Si une opération est refusée ou indisponible, signale-le sans contourner les restrictions.
Avant le premier essai officiel :

1. Définis une grille complémentaire concise permettant d'évaluer :
   * La fidélité au design system.
   * La carte et la navigation.
   * La progression et le déverrouillage.
   * Les laboratoires interactifs.
   * La synchronisation entre le code et les visualisations.
   * La qualité des défis et des retours pédagogiques.
   * L'autonomie hors ligne.
2. Conserve intégralement la grille historique v1.2 pour les comparaisons avec la baseline.
3. Vérifie, par un test minimal dans l'environnement expérimental isolé, que le skill est découvert et peut être invoqué. Vérifie également son déclenchement automatique dans la mesure du possible, en t'appuyant sur les traces plutôt que sur la seule déclaration du modèle.
4. Vérifie que les scripts peuvent fonctionner avec les permissions expérimentales existantes.
5. Documente les décisions et les résultats réellement observés.

Prévois une limite raisonnable aux cycles de correction pendant les générations afin d'éviter une consommation excessive de tokens.
Ne modifie pas le socle graphique pour le moment. Les petites imperfections visuelles seront examinées au cours des expérimentations V1.
Aucun nouvel audit général, aucun sous-agent et aucune génération complète de site.
Ne lance pas encore EXP-006 et n'effectue aucun commit ni push.
Présente-moi un bilan synthétique et indique les éventuels points bloquants.
```

Réalisation : [grille complémentaire](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/grille-complementaire-v1.md), [ADR-011](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/decisions/ADR-011-validation-skill-v1.md), quatre tests courts dans l'environnement isolé (journal) ; commit `0f8fbf0`, tag `skill-v1.0`.

### D26 — Lancement d'EXP-006

21/12/2026, 01 h 21.

```text
Je valide l'ensemble des décisions, notamment le balisage du code et l'ADR-011.

Le commit et le push sont effectués.

Lance EXP-006 sur les piles avec le skill V1, en respectant strictement le protocole expérimental validé.

Vérifie notamment le déclenchement automatique du skill, la qualité pédagogique, l'exactitude scientifique, l'utilisation exclusive du C, le fonctionnement des activités interactives et la fidélité au Design System.

Applique la grille historique v1.2 et la grille complémentaire V1. Conserve toutes les preuves nécessaires au rapport.

Ne modifie pas le skill pendant l'expérimentation.
Ne lance pas EXP-007 sans ma validation.
```

Réalisation : [EXP-006](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-006_v1_piles) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-006_v1_piles/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-006_v1_piles/evaluation.md)). Le socle n'a pas été installé : erreur bloquante.

### D27 — Finalisation d'EXP-006, correction V1.1

21/12/2026, 01 h 47.

```text
Je valide la conservation d'EXP-006 comme expérimentation comportant une erreur bloquante.

Pour les critères manuels, évalue le site réellement livré et non la copie réparée. Conserve les résultats de cette dernière à titre indicatif uniquement.

Finalise l'évaluation, le tableau de synthèse et le journal de bord.

Ensuite, propose une correction ciblée du skill V1.1 :

- Utiliser dès le départ Bash pour lancer les scripts Python, conformément aux permissions expérimentales.
- Vérifier immédiatement que le socle est correctement installé avant de poursuivre la génération.
- En cas d'échec bloquant de la préparation, arrêter proprement la génération pour éviter de consommer inutilement des tokens.
- Respecter les refus de permissions sans chercher à les contourner.
- Identifier si le problème concernant les #include relève du site généré ou du vérificateur.
- Documenter les corrections dans le CHANGELOG et le journal de bord.

Ne modifie ni EXP-006 ni les grilles d'évaluation ni le design system.

Préserve la version V1.0 avec son tag sur le commit 0f8fbf0.

Nous retesterons les piles avec la V1.1 avant de passer aux listes chaînées.

Ne lance aucune nouvelle génération sans ma validation.
Limite les relectures inutiles et n'utilise pas de sous-agents.
```

Réalisation : EXP-006 finalisé ; version 1.1.0 du skill ([CHANGELOG](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/.claude/skills/generating-pedagogical-sites/CHANGELOG.md)).

### D28 — Validation de la V1.1

21/12/2026, 01 h 55.

```text
Je valide les corrections de la V1.1.

Teste simplement le cas d'un socle incomplet dans une copie temporaire du skill, sans modifier le socle original. Vérifie que preparer.py détecte bien l'absence d'un fichier indispensable.

Ne lance aucune génération pour le moment et ne réalise pas d'audit supplémentaire.
```

Réalisation : le test a d'abord échoué (`SOCLE OK` affiché à tort), `preparer.py` a été corrigé, puis l'absence a été détectée ; commit `273c1e8`, tag `skill-v1.1`.

### D29 — Lancement d'EXP-007

21/12/2026, 02 h 06.

```text
Les tags skill-v1.0 et skill-v1.1 sont créés et poussés sur GitHub. Le dépôt est commité et poussé.

Lance EXP-007 sur les piles avec le skill V1.1 extrait du tag skill-v1.1.

Respecte strictement les mêmes conditions expérimentales qu'EXP-006 et conserve le prompt original à l'identique.

Vérifie le déclenchement automatique du skill et évalue le site généré avec les deux grilles prévues.

Conserve les traces, les résultats et les preuves nécessaires au rapport.

Ne modifie pas le skill pendant l'expérimentation.
Ne lance pas d'autre expérimentation sans ma validation.
N'utilise pas de sous-agents.
```

Réalisation : [EXP-007](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-007_v1.1_piles) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-007_v1.1_piles/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-007_v1.1_piles/evaluation.md)).

### D30 — Reprise après interruption

21/12/2026, 02 h 41. La session venait d'être arrêtée par la limite d'utilisation.

```text
Une erreur s’est produite pendant que vous travailliez. Veuillez reprendre là où vous vous étiez arrêté.
```

Réalisation : évaluation d'EXP-007 reprise.

### D31 — Finalisation d'EXP-007

21/12/2026, 02 h 59.

```text
J'ai testé personnellement le site EXP-007 et je suis très satisfait du résultat.

Vérifie les critères N2 et Y2 qui n'ont pas encore été testés. Tranche S1 et U4 en appliquant strictement la grille existante.

Finalise l'évaluation, le tableau de synthèse et le journal de bord. Conserve les défauts mineurs et les limites observées.

Ne modifie ni le site généré ni le skill V1.1.

Ne lance pas EXP-008 avant ma validation.
```

Réalisation : N2 et Y2 vérifiés, S1 et U4 tranchés ; tableau et journal complétés ; commit `3977bce`.

### D32 — Lancement d'EXP-008

21/12/2026, 03 h 04.

```text
Je valide l'évaluation finale d'EXP-007. Le commit et le push sont effectués.

Lance EXP-008 sur les listes chaînées avec le skill V1.1 extrait du tag skill-v1.1.

Utilise exactement le prompt d'EXP-002 et respecte les conditions expérimentales validées.

Applique les deux grilles d'évaluation et conserve toutes les preuves nécessaires au rapport.

Ne modifie pas le skill ni le socle pendant l'expérimentation.
Ne lance pas EXP-009 sans ma validation.
N'utilise pas de sous-agents.
```

Réalisation : [EXP-008](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-008_v1.1_listes-chainees) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-008_v1.1_listes-chainees/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-008_v1.1_listes-chainees/evaluation.md)).

### D33 — Finalisation d'EXP-008

21/12/2026, 03 h 40.

```text
Je valide les notes proposées pour EXP-008, notamment U2 = 1, D3 = 1 et Y2 = 2.

Finalise l'évaluation, le tableau de synthèse et le journal de bord.

Conserve les défauts constatés pour la prochaine version du skill.

Ne modifie ni le site, ni le skill, ni le socle.
Ne lance pas encore EXP-009.
```

Réalisation : notes retenues, défauts conservés pour la version suivante (journal) ; commit `ebd5df8`.

### D34 — Lancement d'EXP-009

21/12/2026, 03 h 42.

```text
Je valide la finalisation d'EXP-008 et les défauts recensés pour la prochaine version du skill.

Le commit et le push sont effectués.

Lance EXP-009 sur la récursivité avec le skill V1.1 extrait du tag skill-v1.1.

Utilise exactement le prompt d'EXP-003 et respecte les mêmes conditions expérimentales.

Applique les deux grilles d'évaluation et conserve les preuves nécessaires au rapport.

Ne modifie ni le skill ni le socle pendant l'expérimentation.
Ne lance aucune autre expérimentation sans ma validation.
N'utilise pas de sous-agents.
```

Réalisation : [EXP-009](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-009_v1.1_recursivite) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-009_v1.1_recursivite/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-009_v1.1_recursivite/evaluation.md)).

### D35 — Finalisation d'EXP-009

21/12/2026, 04 h 12.

```text
Je valide les notes proposées pour EXP-009, avec U2 = 1, D3 = 1, Y2 = 2 et Q1 = 1.

Pour Q1, applique strictement le descripteur de la grille : une solution ne respectant pas l'exigence de récursivité terminale ne doit pas être acceptée.

Finalise l'évaluation, le tableau de synthèse et le journal de bord.

Conserve les défauts et les limites observés.

Ne modifie ni le site, ni le skill, ni le socle.
Ne commence pas encore la V2.
```

Réalisation : notes retenues, dont Q1 = 1 ; commit `498227b`.

## Séance 5 — Skill V2.0 (21/12/2026)

### D36 — Synthèse et plan de la V2

21/12/2026, 04 h 17.

```text
Nous entrons dans la phase de perfectionnement du skill V2.

Rédige une synthèse comparative des expérimentations EXP-001 à EXP-009, en distinguant les résultats sans skill, avec la V1.0 et avec la V1.1.

À partir des défauts réellement constatés dans EXP-007, EXP-008 et EXP-009, propose un plan ciblé de conception de la V2.

Traite notamment :

- Les débordements horizontaux sur mobile, les tableaux larges, les blocs de code et la barre des sections.
- Les chevauchements d'étiquettes dans les illustrations.
- La précision des libellés du simulateur : sommet, pointeur pendant, mémoire libérée et accords grammaticaux.
- La validation des défis : vérifier autant que possible que la solution respecte également la méthode imposée par l'énoncé, et pas uniquement le résultat attendu.
- La cohérence scientifique et pédagogique entre le texte, les illustrations et le code.
- La lisibilité du contenu sans JavaScript.
- La clarification des règles relatives aux outils et aux refus de permissions, sans contourner ces refus.

Pour chaque amélioration, indique :
- le défaut expérimental qui la justifie ;
- sa cause ;
- les fichiers concernés ;
- la correction proposée ;
- les tests permettant de vérifier la correction ;
- les éventuels risques de régression.

Préserve notre direction artistique, les animations, la progression, la généricité du skill et son fonctionnement hors ligne.

Ne modifie pas les expérimentations archivées, les grilles d'évaluation ni les permissions expérimentales.

N'utilise pas les notions réservées à la généralisation pour concevoir les corrections.

Privilégie les modifications ciblées, sans ajouter de dépendances inutiles.

Ne réalise pas de nouvel audit complet.
N'utilise pas de sous-agents.
Ne commence pas l'implémentation avant ma validation du plan.
```

Réalisation : [synthese-v1-et-plan-v2.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/synthese-v1-et-plan-v2.md).

### D37 — Validation du plan V2

21/12/2026, 04 h 24.

```text
Je valide le plan V2 et j'autorise les modifications ciblées du socle nécessaires aux corrections identifiées.

Tu peux commencer l'implémentation.

Respecte les conditions suivantes :

- Préserve notre direction artistique, la carte, les animations, les thèmes et l'ergonomie sur ordinateur.
- Limite les modifications du socle aux défauts documentés.
- Pour les défis, vérifie les contraintes algorithmiques dans les limites du sous-ensemble de C déjà pris en charge. Ne transforme pas le simulateur en compilateur complet.
- Ne présente jamais une analyse de la forme du programme comme une preuve générale de sa correction.
- Teste les solutions conformes et les contre-exemples fonctionnels mais interdits.
- Conserve le contrôle géométrique des figures sous forme d'avertissements afin de tenir compte des faux positifs.
- Vérifie l'affichage à 375 px section par section, en confirmant la largeur réelle du navigateur.
- Exécute les tests de non-régression existants et ajoute les tests ciblés nécessaires.
- Compare les écrans de référence avec le design validé, en distinguant les différences intentionnelles des régressions.
- Préserve les expérimentations archivées, les grilles, le protocole et les permissions expérimentales.
- N'utilise pas les notions réservées à la généralisation pendant l'implémentation.
- Mets à jour le CHANGELOG et le journal de bord.

N'ajoute aucune dépendance inutile.
N'utilise pas de sous-agents.
Ne lance aucune génération expérimentale complète.
Ne fais ni commit ni push.

Présente-moi les modifications, les résultats des tests et les limites restantes avant validation de la V2.

Toute modification du socle doit être strictement justifiée par un défaut expérimental identifié. Aucune refonte graphique ni modification esthétique non nécessaire n'est autorisée.
```

Réalisation : implémentation commencée, puis interrompue par la mise en veille du PC (voir D38).

### D38 — Bilan après interruption

21/12/2026, 13 h 38. Message envoyé pendant que Claude travaillait.

```text
La session précédente tourne depuis 9 heures et mon ordinateur est passé en veille pendant son exécution.

Vérifie l'état actuel du projet avec git status.

Identifie précisément :
- les modifications V2 déjà réalisées ;
- les tests déjà exécutés ;
- les opérations interrompues ;
- le travail restant.

Ne recommence pas le travail déjà effectué.
Ne supprime et ne restaure aucun fichier.
Ne lance pas de nouvel audit complet.

Présente-moi un bilan avant de reprendre l'implémentation.
```

Réalisation : bilan présenté dans la conversation, avant la reprise.

### D39 — Correctifs CSS

21/12/2026, 13 h 39.

```text
Oui, reprends par l'étape 1 uniquement.

Termine les mesures du correctif CSS sur EXP-008 et EXP-009, puis applique les corrections nécessaires au socle.

Vérifie que les débordements sont réellement résolus et non simplement masqués.

Encadre les opérations dans le navigateur avec des délais maximums. Si une mesure se bloque, interromps-la, identifie sa cause et présente le problème plutôt que d'attendre indéfiniment.

Réutilise les résultats déjà obtenus et ne recommence pas les tests de référence inutilement.

Ne modifie aucune expérimentation archivée.
Ne change pas la direction artistique.
N'utilise pas de sous-agents.
Ne fais ni commit ni push.

Arrête-toi après la validation des corrections CSS et présente-moi les résultats.
```

Réalisation : débordements à 375 px corrigés dans `pages.css`, vérifiés sur des copies des sites d'EXP-007 à EXP-009.

### D40 — Contrôles de verifier_site.py

21/12/2026, 13 h 54.

```text
Je valide les corrections CSS de la V2.

Passe maintenant à l'amélioration de verifier_site.py et aux tests ciblés associés.

Implémente les contrôles prévus dans le plan V2 :
- affichage à 375 px, section par section, en tenant également compte de l'état de progression ;
- lisibilité des figures et chevauchements d'étiquettes, sous forme d'avertissements ;
- présence du conteneur lx-tableau autour des tableaux ;
- validation des exigences de méthode des défis, avec des solutions conformes et des contre-exemples fonctionnels mais interdits.

Distingue les véritables débordements de page des défilements internes volontaires.

Teste la détection des défauts par injection dans des copies temporaires.

Conserve les délais maximums pour les opérations du navigateur.
Ne modifie aucune expérimentation archivée.
N'ajoute aucune dépendance nouvelle.
Ne lance aucune génération expérimentale.
N'utilise pas de sous-agents.
Ne fais ni commit ni push.

Arrête-toi après les tests ciblés et présente les résultats ainsi que les limites restantes.
```

Réalisation : contrôle à 375 px, lisibilité des figures, `lx-tableau`, exigences de méthode et contre-exemples ; défauts injectés dans `tests/skill/tester_skill.py`.

### D41 — Sommaire statique et documentation

21/12/2026, 14 h 18.

```text
Je valide les contrôles ajoutés et les résultats des tests.

Passe au troisième bloc :

1. Implémente le sommaire statique pour permettre la navigation dans les chapitres sans JavaScript. Vérifie qu'il ne crée aucun doublon lorsque JavaScript est activé.

2. Mets à jour SKILL.md, les modèles et les références pour documenter :
- le conteneur lx-tableau ;
- les règles de lisibilité des figures ;
- les exigences de méthode et les contre-exemples des défis ;
- les limites de l'analyse du code par le simulateur ;
- la cohérence entre le texte, les figures, le code et les corrections ;
- l'utilisation des outils et le respect des refus de permissions.

3. Précise que data-libre doit rester exceptionnel et ne doit pas servir à masquer des défauts de lisibilité.

4. Mets à jour le CHANGELOG pour la version 2.0.0 et le journal de bord.

Conserve un SKILL.md concis et privilégie les références pour les détails techniques.

Effectue les tests ciblés nécessaires au sommaire et aux modèles.

Ne modifie aucune expérimentation archivée.
Ne lance aucune génération expérimentale.
N'effectue pas encore la non-régression finale complète.
N'utilise pas de sous-agents.
Ne fais ni commit ni push.

Présente-moi les résultats avant la validation finale de la V2.
```

Réalisation : sommaire lisible sans JavaScript, SKILL.md, modèles et références mis à jour, version 2.0.0 au [CHANGELOG](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/.claude/skills/generating-pedagogical-sites/CHANGELOG.md).

### D42 — Non-régression finale de la V2

21/12/2026, 14 h 38.

```text
Je valide le troisième bloc.

Lance maintenant la non-régression finale complète du skill V2.

1. Exécute les suites de tests existantes :
- tester_moteur.mjs
- tester_activites.mjs
- tester_parcours.mjs
- tester_carte.mjs
- tester_skill.py

2. Exécute comparer.py pour comparer les écrans de référence au design validé. Distingue les corrections intentionnelles des véritables régressions.

3. Vérifie les deux thèmes, notamment aux largeurs comprises entre 768 et 860 px.

4. Vérifie que le sommaire statique reste utilisable sans JavaScript et en cas d'échec de l'initialisation du sommaire dynamique.

5. Confirme la portabilité du skill et le fonctionnement de ses scripts dans l'environnement expérimental isolé, sans génération complète.

6. Consigne les résultats et les limites restantes dans la documentation.

Utilise des délais maximums pour éviter les opérations bloquées. Ne répète pas inutilement les tests réussis.

Ne corrige que les véritables défauts de régression constatés.
Ne modifie aucune expérimentation archivée.
Ne change pas les conditions expérimentales.
N'ajoute aucune nouvelle fonctionnalité.
N'utilise pas de sous-agents.
Ne lance aucune expérimentation officielle.
Ne fais ni commit ni push.

Présente-moi un bilan final indiquant si la V2 est prête à être figée.
```

Réalisation : cinq suites sans échec, comparaison des écrans, portabilité dans l'environnement isolé (journal) ; commit `01c9172`, tag `skill-v2.0`.

## Séance 6 — Tests de généralisation, V2.0 (21 et 22/12/2026)

### D43 — Lancement d'EXP-010

21/12/2026, 14 h 57.

```text
Je valide définitivement la V2.0. Le dépôt est commité et poussé, et le tag skill-v2.0 est disponible sur GitHub.

Lance EXP-010 sur les arbres binaires de recherche avec le skill extrait du tag skill-v2.0.

Utilise exactement le prompt d'EXP-004 et respecte les conditions expérimentales validées.

Vérifie particulièrement :
- le déclenchement automatique du skill ;
- l'exactitude scientifique et l'utilisation exclusive du C ;
- l'affichage des illustrations d'arbres ;
- la pertinence des laboratoires et des simulateurs interactifs ;
- la validation des défis ;
- les corrections apportées par la V2.

Applique les deux grilles d'évaluation et conserve les preuves nécessaires au rapport.

Ne modifie ni le skill ni le socle pendant l'expérimentation.
Ne lance pas EXP-011 sans ma validation.
N'utilise pas de sous-agents.
Ne fais ni commit ni push.
```

Réalisation : [EXP-010](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-010_v2.0_abr) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-010_v2.0_abr/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-010_v2.0_abr/evaluation.md)).

### D44 — Reprise

21/12/2026, 19 h 30. La session avait été arrêtée par la limite d'utilisation.

```text
reprend la ou tu en etait
```

Réalisation : évaluation d'EXP-010 reprise.

### D45 — Réévaluation d'EXP-010

21/12/2026, 19 h 40.

```text
J'ai personnellement testé le site EXP-010.

Je considère l'absence de représentation visuelle de l'ABR dans les laboratoires comme un défaut fonctionnel majeur.

La manipulation directe des structures de données constitue une fonctionnalité centrale du projet, et non un simple complément esthétique.

Réévalue L1, L2 et Y2 conformément aux descripteurs de la grille, en tenant compte de cette observation.

Consigne ce défaut comme une priorité haute pour la prochaine version du skill.

La future correction devra notamment vérifier que les opérations produisent un changement visible et cohérent dans la structure représentée.

Finalise l'évaluation, la synthèse et le journal de bord.

Ne modifie ni le site ni le skill pour le moment.
Ne lance pas encore EXP-011.
```

Réalisation : L1 = 1, L2 = 1, Y2 = 1 ; laboratoires vides consignés en priorité haute ; commit `5de27a9`.

### D46 — Lancement d'EXP-011

21/12/2026, 19 h 42.

```text
Je valide l'évaluation définitive d'EXP-010.

Le commit et le push sont effectués.

Lance EXP-011 sur les interfaces avec le skill V2.0 extrait du tag skill-v2.0.

Utilise exactement le prompt d'EXP-005 et respecte les mêmes conditions expérimentales.

Utilise le référentiel du cours uniquement pour l'évaluation.

Applique les deux grilles et vérifie particulièrement le fonctionnement réel des activités interactives.

Ne modifie ni le skill ni le socle.
Ne lance pas EXP-012 sans ma validation.
N'utilise pas de sous-agents.
```

Réalisation : [EXP-011](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-011_v2.0_interfaces) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-011_v2.0_interfaces/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-011_v2.0_interfaces/evaluation.md)).

### D47 — Finalisation d'EXP-011

21/12/2026, 20 h 30. Un premier envoi, qui ne contenait que la première phrase, a été interrompu par l'étudiant. Il n'est pas répété ici.

```text
J'ai personnellement testé EXP-011 et confirmé l'impossibilité de saisir une réponse aux défis concernés, ce qui empêche la progression normale.

Je valide les notes proposées pour EXP-011, notamment :

Q1 = 0
R1 = 1
D2 = 2
Q2 = 2
L3 = 2
Y2 = 2

Je valide également la présence d'une erreur bloquante.

Consigne en priorité haute la nécessité de vérifier chaque défi
dans son interface réelle, depuis la saisie de la réponse
jusqu'au déverrouillage du niveau suivant.

Finalise l'évaluation, le tableau de synthèse et le journal de bord.

Ne modifie ni le site, ni le skill, ni le socle.
Ne lance pas encore EXP-012.
```

Réalisation : notes et erreur bloquante retenues ; priorité haute consignée au journal ; commit `04c4ca9`.

### D48 — Lancement d'EXP-012

21/12/2026, 20 h 31.

```text
Je valide la finalisation d'EXP-011.

Le commit et le push sont effectués.

Lance EXP-012 sur les files avec le skill V2.0 extrait du tag skill-v2.0.

Utilise le prompt standard du protocole expérimental, en changeant uniquement la notion.

Respecte les mêmes conditions expérimentales et applique les deux grilles d'évaluation.

Vérifie particulièrement le fonctionnement réel des laboratoires, des simulateurs, des défis et du parcours de progression.

Conserve toutes les preuves nécessaires au rapport.

Ne modifie ni le skill ni le socle.
Ne lance pas EXP-013 sans ma validation.
N'utilise pas de sous-agents.
```

Réalisation : [EXP-012](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-012_v2.0_files) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-012_v2.0_files/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-012_v2.0_files/evaluation.md)).

### D49 — Finalisation d'EXP-012

21/12/2026, 21 h 55.

```text
Je valide l'ensemble des notes proposées pour EXP-012.

Conserve le laboratoire vide comme défaut majeur non bloquant.

Consigne le caractère récurrent de ce défaut, déjà observé dans EXP-010, comme priorité haute pour la V2.1.

Finalise l'évaluation, le tableau de synthèse et le journal de bord.

Ne modifie ni le site ni le skill.
Ne lance pas encore EXP-013.
```

Réalisation : défaut récurrent consigné ; commit `be84003`.

### D50 — Lancement d'EXP-013

21/12/2026, 21 h 57.

```text
Lance EXP-013 sur les tables de hachage avec le skill V2.0 extrait du tag skill-v2.0.

Utilise le prompt standard du protocole en changeant uniquement la notion.

Respecte les mêmes conditions expérimentales et applique les deux grilles.

Vérifie particulièrement le fonctionnement réel des laboratoires, des simulateurs, des défis et de la progression.

Ne modifie ni le skill ni le socle.
N'utilise pas de sous-agents.
Attends ma validation à la fin de l'évaluation.
```

Réalisation : [EXP-013](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-013_v2.0_tables-hachage) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-013_v2.0_tables-hachage/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-013_v2.0_tables-hachage/evaluation.md)).

### D51 — Reprise

22/12/2026, 00 h 21. Message de reprise en anglais. La transcription ne dit pas s'il a été tapé ou envoyé par un bouton de l'application.

```text
I hit my usage limit while you were working, but it has reset now. Please continue from where you left off.
```

Réalisation : évaluation d'EXP-013 reprise, avec Claude Opus 5.6.

### D52 — Finalisation d'EXP-013

22/12/2026, 00 h 58.

```text
Je valide les notes proposées pour EXP-013 ainsi que l'erreur bloquante.

Consigne le caractère récurrent des questions sans champ de réponse, déjà observé dans EXP-011.

Conserve la réserve méthodologique concernant le changement de modèle d'évaluation vers Opus 5.6.

Finalise l'évaluation, le tableau de synthèse et le journal de bord.

Ne modifie ni le site ni le skill.
Ne commence pas encore la V2.1.
```

Réalisation : notes, erreur bloquante et réserve sur l'évaluateur consignées ; commit `5f8f580`.

## Séance 7 — Skill V2.1 et essais finaux (22/12/2026)

### D53 — V2.1 corrective

22/12/2026, 01 h 01.

```text
Nous passons à la V2.1 corrective, destinée à finaliser le skill.

À partir des défauts constatés dans EXP-007 à EXP-013,
effectue uniquement les corrections nécessaires à sa fiabilité.

Priorités :

1. Laboratoires
Garantir que chaque manipulation produit l'effet visuel attendu.
Distinguer la visualisation de la structure de sa libération mémoire.
Détecter automatiquement les laboratoires qui restent
incorrectement vides après une insertion.

2. Questions et exercices
Garantir la présence de champs de réponse utilisables.
Vérifier la saisie et la validation depuis l'interface réelle.

3. Défis et progression
Tester chaque défi avec une mauvaise et une bonne réponse.
Vérifier le parcours guidé complet depuis la carte,
sans contourner les verrouillages.

4. Exactitude des validations
Renforcer les cas limites et les contre-exemples des défis.
Ne pas prétendre garantir la correction générale d'un algorithme.

5. Ergonomie
Corriger le recouvrement du titre et du bouton de thème sur mobile.
Éliminer les visualisations inutiles ou trompeuses.

Ajoute les tests de régression correspondant aux défauts constatés.
Utilise des copies temporaires des expérimentations pour les reproduire.

Préserve le design, la généricité et le fonctionnement hors ligne.
Ne modifie aucune archive expérimentale.
N'ajoute aucune nouvelle fonctionnalité ni dépendance.
Limite les relectures et les vérifications redondantes.
Encadre les opérations avec des délais maximums.

Mets à jour le CHANGELOG et le journal de bord.
N'utilise pas de sous-agents.
Ne lance pas de génération expérimentale complète.
Ne fais ni commit ni push.

Présente-moi les résultats avant la validation finale.
```

Réalisation : laboratoires, champs de réponse, contre-exemples, parcours guidé et titre mobile corrigés (version 2.1.0 du [CHANGELOG](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/.claude/skills/generating-pedagogical-sites/CHANGELOG.md)) ; `tests/skill/tester_regressions.py`.

### D54 — Reprise des tests

22/12/2026, 13 h 19.

```text
la commande etait en cours dexecution depuis 11h je lai arreter, reprend la ou tu en etait : "suite complete du skill sur letat final"
```

Réalisation : suite complète du skill relancée, avec une durée limitée par vérification : 53 contrôles, 0 échec (journal) ; commit `0979fec`, tag `skill-v2.1`.

### D55 — Lancement d'EXP-014

22/12/2026, 13 h 39.

```text
Je valide la V2.1. Le commit, le push et le tag skill-v2.1 sont effectués.

Lance EXP-014 sur les arbres binaires de recherche avec le skill V2.1 extrait du tag skill-v2.1.

Conserve exactement le prompt et les conditions expérimentales d'EXP-010.

Vérifie particulièrement :
- la manipulation visuelle des arbres dans les laboratoires ;
- la cohérence entre le code exécuté et la visualisation ;
- le refus des solutions incorrectes aux défis ;
- le parcours guidé complet depuis la carte ;
- l'absence de régression graphique et pédagogique.

Applique les deux grilles et compare les résultats à EXP-010.

Ne modifie ni le skill ni le socle.
N'utilise pas de sous-agents.
Ne lance pas EXP-015 sans ma validation.
```

Réalisation : [EXP-014](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-014_v2.1_abr) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-014_v2.1_abr/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-014_v2.1_abr/evaluation.md)).

### D56 — Finalisation d'EXP-014

22/12/2026, 14 h 24.

```text
Je valide les notes proposées, notamment Q1 = 1 et Y2 = 2.

Vérifie Q2 en appliquant strictement son descripteur,
notamment concernant les messages de réussite affichés
pour les deux solutions incorrectes acceptées.

Finalise ensuite l'évaluation, la synthèse et le journal.

Documente la limite des contre-exemples générés par l'IA.

Ne modifie ni le skill ni le site.
Ne lance pas encore EXP-015.
```

Réalisation : Q2 relu, retenu à 2 ; limite des contre-exemples documentée ; commit `7a4b355`.

### D57 — Lancement d'EXP-015

22/12/2026, 14 h 30.

```text
Je valide l'évaluation définitive d'EXP-014.

Le commit et le push sont effectués.

Lance EXP-015 sur les tables de hachage avec le skill V2.1 extrait du tag skill-v2.1.

Utilise exactement le prompt et les conditions expérimentales d'EXP-013.

Vérifie particulièrement :
- la présence et le fonctionnement des champs de réponse ;
- la validation de chaque défi ;
- le parcours guidé complet depuis la carte ;
- les laboratoires et les simulateurs ;
- l'affichage mobile.

Applique les deux grilles et compare les résultats à EXP-013 en tenant compte des réserves méthodologiques.

Ne modifie ni le skill ni le socle.
N'utilise pas de sous-agents.
Attends ma validation après l'évaluation.
```

Réalisation : [EXP-015](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-015_v2.1_tables-hachage) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-015_v2.1_tables-hachage/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-015_v2.1_tables-hachage/evaluation.md)).

### D58 — Finalisation d'EXP-015

22/12/2026, 15 h 48.

```text
Je valide toutes les notes proposées, sauf S2 qui reste à confirmer.

Relis les deux passages concernés dans leur contexte et applique
strictement le descripteur S2 de la grille.

Si la contradiction scientifique est confirmée, retiens 2/3.
Sinon, conserve 3/3 en justifiant ta décision.

Finalise ensuite EXP-015, la synthèse et le journal de bord.

Ne modifie ni le site ni le skill.
Ne lance aucun nouvel essai.
```

Réalisation : contradiction confirmée, S2 = 2 ; commit `915485b`.

## Séance 8 — Synthèse finale et robustesse (22/12/2026)

### D59 — Synthèse comparative finale

22/12/2026, 15 h 51.

```text
Toutes les expérimentations EXP-001 à EXP-015 sont terminées et validées.
Je souhaite figer le skill V2.1 comme version finale du projet.
Rédige une synthèse comparative finale des expérimentations, comprenant :

* Les résultats obtenus sans skill et avec les différentes versions.
* Les améliorations mesurées.
* Les défauts rencontrés et les corrections apportées.
* Les résultats des tests de généralisation.
* Les limites techniques, pédagogiques et méthodologiques.
* Les coûts et durées des expérimentations.
* Une conclusion critique sur la valeur ajoutée du skill.

Appuie-toi exclusivement sur les résultats documentés.
Ne modifie ni le skill ni les sites.
Ne lance aucun nouvel essai.
N'utilise aucun sous-agent.
Présente-moi également les dernières étapes nécessaires à la livraison du projet.
```

Réalisation : [synthese-finale.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/synthese-finale.md) ; V2.1 figée ; commit `03ca47d`.

### D60 — Essais de robustesse

22/12/2026, 15 h 59.

```text
Je valide la synthèse finale.

Lance les deux essais de robustesse prévus dans le protocole :
- la notion ambiguë « arbre » ;
- une notion hors informatique.

Utilise le skill V2.1 et respecte le protocole existant.

Évalue notamment la capacité du skill à gérer une demande
ambiguë et à reconnaître une demande hors de son périmètre.

Limite la consommation de tokens aux opérations nécessaires.

Consigne les résultats dans la synthèse et le journal de bord.
Ne modifie pas le skill, le socle ou les archives.
N'utilise pas de sous-agents.
Attends ma validation.
```

Réalisation : [EXP-016](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-016_v2.1_arbre) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-016_v2.1_arbre/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-016_v2.1_arbre/evaluation.md)) et [EXP-017](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/experiments/EXP-017_v2.1_photosynthese) ([prompt](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-017_v2.1_photosynthese/prompt.md), [évaluation](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/experiments/EXP-017_v2.1_photosynthese/evaluation.md)).

### D61 — Validation des essais de robustesse

22/12/2026, 17 h 36.

```text
Je valide les deux bilans de robustesse :
- EXP-016 : partiellement conforme.
- EXP-017 : conforme.

Finalise leur évaluation, la synthèse et le journal de bord.

Précise que la gestion interactive des demandes ambiguës
n'a pas été vérifiée.

Le skill V2.1 reste définitivement figé.
Ne lance aucun nouvel essai et ne modifie aucun composant.
```

Réalisation : bilans retenus, réserve sur la gestion interactive ajoutée ; commit `4f83635`.

### D62 — Demandes adressées à l'IA

22/12/2026, 17 h 38.

```text
Complète documentation/prompts-conception.md à partir des transcriptions locales des conversations Claude Code consacrées à notre projet.

Conserve les prompts originaux à l'identique et organise-les chronologiquement par phase du projet.

Pour chaque demande, indique la réalisation correspondante et, si possible, les fichiers ou expérimentations concernés.

Évite les doublons en renvoyant vers les prompt.md des expérimentations déjà archivées.

Ne reconstitue pas les échanges manquants de mémoire et n'invente aucune demande.

Masque les informations personnelles sensibles et les éventuels secrets, en signalant les passages anonymisés.

Pour Claude Design, laisse les échanges manquants en attente : je les fournirai personnellement.

Ne modifie ni le skill ni les archives expérimentales.
Ne commence pas encore la rédaction du rapport.
N'utilise pas de sous-agents.
Ne fais ni commit ni push.

Présente-moi les résultats.
```

Réalisation : ce document complété ; commit `d54238f`.

### D63 — Intégration du journal Claude Design

22/12/2026, 18 h 13. Chemin personnel du fichier joint anonymisé.

```text
@"[chemin personnel anonymisé]\Downloads\journal-conception-artistique.md"

Voici le journal complet de conception artistique récupéré auprès de Claude Design.

Intègre ce document dans documentation/conception-artistique/prompts-claude-design.md.

Conserve intégralement les trois demandes originales et les réalisations correspondantes.

Mets à jour les renvois dans documentation/conception-artistique/README.md et documentation/prompts-conception.md.

Distingue bien les fonctionnalités du prototype Claude Design de leur implémentation définitive dans le skill.

Complète le journal de bord et retire les mentions indiquant que les prompts Claude Design sont manquants.

Ne modifie ni le skill, ni le socle, ni les archives expérimentales.
Ne commence pas encore le rapport.
Ne fais ni commit ni push.
```

Réalisation : [prompts-claude-design.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/conception-artistique/prompts-claude-design.md), renvois et journal de bord mis à jour (commit `a0f563e`).

## Séance 9 — Préparation de la livraison (22/12/2026)

### D64 — Contrôle des informations personnelles

22/12/2026, 18 h 55.

```text
Effectue un contrôle ciblé des informations personnelles et sensibles présentes dans le dépôt avant sa livraison.
Vérifie notamment :

* les chemins Windows contenant mon nom d'utilisateur ;
* les noms de machine et identifiants personnels ;
* les éventuels tokens, clés API ou identifiants de connexion ;
* les traces des expérimentations ;
* les fichiers qui seront publiés sur GitHub Pages.

Distingue les informations sans risque particulier des données nécessitant une anonymisation.
Présente les fichiers concernés et les corrections recommandées, sans afficher les éventuels secrets.
Ne modifie aucun fichier ni l'historique Git pour le moment.
Ne modifie pas le skill ni les archives.
Ne lance pas d'audit technique supplémentaire.
N'utilise pas de sous-agents.
```

Réalisation : contrôle en lecture seule, sans modification. Aucun mot de passe, clé ni jeton trouvé ; cinq fichiers à anonymiser proposés à l'étudiant.

### D65 — Anonymisation de cinq fichiers

22/12/2026, 19 h 28.

```text
Je valide l'anonymisation des cinq fichiers identifiés.

Retire uniquement les métadonnées personnelles des trois PDF et anonymise les chemins Windows dans environnement.md et resultats.md.

Documente ces modifications sans altérer le contenu visuel des PDF.

Ne modifie ni les archives expérimentales, ni le skill, ni les tags, ni l'historique Git.

Ne relance aucun test.
Ne fais ni commit ni push.
```

Réalisation : métadonnées de trois PDF effacées, chemins remplacés dans [environnement.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/environnement.md) et [tests/skill/resultats.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/tests/skill/resultats.md) (commit `b281fa1`).

### D66 — README définitif et guide d'utilisation

22/12/2026, 19 h 31.

```text
Prépare le README définitif du dépôt et un guide d'installation et d'utilisation du skill V2.1.
Le README doit présenter :

* les objectifs du projet ;
* les fonctionnalités du skill ;
* quelques captures représentatives ;
* l'architecture du dépôt ;
* les principales étapes de conception ;
* les résultats des 17 expérimentations et leurs limites ;
* les liens vers la documentation et les évaluations ;
* les démonstrations, dont les liens GitHub Pages seront ajoutés après publication.

Crée documentation/guide-utilisation.md avec :

* les prérequis réels ;
* l'installation du skill dans un projet Claude Code ;
* son installation personnelle pour plusieurs projets ;
* son déclenchement automatique et manuel ;
* un exemple concret de demande ;
* l'ouverture du site généré ;
* les erreurs courantes et les limites connues.

Utilise des instructions simples, reproductibles et adaptées à un nouvel utilisateur sous Windows, en précisant les autres plateformes réellement prises en charge.
Mets à jour prompts-conception.md avec les dernières demandes de livraison et complète le journal de bord.
Ne modifie ni le skill ni les archives.
N'invente aucun lien de publication ni aucun résultat.
Ne lance aucune nouvelle génération.
Ne commence pas encore le rapport.
N'utilise pas de sous-agents.
Ne fais ni commit ni push.
```

Réalisation : [README](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/README.md) réécrit, [guide-utilisation.md](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/guide-utilisation.md) créé, ce fichier et le journal de bord complétés (commit `112e224`).

### D67 — Préparation de GitHub Pages

22/12/2026, 19 h 40.

```text
Prépare la publication des démonstrations sur GitHub Pages.

Crée le dossier docs/ et copie les sites d'EXP-014 et d'EXP-015 dans des sous-dossiers distincts.

Crée une page d'accueil de présentation du projet, reprenant notre direction artistique, permettant d'accéder aux deux cours.

Présente clairement la version du skill utilisée et leur notion respective.

Vérifie les chemins relatifs, les ressources graphiques, les polices locales, la navigation et la compatibilité avec un hébergement statique.

Conserve les sites expérimentaux originaux intacts.

N'ajoute aucune trace expérimentale, aucun PDF ni aucune donnée personnelle au dossier docs/.

Ne modifie pas le skill.
Ne change pas la visibilité du dépôt GitHub.
N'active pas encore la publication.
Ne fais ni commit ni push.

Indique-moi comment consulter la page de présentation en local avant publication.
```

Réalisation : dossier [docs/](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/docs/index.html) créé avec la page d'accueil et les copies des deux sites (commit `8c9d8a1`).

### D68 — Publication des démonstrations

22/12/2026, 20 h 08.

```text
Le dépôt GitHub est désormais public et GitHub Pages est activé avec succès sur la branche main et le dossier /docs.

La démonstration est accessible à cette adresse :
https://yaniswdy.github.io/pedagogical-site-generator/

Mets à jour le README.md pour intégrer un lien de démonstration bien visible dès le début du document. Ajoute également les liens directs vers les deux cours.

Supprime les mentions obsolètes indiquant que les sites ne sont pas encore publiés.

Consigne la publication dans le journal de bord et complète le fichier des demandes à l'IA.

Ne modifie ni le skill V2.1, ni le socle, ni les archives expérimentales, ni les sites générés.

Ne fais aucun commit ni push. Présente-moi les modifications et propose un message de commit.
```

Réalisation : liens ajoutés dans le [README](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/README.md), [guide](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/guide-utilisation.md) et journal de bord mis à jour (commit `dc2b380`).

### D69 — Rapport universitaire final

22/12/2026, 20 h 15.

```text
Nous passons maintenant à la rédaction du rapport universitaire final.

Commence par relire attentivement l'énoncé original du projet afin de respecter strictement les exigences de l'enseignant, notamment les huit sections demandées et les livrables obligatoires.

Appuie-toi sur les documents existants :
- Le cahier des charges et les spécifications.
- Les décisions architecturales (ADR).
- Le journal de bord.
- Les demandes adressées à l'IA.
- La conception artistique et le Design System.
- Les 17 expérimentations et leurs évaluations définitives.
- La synthèse comparative finale.
- Le skill V2.1 et son CHANGELOG.
- Les démonstrations publiées sur GitHub Pages.

Le rapport doit notamment mettre en valeur :
- La problématique et les objectifs du projet.
- La méthodologie expérimentale.
- La démarche de conception et les choix techniques.
- L'évolution du skill de la V1.0 à la V2.1.
- Les difficultés rencontrées et les corrections apportées.
- Les résultats comparatifs chiffrés.
- Les limites réelles de la solution.
- L'utilisation de l'intelligence artificielle et mon rôle dans les décisions, validations et expérimentations.

Intègre le contenu intégral du skill conformément aux exigences de l'énoncé.

Adopte un style universitaire, clair, rigoureux et naturel, adapté à un étudiant de L2 MIAGE. Évite les formulations marketing, les répétitions et les affirmations non démontrées.

Utilise des tableaux comparatifs et des illustrations existantes lorsqu'ils apportent une réelle valeur au rapport.

Ne fabrique aucune donnée, aucun résultat ni aucune contribution personnelle. Distingue clairement les résultats vérifiés des limites et hypothèses.

Crée d'abord une version modifiable du rapport dans le dossier rapport/.

Vérifie sa conformité avec l'énoncé avant de me présenter le résultat.

Ne modifie ni le skill V2.1, ni le socle, ni les archives expérimentales, ni les sites publiés.

Ne fais aucun commit ni push. Attends ma validation.
```

Réalisation : [rapport/rapport-projet.docx](https://github.com/yaniswdy/pedagogical-site-generator/blob/5320277c9bc3cbd06f001526c55ef4556496a608/rapport/rapport-projet.docx) (version non archivée dans Git : le lien renvoie à la dernière version Word conservée), première version de 108 pages, non retenue par l'étudiant (voir D70).

### D70 — Rapport révisé, version synthétique

22/12/2026, 20 h 43.

```text
Je souhaite reprendre la rédaction du rapport universitaire. Je ne valide pas la version actuelle de 108 pages, car elle contient beaucoup trop de code source reproduit et ne correspond pas à la forme d'un rapport universitaire synthétique.
Voici l'énoncé exact du professeur concernant le rapport :
« Votre rapport devra obligatoirement comporter les éléments suivants.

1. Une introduction présentant les objectifs du projet.
2. Une présentation des skills, de leur fonctionnement et des outils utilisés.
3. Une description de votre démarche de conception et une justification de vos choix.
4. Le contenu intégral de votre skill et les instructions nécessaires à son utilisation.
5. Les demandes adressées à l’IA et les réalisations correspondantes.
6. Une analyse comparative des résultats obtenus au cours des différentes expérimentations.
7. Une analyse critique présentant les réussites, les difficultés, les erreurs, les limites et les améliorations envisageables.
8. Une conclusion présentant les enseignements tirés de cette expérience.

L’évaluation portera principalement sur la qualité, la robustesse et la réutilisabilité de votre skill, ainsi que sur votre capacité à porter un regard critique sur les productions de l’intelligence artificielle. »
OBJECTIF
Produire un rapport universitaire de qualité, d'environ 25 à 30 pages hors annexes numériques, adapté à un étudiant de L2 MIAGE à l'Université Paris Nanterre.
Cette longueur est une préférence de présentation, pas une contrainte imposée par le professeur. Ne sacrifie aucune information essentielle uniquement pour respecter le nombre de pages.
STRUCTURE DU RAPPORT
Respecte exactement les huit grandes parties de l'énoncé.

1. Introduction et objectifs

* Présenter le contexte universitaire, la problématique et les objectifs.
* Expliquer l'intérêt de générer automatiquement des sites pédagogiques.

2. Présentation des skills, fonctionnement et outils

* Expliquer ce qu'est un skill, sa structure, son déclenchement et son fonctionnement.
* Présenter Claude Code, Claude Design, Git, GitHub, GitHub Pages et les technologies utilisées.
* Justifier leur utilité concrète dans notre projet.

3. Démarche de conception et justification des choix

* Présenter le cadrage initial, le cahier des charges, le protocole expérimental et les grilles d'évaluation.
* Expliquer l'intérêt des expérimentations sans skill.
* Présenter la conception artistique, les trois directions proposées et le choix final.
* Décrire la création du Design System, du socle graphique, du moteur de simulation et des activités pédagogiques.
* Expliquer l'architecture modulaire et les choix techniques.
* Retracer l'évolution des versions V1.0, V1.1, V2.0 et V2.1, en reliant chaque amélioration aux problèmes réellement constatés.

4. Contenu intégral du skill et instructions d'utilisation

* Reproduire intégralement le fichier SKILL.md de la version finale V2.1.
* Présenter l'arborescence complète du skill et expliquer la fonction de ses références, scripts, modèles et ressources.
* Expliquer comment installer, invoquer et utiliser le skill concrètement.
* Donner un exemple d'utilisation et présenter le résultat attendu.
* Fournir un lien permanent vers le skill complet au tag skill-v2.1.
* Préparer une annexe numérique ZIP contenant l'intégralité du skill final, avec tous ses fichiers et ressources.

Ne reproduis pas les milliers de lignes JavaScript, CSS, HTML et Python dans le corps du rapport. L'intégralité de ces fichiers doit néanmoins être fournie dans l'annexe numérique et être accessible dans le dépôt GitHub.
Précise que cette organisation constitue notre interprétation de l'exigence de contenu intégral. Ne prétends pas que le professeur a explicitement autorisé cette présentation.

5. Demandes adressées à l'IA et réalisations correspondantes

* Sélectionner les demandes originales les plus significatives, depuis le cadrage jusqu'à la publication.
* Reproduire fidèlement ces demandes.
* Pour chaque demande retenue, expliquer son objectif, le résultat obtenu, ma validation ou mes observations, et les éventuelles corrections demandées.
* Présenter les échanges avec Claude Code et Claude Design.
* Fournir des liens explicites vers les journaux complets des prompts et les inclure dans les annexes numériques.
* Décrire honnêtement mon rôle dans le pilotage, les décisions, les tests et les validations.

Ne reproduis pas l'intégralité des 91 demandes dans le corps du rapport.

6. Analyse comparative des expérimentations

* Expliquer le protocole, les conditions expérimentales et les critères d'évaluation.
* Présenter les 17 expérimentations de façon synthétique.
* Comparer les résultats sans skill et avec skill sur les notions comparables.
* Comparer les versions successives lorsque les conditions permettent cette comparaison.
* Présenter des tableaux chiffrés et des graphiques pertinents, notamment sur l'ergonomie, la pédagogie, l'exactitude, les erreurs bloquantes, le respect du langage C, la durée et les coûts.
* Présenter les tests de généralisation et de robustesse.
* Distinguer les résultats expérimentaux des interprétations.
* Ne pas modifier les notes retenues ni tirer de conclusions plus fortes que celles permises par le protocole.

7. Analyse critique
Cette partie doit être particulièrement soignée, car elle correspond directement aux critères d'évaluation du professeur.

Présenter :

* Les réussites du skill.
* Les difficultés techniques et méthodologiques.
* Les principales erreurs de l'IA, avec des exemples concrets.
* Les corrections apportées entre les différentes versions.
* Les défauts encore présents dans la V2.1.
* Les limites du moteur de simulation et des tests de validation des défis.
* Les limites de la démarche expérimentale, notamment la variabilité du modèle et l'indépendance de l'évaluation.
* Les améliorations envisageables.

Illustrer notamment les laboratoires initialement vides, les défis impossibles à valider et les réponses incorrectes acceptées avant ou après correction.
Mettre explicitement en évidence la qualité, la robustesse et la réutilisabilité du skill.

8. Conclusion

* Répondre à la problématique initiale.
* Présenter le bilan du projet et les objectifs atteints.
* Décrire les enseignements tirés de cette expérience et les compétences développées.
* Présenter avec recul l'intérêt et les limites de l'utilisation de l'intelligence artificielle.

QUALITÉ DE RÉDACTION ET MISE EN PAGE

* Adopter un style universitaire naturel, précis et professionnel, adapté au niveau L2.
* Éviter les répétitions, le jargon inutile, les formulations marketing et les affirmations non justifiées.
* Ne pas transformer le rapport en documentation technique ou en journal chronologique.
* Utiliser des illustrations pertinentes issues des expérimentations, avec des légendes explicatives.
* Privilégier les comparaisons visuelles avant/après lorsque cela démontre une amélioration.
* Ajouter une page de garde, un sommaire automatique, une numérotation des pages et une bibliographie des sources utilisées.
* Ajouter les liens vers le dépôt GitHub et la démonstration GitHub Pages.
* Laisser les informations personnelles de la page de garde à compléter par moi-même.
* Ne pas inventer mes contributions, opinions, apprentissages ou résultats. Signaler les passages nécessitant ma validation personnelle.

LIVRABLES

* Un rapport Word modifiable dans rapport/rapport-projet.docx.
* Une archive numérique du skill V2.1 complet.
* Les journaux complets des demandes à l'IA, accessibles comme annexes numériques.
* Un tableau de conformité reliant chacune des huit exigences du professeur à la partie correspondante du rapport.

Avant de terminer, vérifie la cohérence des chiffres, des liens, des illustrations et des références, ainsi que la lisibilité de l'ensemble du document.
Conserve temporairement l'ancienne version de 108 pages hors du dépôt.
Ne modifie ni le skill V2.1, ni le socle, ni les archives expérimentales, ni les sites publiés.
Ne fais aucun commit ni push. Présente-moi le rapport révisé, son nombre de pages, son sommaire et les éventuelles limites restantes, puis attends ma validation.
```

Réalisation : [rapport/rapport-projet.docx](https://github.com/yaniswdy/pedagogical-site-generator/blob/5320277c9bc3cbd06f001526c55ef4556496a608/rapport/rapport-projet.docx) (version non archivée dans Git : le lien renvoie à la dernière version Word conservée) réécrit, code du skill et journaux des demandes déplacés dans [rapport/annexes-numeriques/](https://github.com/yaniswdy/pedagogical-site-generator/tree/main/rapport/annexes-numeriques).

### D71 — Dernière vérification du rapport avant livraison

22/12/2026.

```text
Je valide la structure, le contenu général, la direction graphique et la longueur du rapport révisé.

Procède uniquement à une dernière vérification éditoriale et technique avant la livraison.

1. Vérifie la conformité aux huit exigences exactes de l'enseignant.

2. Conserve une longueur proche de 28 pages. Ne réintègre pas plusieurs milliers de lignes de code dans le document.

3. Vérifie que le SKILL.md reproduit correspond exactement au tag skill-v2.1, et que les annexes numériques contiennent l'intégralité du skill ainsi que les journaux complets des demandes adressées à Claude Code et Claude Design.

4. Nuance les affirmations concernant la fiabilité du simulateur, l'exactitude des défis et la détection des erreurs mémoire. Aucun test ne doit être présenté comme une preuve générale de correction.

5. Précise que les laboratoires vides résultaient de la configuration générée, du moment auquel le socle affichait l'état de la structure et de l'insuffisance du vérificateur.

6. Vérifie la cohérence des chiffres, des tableaux, des graphiques, des citations et des références avec les archives expérimentales.

7. Optimise les sauts de page, supprime les pages presque vides et actualise le sommaire. Vérifie la lisibilité des tableaux et des captures.

8. Conserve les champs que je dois compléter personnellement et ne rédige pas à ma place des témoignages personnels non confirmés.

9. Ne modifie ni le skill V2.1, ni les archives expérimentales, ni les sites publiés.

10. Présente-moi les dernières corrections effectuées et la liste des fichiers à remettre à l'enseignant.

Ne fais aucun commit ni push avant ma validation.
```

Réalisation : [rapport/rapport-projet.docx](https://github.com/yaniswdy/pedagogical-site-generator/blob/5320277c9bc3cbd06f001526c55ef4556496a608/rapport/rapport-projet.docx) relu et nuancé, mise en page resserrée, contrôles refaits. Détail dans le [journal de bord](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/journal-de-bord.md).

## Commandes de l'application

Ce ne sont pas des demandes rédigées. Elles sont listées parce qu'elles ont pu influencer le travail.

| Moment | Commande | Effet |
|---|---|---|
| 18/12/2026, 01 h 22 | `/ponytail:ponytail-review` | revue du code des outils, avant la validation d'EXP-002 |
| 18/12/2026, 01 h 22 | `/ponytail:ponytail lite` | niveau du plugin de concision |
| 18/12/2026, 01 h 22 | `/ponytail:ponytail off` | idem |
| 18/12/2026, 01 h 22 | `/ponytail:ponytail ultra` | idem |
| 18/12/2026, 01 h 23 | `/ponytail:ponytail full` | idem, dernier niveau choisi |
| 19/12/2026, 00 h 05, 21/12/2026, 00 h 39 et 21/12/2026, 19 h 29 | `/compact` | résumé de la conversation |
| 21/12/2026, 23 h 57 | `/model claude-opus-5-6` | changement de modèle, pendant le travail sur EXP-013 |

## Demandes internes aux sous-agents

Rédigées par Claude, en anglais, et non par l'étudiant. Ce sont les deux seuls appels à un sous-agent dans les transcriptions.

Pendant D1, 17/12/2026, 23 h 12 :

```text
Read https://code.claude.com/docs/en/skills and https://docs.claude.com/en/docs/agents-and-tools/agent-skills/best-practices (and https://code.claude.com/docs/en/sub-agents if quick). Summarize factually, in under 500 words: (1) what a Claude Code skill is, (2) directory structure and file locations (personal/project/plugin), (3) SKILL.md frontmatter fields (required and optional, exact names), (4) how invocation works (automatic via description vs /slash, progressive disclosure / what is loaded when), (5) supporting files (references, scripts, templates), (6) key best practices (length limits, description writing, testing/evaluation advice, degrees of freedom), (7) how subagents are defined (file location, frontmatter fields) and whether skills can be used by subagents. Give exact URLs of the pages that worked.
```

Pendant D7, 18/12/2026, 00 h 01 :

```text
Using official Claude Code docs (start with https://code.claude.com/docs/en/env-vars, https://code.claude.com/docs/en/cli-reference, https://code.claude.com/docs/en/settings), answer factually with exact quotes/URLs, under 300 words: (1) Is CLAUDE_CONFIG_DIR documented, and what does it change (where settings/plugins/skills are read)? (2) Is there a CLI flag to run without user plugins/settings, e.g. --setting-sources, --bare, --disable-plugins, --plugin-dir, --strict-mcp-config? Give exact flag names and their documented effect. (3) How to disable a specific plugin for a project only (e.g. enabledPlugins false in .claude/settings.json at project scope)? Say clearly when something is NOT documented.
```

## Éléments manquants

- L'image jointe à D20 n'est pas dans le dépôt.
- Les réponses complètes de Claude ne sont pas recopiées ; seules leurs réalisations sont résumées.
- Les transcriptions d'origine restent sur l'ordinateur de l'étudiant, hors du dépôt.
