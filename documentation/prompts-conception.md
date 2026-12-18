# Demandes adressées à l'IA pendant la conception

Sert à la section 5 du rapport (« demandes adressées à l'IA et réalisations correspondantes »).
Les prompts des **expérimentations** sont conservés séparément, dans `experiments/EXP-*/prompt.md`.

Règles :
- les demandes de l'étudiant sont recopiées **à l'identique**, fautes comprises ;
- les réalisations sont résumées ; le détail se trouve dans les fichiers produits et le journal de bord ;
- aucun échange n'est reconstitué : ce qui n'a pas été conservé est signalé comme manquant.

Outil : Claude Code dans l'application Claude Desktop, modèle Claude Opus 5.5 (`claude-opus-5-5`). Une seule session de travail (17–18/12/2026) pour les phases 0 et 1.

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
- Claude a délégué à un sous-agent la lecture de la documentation officielle (pages *skills*, *best practices*, *sub-agents*). Le texte exact de cette demande interne n'a pas été conservé dans le dépôt.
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

```text
merab@DESKTOP-2511LKF:/mnt/c/WINDOWS/system32$ gcc --version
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

Réalisation : environnement vérifié et limites relevées ([environnement.md](environnement.md)) ; inventaire des extensions ; création du README, du `.gitignore`, du cahier des charges, du protocole, de la grille, du journal, des ADR 001 à 005 et de la structure `experiments/`. Un sous-agent a consulté la documentation officielle sur `CLAUDE_CONFIG_DIR` et les options de la CLI ; le texte exact de cette demande interne n'a pas été conservé dans le dépôt.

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

Réalisation : voir [ADR-006](decisions/ADR-006-corrections-audit-phase1.md) — protocole et grille en v1.1 ; mises à jour de `environnement.md`, de l'ADR-005, du modèle d'évaluation et du journal ; création de ce document.

## Séance 2 — Phase 3 (18–19/12/2026)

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

Réalisation : [specifications-v1.md](specifications-v1.md) et [ADR-010](decisions/ADR-010-carte-interactivite-claude-design.md) ; aucun code, aucune expérimentation.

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

### D13 — Plan d'intégration du design system

```text
@"zip\Pedagogical Site Generator — Design System.zip"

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

Réalisation : analyse de l'export et plan en sept étapes, présenté dans la conversation ; aucun fichier modifié. Le chemin personnel de l'archive a été raccourci dans la demande ci-dessus.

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

Réalisation : étape 1 seulement : [conception-artistique/](conception-artistique/README.md). Plan retenu et révision du simulateur consignés dans le [journal de bord](journal-de-bord.md).

## Éléments manquants

- Les demandes adressées à Claude Design sont à copier dans [conception-artistique/README.md](conception-artistique/README.md), depuis la conversation d'origine.
- Les demandes de la phase 2 (lancement et validation des essais v0, correction « C exclusif », synthèse) ne sont pas encore recopiées ici. **À compléter pour le rapport**, à partir des échanges conservés et non de mémoire.
- Le texte exact des deux demandes adressées par Claude à des sous-agents de lecture de documentation (D1, D7) n'a pas été recopié dans le dépôt.
- Les réponses complètes de Claude ne sont pas recopiées ; seules leurs réalisations sont résumées.
