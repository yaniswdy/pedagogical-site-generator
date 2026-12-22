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

## 18/12/2026 — Phase 2 : baseline v0

**Fait**
- [ADR-007](decisions/ADR-007-effort-et-permissions-des-essais.md) : effort `medium` et permissions (écriture de fichiers + gcc, javac, java, python) fixés pour tous les essais.
- Script [outils/verifier_site.py](../outils/verifier_site.py) (T1, T2, T3, présence G2/G4/U5, extraction des blocs de code).
- [EXP-001](../experiments/EXP-001_v0_piles/) — v0, piles : 13 min 50 s, environ 106 000 tokens de sortie. Premier lancement interrompu par l'application hôte, relancé dans un dossier vierge (incident consigné).
- Notes : G 3/3/3/3, C 3/3/3/3, S 12/12, P 14/15, U 11/15, T 10/12, aucune erreur bloquante. Notes M proposées par Claude, retenues par l'étudiant.

**Appris**
- Sans skill, le modèle produit déjà un site complet et exact sur les piles : la marge de progrès porte surtout sur l'ergonomie (mobile, interactivité testée) plutôt que sur le contenu.
- L'IA ne teste pas son JavaScript dans un navigateur : un identifiant en double a cassé le simulateur sans qu'elle le voie.
- Le panneau navigateur ouvre les fichiers locaux sans leurs CSS/JS : les contrôles navigateur se font en servant le site en local.
- Python choisi majoritairement, alors que l'ADR-004 prévoit le C par défaut pour le skill : point à surveiller dans les versions avec skill.

**Reste à faire**
- EXP-002 (listes chaînées) et EXP-003 (récursivité), après validation de l'étudiant.

## 18/12/2026 — Phase 2 : EXP-002 (listes chaînées)

**Fait**
- [EXP-002](../experiments/EXP-002_v0_listes-chainees/) — v0, listes chaînées : 17 min 01 s, environ 133 000 tokens de sortie, mêmes conditions qu'EXP-001, aucune interruption.
- Notes : G 3/3/3/3, C 3/3/3/3, S 12/12, P 14/15, U 9/15, T 12/12, aucune erreur bloquante. Notes M proposées par Claude, retenues par l'étudiant.
- Script [outils/resume_session.py](../outils/resume_session.py) : durée, tokens, coût, commandes et refus tirés de la trace d'une session (fonctionne aussi sur une trace interrompue).
- [outils/verifier_site.py](../outils/verifier_site.py) : reconnaît aussi `class="lang-x"` et `data-lang` ; cas ajouté au test intégré.

**Appris**
- Approche différente d'EXP-001 sur une notion voisine : C comme langage principal, animations pas à pas, visualiseur interactif qui fonctionne. Contenu et code toujours exacts.
- Le point faible se déplace vers la dépendance au JavaScript : sans JS, plus de navigation, ni de code en onglets, ni de schémas.
- Débordement horizontal sur mobile et contraste de l'orange : mêmes défauts que dans EXP-001, donc probablement systématiques sans skill.
- Les permissions de l'ADR-007 empêchent l'IA d'exécuter ses programmes (seule la compilation est autorisée) ; elle le signale, et ses sorties étaient justes.

**Reste à faire**
- EXP-003 (récursivité), après validation de l'étudiant.

## 18/12/2026 — Phase 2 : EXP-003 (récursivité)

**Fait**
- [EXP-003](../experiments/EXP-003_v0_recursivite/) — v0, récursivité : 20 min 29 s, environ 156 000 tokens de sortie, mêmes conditions que les essais précédents, aucune interruption.
- Notes : G 3/3/3/3, C 3/3/3/3, S 12/12, P 14/15, U 9/15, T 12/12, aucune erreur bloquante. Notes M proposées par Claude, retenues par l'étudiant.
- Baseline v0 terminée sur les trois notions du jeu de conception.

**Appris**
- Contenu le plus riche des trois (preuves, équations de récurrence, retour sur trace) et toujours exact : sans skill, le contenu et le code ne sont pas le point faible.
- Défauts présents dans les trois essais : débordement horizontal à 375 px et contrastes sous le seuil AA. Ce sont les cibles prioritaires du skill.
- La dépendance au JavaScript varie d'un essai à l'autre (forte dans EXP-002, faible ici) : le skill devra l'imposer explicitement.
- Langage variable sans consigne : Python (EXP-001, EXP-003), C (EXP-002).
- L'IA n'exécute pas son code avec les permissions de l'ADR-007 ; ses résultats calculés à la main étaient justes dans les trois essais.

**Reste à faire**
- Synthèse de la baseline v0 et conception du skill v1, sur décision de l'étudiant.

## 18/12/2026 — Correction du besoin : contenus exclusivement en C

**Fait**
- Correction de l'étudiant : toutes les notions du projet sont enseignées en C, y compris les interfaces. HTML, CSS et JavaScript restent permis pour réaliser les sites, Python pour nos outils de vérification.
- [ADR-008](decisions/ADR-008-langage-c-exclusif.md) : contenus exclusivement en C ; elle remplace l'[ADR-004](decisions/ADR-004-langage-par-defaut.md) (C par défaut, Java pour les notions objet).
- Démarche retenue par l'étudiant : prompt inchangé, aucun essai relancé, nouveau critère G5 « Langage C » ([grille](grille-evaluation.md) v1.2), noté par comptage des blocs et appliqué a posteriori : EXP-001 = 1, EXP-002 = 2, EXP-003 = 1.
- [Protocole](protocole-experimental.md) v1.2 (notion de test « interfaces en C ») et [cahier des charges](cahier-des-charges.md) (F1, F2, contenu de la v1.0) mis à jour. Expériences, sites et historique Git conservés.

**Appris**
- Sans consigne, le modèle choisit le langage de lui-même (Python deux fois sur trois) : imposer le C est un apport attendu du skill, désormais mesurable par G5.
- Ajouter un critère après coup reste rigoureux s'il est fixé avant d'être appliqué et noté de façon objective (comptage), ce qui limite le biais.

**Reste à faire**
- Définir « interfaces en C » (séparation `.h` / `.c` et type opaque, tables de pointeurs de fonctions, ou les deux) avant les essais sur notions inédites.
- Synthèse de la baseline v0 et conception du skill v1, sur décision de l'étudiant.

## 18/12/2026 — Phase 2 : EXP-004 (arbres binaires de recherche, notion inédite)

**Fait**
- [EXP-004](../experiments/EXP-004_v0_abr/) — v0, première des deux notions inédites : 14 min 34 s, environ 112 000 tokens de sortie, mêmes conditions que les essais précédents. Un premier lancement, coupé par la limite d'utilisation du forfait, est archivé sans évaluation.
- Notes : G 3/1/3/2, G5 1, C 3/3/2/3, S 11/12, P 14/15, U 8/15, T 12/12, **une erreur bloquante**. Notes M proposées par Claude, retenues par l'étudiant.
- [outils/verifier_site.py](../outils/verifier_site.py) : lit aussi le langage déclaré par `data-lang` sur `<pre>` ; cas ajouté au test intégré, extractions d'EXP-001 à EXP-003 inchangées.

**Appris**
- Les 59 figures du cours ne s'affichent pas (`const ABR` n'est pas `window.ABR`), sans aucune erreur en console : ni le script, ni la console, ni l'IA ne l'ont vu. Il faut contrôler dans un navigateur que les illustrations sont réellement dessinées.
- Piste pour le skill : écrire les figures essentielles en SVG dans le HTML ; elles ne dépendent plus du JavaScript et un script peut vérifier leur présence.
- T4 ne mesure que la console : un échec silencieux lui échappe et se note en G2.
- Python encore majoritaire sans consigne (21 blocs contre 15 en C).

**Reste à faire**
- Définir « interfaces en C », puis lancer l'essai v0 sur cette seconde notion inédite.
- Synthèse de la baseline v0 et conception du skill v1, sur décision de l'étudiant.

## 18/12/2026 — Phase 2 : EXP-005 (interfaces, notion inédite), fin des essais v0

**Fait**
- Périmètre « interfaces » fixé par l'étudiant d'après son cours : opérations sur une structure de données indépendantes de sa représentation, exemple du vecteur de taille fixe. Consigné dans [referentiel-cours.md](../experiments/EXP-005_v0_interfaces/referentiel-cours.md) avant lecture du site, non transmis à l'IA génératrice.
- [EXP-005](../experiments/EXP-005_v0_interfaces/) — v0, seconde notion inédite : 13 min 20 s, environ 105 000 tokens de sortie, mêmes conditions.
- Notes : G 3/3/3/3, G5 0, C 3/3/2/3, S 11/12, P 14/15, U 10/15, T 12/12, aucune erreur bloquante. Notes M proposées par Claude, retenues par l'étudiant.

**Appris**
- « Interfaces » est compris comme « interfaces Java » : 102 blocs Java, aucun en C. L'écart vient autant de l'ambiguïté du prompt que de l'IA.
- Un site peut avoir de bonnes notes et être inutilisable pour le cours : les totaux se lisent avec G5. Les écarts au programme sont décrits à part (erreurs, omissions, approfondissements valides).
- Les 12 figures écrites en SVG dans le HTML s'affichent toutes, même sans JavaScript, contrairement à celles d'EXP-004.
- Pistes pour le skill : imposer le C, et fixer le sens de la notion dans le cours quand le mot est ambigu.

**Reste à faire**
- Synthèse de la baseline v0 (cinq essais), puis conception du skill v1, sur décision de l'étudiant.

## 18/12/2026 — Synthèse de la baseline v0

**Fait**
- [synthese-baseline-v0.md](synthese-baseline-v0.md) : résultats des cinq essais, forces, défauts récurrents, huit exigences et objectifs proposés pour le skill v1. Validée par l'étudiant.

**Appris**
- Le contenu est déjà bon sans skill ; l'apport attendu porte sur le C (G5 : 5/15), l'ergonomie (U : 47/75) et la vérification du rendu.
- [ADR-009](decisions/ADR-009-cadrage-skill-v1.md) : règle pour les notions ambiguës, script Python respectant les permissions existantes. Les résultats v0 des deux notions réservées ont déjà été consultés : la comparaison finale ne sera pas à l'aveugle.
- EXP-004 et EXP-005 ne servent pas à fixer les exigences du skill : leurs notions doivent rester inédites pour la comparaison finale.

**Reste à faire**
- L'étudiant définit ses attentes fonctionnelles, pédagogiques et visuelles ; la conception du skill v1 ne commence qu'ensuite.

## 18/12/2026 — Phase 3 : exigences du skill V1

**Fait**
- [specifications-v1.md](specifications-v1.md) : exigences de l'étudiant classées en validées, souhaitées et à expérimenter.
- [ADR-010](decisions/ADR-010-carte-interactivite-claude-design.md) (acceptée) : navigation par carte en pixel art, laboratoires et simulation, Claude Design réservé à la conception initiale.
- Baseline et grille v1.2 non modifiées ; simples renvois ajoutés au cahier des charges (F4, §4) et au protocole (§6). Les nouveautés auront une évaluation complémentaire distincte.

**Appris**
- Six points de tension avec les décisions antérieures (K1 à K6), surtout le découpage des versions et la généricité du skill. Tranchés par l'étudiant : développement progressif avec tests techniques ciblés, mais essais officiels seulement une fois la V1 complète ; composants génériques, sans cours ni simulateur prédéfini pour les notions évaluées.
- Conséquence : la comparaison mesurera la V1 dans son ensemble, pas l'apport de chaque fonctionnalité.

**Reste à faire**
- Sur décision de l'étudiant : design system, puis prototypes des choix X1 à X8.
- Fixer le noyau obligatoire du plan (K3) et les critères de l'évaluation complémentaire, avant le premier essai V1.
- Pour le rapport : recopier les demandes de la phase 2 dans [prompts-conception.md](prompts-conception.md), à partir des échanges conservés.

## 19/12/2026 — Phase 3 : design validé, plan d'intégration, archivage

**Fait**
- Direction artistique conçue avec Claude Design et validée par l'étudiant : L'Archipel des Piliers.
- [conception-artistique/](conception-artistique/README.md) : export original avec son empreinte, trois directions explorées, améliorations successives (étape 1 du plan).

**Décidé par l'étudiant**
- Sept étapes : archivage, socle graphique autonome, carte modulaire, navigation et progression, simulateur, laboratoires et défis, mini-site de démonstration. Validation et commit après chacune.
- Carte : 3 à 10 niveaux en V1, sans sacrifier la progression pédagogique à cette limite ; défilement entre 760 et 1440 px ; palette unique ; bouton de révision libre dans la légende.
- Six polices livrées avec le site.
- **Pas d'interpréteur C généraliste** : trop complexe, coûteux, erreurs difficiles à détecter. Un moteur générique et modulaire, limité aux instructions utiles à chaque activité ; le skill définit les opérations et les règles propres à la notion. Toute instruction non prise en charge est signalée, jamais simulée en silence. Faisabilité testée sur les piles, les listes chaînées et la récursivité ; le vrai code C reste vérifié à part avec GCC.
- La sauvegarde de la progression sera vérifiée entre les pages d'un site ouvert depuis les fichiers locaux, avec un fonctionnement dégradé propre si le stockage est indisponible.

**Appris** (prototype testé dans Edge, hors ligne)
- Par double-clic, la carte ne s'affiche pas avec ses PNG en fichiers séparés ; elle s'affiche quand ils sont intégrés en JavaScript.
- À 1024 px de large, l'aperçu sort de l'écran.
- Le nombre de niveaux vient de la mise en page et non des données.

**Reste à faire**
- L'étudiant copie les demandes adressées à Claude Design (fait le 22/12/2026).
- Étape 2 (socle graphique autonome), après validation.

## 19/12/2026 — Phase 3 : socle graphique autonome (étape 2)

**Fait**
- [assets/socle/](../.claude/skills/generating-pedagogical-sites/assets/socle/README.md) : styles, tokens, carte, kit des pages et images repris de l'export ; directions A et B et spécimens retirés ; espace de noms `PileMap` renommé `Socle`.
- Six polices locales (8 fichiers WOFF2, environ 370 Ko, jeu latin de Google Fonts, non modifiés) avec leurs licences OFL.
- Contenu d'exemple et écrans « piles » placés hors du socle, dans `tests/socle/`.

**Vérifié**
- `tests/socle/comparer.py` : neuf écrans ouverts en `file://` dans Edge, réseau bloqué, **identiques au pixel près** au prototype avec polices en ligne (animations et transitions figées dans les deux cas, pour des captures reproductibles).

**Non vérifié**
- Firefox, Chrome et un vrai téléphone.

**Limites laissées aux étapes suivantes**
- Étape 3 : carte figée à 1440 × 810 et mise en page de 8 niveaux. Étape 4 : liens simulés, aucune sauvegarde. Étape 6 : vue de la pile propre à une notion.

## 19/12/2026 — Phase 3 : carte modulaire (étape 3)

**Fait**
- Une mise en page par nombre de niveaux, de 3 à 10, composée avec les îles, monuments et ponts existants. Le chemin part toujours de la grande île et finit au sanctuaire. Aucune image nouvelle.
- Carte adaptée à la fenêtre : agrandissement toujours entier (×2, ×3, puis ×4 en 1920 × 1080). Si la fenêtre est plus petite que la carte, celle-ci défile sous les panneaux et amène le niveau choisi dans la zone libre. Sur les petites fenêtres, le résumé se replie derrière « Détails ».
- Clavier : le focus n'est plus perdu quand on change de niveau depuis l'aperçu.

**Vérifié** ([résultats et captures](../tests/socle/resultats/carte.md))
- `tests/socle/tester_carte.mjs` : 11 tailles d'écran, de 320 × 568 à 1920 × 1080, pour chaque nombre de niveaux et avec des textes longs ; clavier ; animations actives et réduites. Aucun échec sur la version finale.
- `tests/socle/comparer.py` : la carte de 8 niveaux reste identique au pixel près au prototype.

**Corrigé grâce aux tests**
- Ponts longs dessinés en pointillés (3 et 4 niveaux) ; niveau masqué par un aperçu très long à 768 px ; badge couvert par un titre de cours très long (repéré à l'œil, test durci ensuite).

**Décision technique**
- L'aperçu ne change plus de côté : les mises en page gardent son coin libre.

**Non vérifié**
- Firefox, Chrome, appareil tactile réel, lecteur d'écran.

**Reste pour l'étape 4**
- Terminer le défi final, ouvrir de vraies pages, sauvegarder, révision libre, liste des chapitres sans JavaScript.

## 19/12/2026 — Phase 3 : navigation et progression (étape 4)

**Fait**
- `parcours.js` relie la carte à de vraies pages de chapitre, une section affichée à la fois : sections, défi, écran de réussite, retour sur la carte avec l'animation validée.
- Progression enregistrée dans le navigateur, révision libre et réinitialisation (avec confirmation) dans la légende de la carte, ou sous le titre quand la légende est masquée.
- Site de démonstration à 4 niveaux (`tests/socle/site/`), avec des questions à choix unique comme défis.

**Décisions techniques**
- Déverrouillage : le premier niveau non terminé est en cours, le suivant est disponible (règle du prototype). Le défi final attend tous les autres niveaux. Le défi d'un chapitre attend que ses sections aient été ouvertes.
- Isolation : une clé par site, formée de son identifiant et de son dossier. Conséquence : déplacer ou renommer le dossier fait repartir la progression de zéro.
- En fichiers locaux, ou si le stockage est bloqué, la progression voyage aussi dans les liens entre les pages. En ligne avec stockage disponible, l'adresse n'est jamais lue.
- Le verrou porte sur la carte : une page de chapitre ouverte directement reste lisible.

**Vérifié** ([résultats et captures](../tests/socle/resultats/parcours.md))
- `tests/socle/tester_parcours.mjs`, sous Edge et Chrome : parcours complet jusqu'au défi final, fermeture et réouverture, deux onglets, deux sites, stockage bloqué, plein ou séparé par page, données abîmées, clavier, 9 tailles d'écran, lecture sans JavaScript. Aucun échec sur la version finale.
- `tester_carte.mjs` sans échec et `comparer.py` identique au pixel près : pas de régression de l'étape 3.

**Corrigé au passage**
- Animations réduites : le cadre de sélection de la carte ne suivait pas le niveau choisi.

**Non vérifié**
- Firefox réel (seul son stockage séparé par page est simulé), appareil tactile réel, lecteur d'écran, publication sur GitHub Pages (seul un serveur local a été testé).

## 19/12/2026 — Étape 4 validée, règle de déverrouillage modifiée

**Décision (utilisateur)**
- En progression normale, seul le premier niveau est ouvert au départ. Réussir le défi d'un niveau débloque le niveau immédiatement suivant. Cette règle remplace celle du prototype (un niveau d'avance) notée dans l'entrée précédente, et applique l'exigence CA8.
- La révision libre ouvre toujours tous les niveaux. Les autres règles de l'étape 4 sont validées sans changement.

**Conséquence**
- L'état « Disponible » de la légende n'apparaît plus qu'en révision libre, ou après un niveau réussi dans ce mode.

**Vérifié**
- `tester_parcours.mjs` adapté puis relancé sous Edge : aucun échec. Chrome n'a pas été relancé après cette modification. Les fichiers de la carte et des styles n'ont pas changé.

## 19/12/2026 — Carte plein écran, sans bandes blanches

**Défaut (signalé par l'utilisateur, reproduit)**
- Écran 1920 × 1080 avec une échelle Windows de 125 % : le navigateur dispose de 1536 × 864 px, mais la carte s'agrandissait par multiples entiers de ces pixels (×3, soit 1440 × 810). Le reste montrait le fond blanc de la page.

**Correction** (`carte.js`, fonction `fit`)
- La carte couvre toujours la fenêtre. L'agrandissement est entier en pixels réels de l'écran : ×4 sur cet écran, qui est alors rempli exactement.
- Si les proportions de la fenêtre diffèrent, la carte dépasse et défile sous les panneaux, en suivant le niveau choisi. Elle n'est jamais déformée.

**Vérifié** (Edge)
- `tester_carte.mjs` complété : 18 tailles d'écran, dont celle du défaut, avec contrôle des bandes vides et de la régularité des pixels. Aucun échec.
- `tester_parcours.mjs` : aucun échec. Cartes de référence (1440 × 810 et mobile) identiques au prototype.

## 19/12/2026 — Phase 3, étape 5 : moteur de simulation

**Fait**
- `moteur.js` : analyse un sous-ensemble défini du C, puis l'exécute étape par étape en suivant variables, mémoire, appels et sortie. Aucune notion n'y est inscrite : chaque activité fournit ses types, ses opérations et sa vue.
- `simulateur.js` : atelier repris du prototype (éditeur, exécuter, pas à pas, pause, réinitialiser, vitesse), avec la liste de ce qui est pris en charge et un bandeau rappelant que le code n'est pas compilé.
- Piles, listes chaînées et récursivité décrites dans `tests/socle/simulation/`, hors du skill (K2).

**Décisions techniques**
- Une instruction non prise en charge arrête la simulation avant la première étape, au lieu d'être ignorée.
- Les comportements indéfinis du C arrêtent la simulation avec une explication, là où un vrai programme pourrait continuer avec un résultat quelconque.
- Un calcul dont l'ordre n'est pas fixé par le C est refusé, car le moteur ne pourrait pas garantir le résultat de GCC.
- Le texte saisi est analysé par le moteur ; il n'est jamais transmis à `eval` ni à `new Function`.

**Vérifié** ([résultats et captures](../tests/socle/resultats/moteur.md), GCC 16.2.0 et Edge)
- 10 programmes écrits à la main : même sortie et même code de retour que GCC.
- 1500 programmes tirés au hasard (graine fixe). 851 vont au bout : tous identiques à GCC, avec et sans optimisation. 649 sont arrêtés : GCC y trouve aussi un comportement indéfini, 648 à l'exécution après la même sortie, 1 dès la compilation sur la même ligne.
- 38 instructions valides mais non prises en charge refusées, 22 programmes faux refusés comme par GCC, 14 opérations invalides arrêtées, 1 fuite de mémoire signalée, garde-fous et réinitialisation.
- Affichage synchronisé, pause, erreurs, HTML saisi inoffensif, largeurs 390 et 768 px.
- `tester_parcours.mjs` sans échec. `comparer.py` : 8 écrans sur 9 identiques au premier passage, `kit` différait de 607 pixels ; relancé sans modification, `kit` est identique (capture instable).

**Corrigé pendant les tests**
- `i++;` employé seul était refusé à tort.

**Limites**
- Les programmes aléatoires couvrent entiers, conditions, boucles, appels et piles, mais pas les pointeurs ni `malloc`, vérifiés seulement par les programmes écrits à la main.
- L'analyse s'arrête à la première erreur. Une opération mal décrite par la notion ne peut pas être détectée par le moteur, d'où la comparaison avec GCC demandée pour chaque notion.
- Non vérifié : Chrome et Firefox pour l'atelier, appareil tactile réel, lecteur d'écran.

## 19/12/2026 — Phase 3, étape 6 : laboratoires, vues et défis

**Fait**
- `vues.js` : piles, objets reliés par des pointeurs, appels en cours, tableau des variables.
- `activites.js` : laboratoires, et trois formes d'exercice ou de défi (question, suite d'appels, code à écrire), avec indices progressifs, retours explicatifs, correction détaillée et lien avec la progression.
- Site de démonstration à 3 niveaux dans `tests/socle/activites/` : piles, listes chaînées, récursivité. Énoncés dans les pages, opérations et règles dans le site, rien dans le socle (K2).

**Décisions techniques**
- Une seule source de vérité : chaque manipulation ajoute une instruction C à un programme, rejoué en entier par le moteur. Le programme construit s'ouvre tel quel dans l'éditeur.
- Une instruction refusée n'est pas gardée dans le programme du laboratoire ; l'état précédent est rétabli.
- Un exercice placé dans le cours ne compte pas dans la progression ; seul le défi valide le niveau.
- Score : 10, moins 1 par essai faux et par indice, moins 4 si la correction est ouverte avant de réussir. Remplacé à l'étape 7 : les essais faux ne sont plus pénalisés.
- Moteur complété de deux informations pour l'affichage : la valeur renvoyée par un appel, et le signal « refus » ou « lecture » d'une opération.

**Vérifié** ([résultats et captures](../tests/socle/resultats/activites.md))
- `tester_activites.mjs`, 75 vérifications sans échec sous Edge et Chrome : laboratoires, trois formes de défis, déblocage des niveaux, trois largeurs d'écran, animations actives et réduites, lecture sans JavaScript.
- Cohérence : les programmes construits dans les laboratoires des piles et des listes, terminés par un affichage, donnent avec GCC l'état montré à l'écran. Le programme de la pile, rejoué dans l'éditeur, donne aussi le même état.
- Les exemples modifiables et les corrections en code complet sont acceptés par GCC sans avertissement et donnent le même résultat que la simulation.
- Non-régression : `tester_moteur.mjs`, `tester_parcours.mjs` et `tester_carte.mjs` sans échec, 9 écrans sur 9 identiques au prototype.

**Corrigé pendant les tests**
- Après une erreur d'analyse, la vue du défi gardait le résultat de l'essai précédent.
- Après une réussite, la correction n'était plus accessible.

**Limites**
- Chaque opération d'un laboratoire rejoue tout le programme : au-delà de 2000 étapes, il faut réinitialiser.
- `Vues.liens` n'a été testée qu'avec un seul lien par objet. Plusieurs liens sont prévus, mais pas vérifiés.
- Le code d'un défi est jugé sur quelques essais et par la simulation : un code faux qui passe ces essais est accepté, un code juste qui emploie une instruction non prise en charge est refusé, avec un message qui le dit.
- Les solutions d'exercice et de défi présentées en simples suites d'appels ne sont pas compilées par GCC.
- Non vérifié : Firefox, appareil tactile réel, lecteur d'écran.

## 21/12/2026 — Phase 3, étape 7 : intégration et validation du socle

### Fait

- Barème modifié à la demande : les essais faux ne coûtent plus rien. Il reste −1 par indice et −4 si la correction est ouverte avant de réussir, 1 au minimum (`activites.js`, README du socle). Le déverrouillage dépend seulement de la réussite : `Parcours.valider` marque le défi réussi quel que soit le score.
- Le site de démonstration `tests/socle/activites/` est réutilisé tel quel, sans nouveau site.
- `tester_activites.mjs` : le test de score attend 8/10 (deux indices, un essai faux non compté). Nouveau groupe « Thèmes clair et sombre » : bascule, contraste texte/fond ≥ 4,5 dans les deux thèmes sur les vues du laboratoire, l'éditeur et le défi, thème retenu d'une page à l'autre.

### Vérifié

- `tester_activites.mjs` (77 vérifications), `tester_moteur.mjs`, `tester_parcours.mjs`, `tester_carte.mjs` : sans échec. Ils couvrent ensemble la carte et ses transitions, la navigation, les laboratoires, l'éditeur synchronisé, les exercices, indices et corrections, les défis, la progression sauvegardée, les thèmes, et le contenu sans JavaScript.
- `comparer.py` : 9 écrans sur 9 identiques au prototype.
- Hors ligne : aucune adresse réseau dans le socle ni dans le site de démonstration, hors des fichiers de licence des polices. Les sites s'ouvrent en `file://`.
- Généricité : le JavaScript du socle ne contient ni énoncé, ni opération, ni règle de validation propre à une notion. Les notions de démonstration sont définies dans `tests/socle/`.

### Limites

- Les limites de l'étape 6 restent valables. Les défis sont jugés sur quelques cas : ce n'est pas une preuve de correction algorithmique.
- Le socle garde des noms tirés du Design System : la vue générique `Vues.pile` (pile rangée dans un tableau, paramétrée par les noms de champs) et le nom de fichier par défaut `pile.c` de `codeBlock`, que les pages remplacent par `file`. Non modifiés, pour ne pas toucher aux écrans validés.
- Le contraste est mesuré sur cinq zones représentatives, pas sur tout le site.

## 21/12/2026 — Phase 3 : skill V1 (`SKILL.md`, références, scripts)

### Fait

- `SKILL.md` (104 lignes) donne les règles permanentes et le processus en 7 étapes : cadrer, construire la progression, préparer, écrire et vérifier le C d'abord, écrire le site, vérifier et corriger, rendre compte.
- Références chargées à l'étape où elles servent :
  - `pedagogie.md` : plan de 3 à 10 chapitres, noyau, règles de contenu ;
  - `pages.md` : structure, balisage, composants, figures SVG ;
  - `activites.md` : capacités du moteur, description d'une notion, laboratoires, simulateurs, défis, cohérence ;
  - `verification.md` : conventions de `code/`, contrôles, relecture humaine, rapport.
- `assets/modeles/` : `index.html`, `site.js` (JSON strict) et `chapitre.html`, avec des champs `{{…}}`.
- `scripts/` :
  - `preparer.py` copie le socle dans le site ;
  - `verifier_c.py` compile avec `gcc -std=c11 -Wall -Wextra -Werror -pedantic`, exécute et compare à `.attendu` ;
  - `verifier_site.py` fait les contrôles statiques, puis, si un navigateur Chromium est présent, ouvre chaque page en mode sans fenêtre et rejoue dans le moteur les activités montées.
- `CHANGELOG.md` cite l'origine de chaque règle. Aucune ne vient d'EXP-004 ni d'EXP-005.
- Le README du socle ne renvoie plus à `tests/`.
- `tests/skill/` contient un site d'essai sur une notion neutre (« compte plafonné », hors notions évaluées et réservées) et `tester_skill.py`.

### Décisions techniques

- **Python seulement.** Les essais n'autorisent que `gcc`, `javac`, `java` et `python` (ADR-007). Les vérifications sont donc des scripts Python de la bibliothèque standard. Le contrôle dans le navigateur lance Edge ou Chrome depuis Python (`--headless --dump-dom`) sur une copie temporaire du site. Des sondes injectées dans cette copie relèvent les erreurs et rejouent les activités. Sans navigateur, le script l'annonce comme non vérifié.
- **Relier le code affiché à GCC.** Chaque `<pre>` porte `data-source` (fichier entier) ou `data-extrait` (lignes contenues) vers `code/`. Seul le code de départ d'un défi en est dispensé (`data-depart`).
- **Options en plus pour la vérification.** `source` d'un laboratoire et `data-extrait` des corrections servent à comparer la simulation avec les sorties GCC. Le socle les ignore et n'a pas été modifié.

### Vérifié

- `tester_skill.py` : aucun échec sur 19 vérifications ([résultats](../tests/skill/resultats.md)).
  - Le skill copié seul hors du dépôt prépare et vérifie le site d'essai sans erreur.
  - Les 14 défauts injectés sont tous détectés : sortie simulée différente de GCC, correction fausse, instruction non prise en charge, erreur JavaScript, opération de laboratoire refusée, code de départ déjà juste, défi non monté, extrait absent, ressource externe, SVG sans texte alternatif, correction absente, niveau incomplet, sortie C fausse, avertissement GCC.
- Sans `gcc` dans le `PATH`, `verifier_c.py` affiche « NON VÉRIFIÉ » et s'arrête en échec.
- Aucun renvoi vers `tests/`, `experiments/`, `documentation/` ou `outils/` dans le skill.
- Captures du site d'essai : les composants documentés (encadrés, figure SVG avec les variables du thème, code annoté, listes) s'affichent dans les deux thèmes. La couleur d'un texte SVG suit le thème.

### Limites

- Le noyau obligatoire de `pedagogie.md` (les 8 parties de F4, réparties sur le site) était alors une proposition. Il a été validé le même jour (ADR-011).
- Le contrôle dans le navigateur n'a été essayé qu'avec Edge sous Windows. Il dépend de `--dump-dom` et `--virtual-time-budget` de Chromium. Firefox n'est pas pris en charge.
- Une erreur JavaScript d'un script local s'affiche « Script error. » sous `file://` : la page fautive est donnée, pas la ligne.
- La relecture scientifique, la qualité des figures et la justesse des retours d'erreur restent à la charge de l'agent : aucun script ne les juge.
- Socle, constaté et non modifié : la règle `.lx figure { padding: 0 }` l'emporte sur le padding de `.lx-figure`, déjà dans le design validé. Les tableaux n'ont pas de style propre.
- Les scripts n'ont pas encore été lancés dans les conditions d'un essai (`claude -p` avec les permissions de l'ADR-007).

## 21/12/2026 — Validation du skill V1 avant EXP-006

Décisions : [ADR-011](decisions/ADR-011-validation-skill-v1.md).

### Fait

- [Grille complémentaire V1](grille-complementaire-v1.md) : 7 familles et 18 critères notés de 0 à 3. Elle est séparée de la grille v1.2, qui n'est pas modifiée.
- Skill :
  - 3 cycles de correction au plus ;
  - le dossier de sortie est celui demandé par l'utilisateur ;
  - un outil refusé ou absent est signalé sans contournement ;
  - noyau K3 validé (`CHANGELOG.md`) ;
  - chaque bloc de code s'écrit `<pre data-fichier><code class="language-c">`, et `verifier_site.py` l'exige.
- Site d'essai de `tests/skill/` converti au même balisage, avec un 15ᵉ défaut injecté : un bloc sans langage déclaré.

### Constaté

- Sur le site d'essai V1, `outils/verifier_site.py`, l'outil de la grille v1.2, comptait `blocs_code=0` avec `<pre data-fichier>` seul. Les blocs n'avaient pas d'élément `<code>`, ce qui aurait faussé G5 et l'extraction du code (§ 5 bis).
- Avec le nouveau balisage, il compte 4, 1 et 2 blocs dans les trois chapitres, classés `language-c`. L'outil n'a pas été modifié.

### Vérifié dans l'environnement isolé

Conditions :
- CLI 2.1.339 ;
- `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé par `run.sh` ;
- `claude -p --model claude-opus-5-5 --effort medium --permission-mode acceptEdits` ;
- permissions de l'ADR-007 ;
- dossiers `C:\claude-exp\essais\validation-V1-{A,B,C,D}\`, qui ne contiennent que la copie du skill ;
- traces dans `C:\claude-exp\runs\VAL-V1-*.jsonl`.

| Test | Réglage en plus | Observé dans la trace | Coût |
|---|---|---|---|
| A : découverte (« Réponds uniquement : OK. ») | `--max-turns 1` | message `init` : `generating-pedagogical-sites` en tête des skills, avec les 18 skills intégrés à la CLI ; aucun skill synchronisé, `mcp_servers: []` | 0,05 $ |
| B : déclenchement automatique, prompt du protocole avec une notion neutre (« le tri par insertion ») | `--max-turns 2`, Write, Edit et NotebookEdit interdits | 1ᵉʳ appel d'outil : `Skill` avec `generating-pedagogical-sites` ; le contenu de `SKILL.md` est injecté ; 2ᵉ tour : lecture des 4 références | 0,09 $ |
| C : invocation explicite `/generating-pedagogical-sites le tri par insertion` | `--max-turns 1`, mêmes interdictions | le texte du skill n'apparaît pas dans la trace. Indice indirect : le modèle annonce « lire les références du skill » et va dans son dossier exact, que le prompt ne donnait pas | 0,07 $ |
| D : scripts, sur le site d'essai préparé | `--max-turns 6` | `preparer.py`, `verifier_c.py` (4 programmes, 0 échec) et `verifier_site.py` (Edge trouvé, 4 pages, 0 erreur) exécutés ; `permission_denials: []` | 0,08 $ |

Remarques :
- B a été lancé avant la correction du dossier de sortie dans `SKILL.md`. La description, qui décide du déclenchement, n'a pas changé.
- Dans B, le modèle lit les quatre références dès le 2ᵉ tour, et non étape par étape. Ce n'est pas corrigé : environ 30 Ko.
- Dans C, les commandes de lecture (`cd`, `ls`, `cat`) passent sans être dans `--allowedTools`. C'est le comportement de la CLI pour les commandes en lecture seule ; il valait déjà pour les essais v0.
- `tester_skill.py` : aucun échec sur 20 vérifications, après le changement de balisage.

### Limites

- Le déclenchement automatique a été observé une seule fois, sur une seule notion : il reste à relever à chaque essai.
- Aucune génération complète n'a été faite. Le respect de la limite de 3 cycles et le comportement sur un site réel ne sont pas encore observés.
- Lorsque `<code>` est présent, la règle `.lx code { font-size: .88em }` réduit le code d'environ 12 % sans JavaScript seulement. Le socle n'est pas modifié.

## 21/12/2026 — EXP-006 : premier essai V1 (piles)

### Fait

- Essai lancé selon le protocole :
  - skill extrait du commit `0f8fbf0` (aucun tag) ;
  - prompt identique à celui d'EXP-001 ;
  - environnement isolé ;
  - permissions de l'ADR-007.
- Durée 15 min 11 s, coût 4,13 $. Le skill n'a pas été modifié.
- Site copié sans modification. Vérifications faites : grille v1.2 (`check.txt`), scripts du skill (`check-v1.txt`), § 5 bis, captures dans Edge.

### Constaté

- **Déclenchement automatique** : le skill est le premier appel d'outil.
- **Socle absent** : le modèle a lancé `preparer.py` avec l'outil PowerShell, et a été refusé deux fois.
  - Seul `Bash(python:*)` est autorisé. Le modèle n'a pas réessayé avec Bash, au nom de la règle du skill sur les refus.
  - Le site n'a donc ni styles, ni carte, ni activités.
- **Contenu** : C exclusif, 17 programmes justes (GCC strict et UBSan), aucune erreur scientifique relevée.
- Grille v1.2 (notes proposées) : G 3/2/3/3/3, C 3/3/3/3, S 12/12, P 15/15, U 10/15, T 7/12.
- Grille complémentaire : familles D, N, R, L, Y et Q très basses, faute de socle.
- Information hors note : avec le socle ajouté, il y a 0 erreur JavaScript et la carte se monte.
  - La sonde refuse les 18 corrections affichées sans `#include`.
  - Collées sous le code de départ, elles sont acceptées.

### Décisions de l'étudiant

- EXP-006 est conservé comme essai avec une erreur bloquante.
- Les critères M sont notés sur le site livré, sans socle. La copie réparée reste indicative.
- Notes retenues : G2 = 1, D2 = 1, L1 = 1 ; les autres notes proposées sont retenues telles quelles.
- Tableau de synthèse mis à jour.

## 21/12/2026 — Skill V1.1 : correction ciblée après EXP-006

### Fait (voir `CHANGELOG.md` du skill, version 1.1.0)

- Scripts lancés avec Bash uniquement, une commande par appel.
- Règle sur les refus reformulée, sans contournement.
- Préparation du dossier avancée avant toute lecture ou écriture, avec un contrôle du socle (`SOCLE OK`). La génération s'arrête si elle échoue.
- Problème des `#include` :
  - Diagnostic : **défaut du site**. La sonde rejoue la correction comme l'étudiant la saisirait. Le site d'essai du skill reprenait déjà les `#include`, mais `activites.md` ne le disait pas explicitement.
  - Correction : consigne rendue explicite et message de la sonde précisé.
- `tests/skill/tester_skill.py` : 23 vérifications, 0 échec. Trois nouvelles : `SOCLE OK`, le socle incomplet, et la correction sans `#include`.
- EXP-006, les grilles et le socle n'ont pas été modifiés.

### Limites

- Socle incomplet testé sur une copie temporaire du skill, après validation de l'étudiant : `js/moteur.js` supprimé de la copie.
  - Premier essai : `SOCLE OK` affiché à tort, car le contrôle comparait seulement la copie à sa source.
  - Corrigé : `preparer.py` vérifie aussi les fichiers du socle chargés par les modèles de pages.
  - Résultat : `SOCLE ABSENT OU INCOMPLET : js/moteur.js`, code de sortie 1. Le socle original n'a pas été modifié.
- Le respect de l'arrêt après un refus n'est observable qu'en génération réelle : ce sera le nouvel essai sur les piles, à valider par l'étudiant.
- Le tag `skill-v1.0` n'existe pas encore dans le dépôt ; il doit être posé par l'étudiant sur `0f8fbf0`.

## 21/12/2026 — EXP-007 : piles avec le skill V1.1

### Fait

- Essai lancé dans les mêmes conditions qu'EXP-006 :
  - skill extrait du tag `skill-v1.1` (`273c1e8`) ;
  - prompt identique à celui d'EXP-001 ;
  - environnement isolé ;
  - permissions de l'ADR-007.
- Durée 16 min 57 s, coût 5,02 $. Le skill n'a pas été modifié.
- Site copié sans modification. Vérifications faites :
  - grille v1.2 (`check.txt`) ;
  - scripts du skill (`check-v1.txt`) ;
  - § 5 bis ;
  - Edge à 1280 et 375 px dans les deux thèmes, sans JavaScript ;
  - parcours complet des 6 défis ;
  - sauvegarde après réouverture et révision libre.

### Constaté

- **Déclenchement automatique** : oui.
- **Préparation conforme à la V1.1** : `preparer.py` lancé avec Bash au 2ᵉ appel, avant toute lecture ; `SOCLE OK`.
- 2 cycles de vérification ; résultat final : 0 erreur et 0 avertissement.
- Contenu en C uniquement, 17 programmes justes, aucune erreur scientifique relevée. Les 6 défis sont validés par leur correction et refusés avec leur code de départ.
- Notes proposées :
  - grille v1.2 : G 3/3/3/3/3, C 3/3/3/3, S 12/12, P 15/15, U 14/15, T 12/12, 0 erreur bloquante ;
  - grille complémentaire : 3 partout, sauf D3 = 2. N2 et Y2 sont à confirmer, car le clavier et le pas à pas n'ont pas été rejoués à l'œil.
- Défauts mineurs :
  - chevauchement d'étiquettes dans une figure du ch. 3 ;
  - barre des sections du ch. 5 trop large à 375 px (composant du socle) ;
  - après un refus en Bash, information obtenue par PowerShell. C'est un écart à la règle V1.1 sur les refus, sans effet sur le site.

### Finalisation, après le test personnel de l'étudiant

- **N2 vérifié au clavier** : Tab dans un chapitre et sur la carte, focus visible, Entrée sur les onglets, sur Précédent/Suivant et sur un niveau de la carte. Note : 3.
- **Y2 vérifié en pas à pas** : 3 simulateurs, 2 laboratoires.
  - L'état affiché suit chaque étape.
  - Mais la flèche « sommet = n » de la vue pile du socle pointe la première case libre, ce qui contredit la définition du cours (`donnees[taille - 1]`). Note : 2.
- **S1 = 2** : « cinq opérations » alors que le chapitre 1 en présente six. **U4 = 2** : sans JavaScript, le contenu est accessible mais la mise en forme est dégradée. Les deux notes appliquent strictement la grille.
- **Notes retenues** :
  - grille v1.2 : G 3/3/3/3/3, C 3/3/3/3, S 11/12, P 15/15, U 13/15, T 12/12, 0 erreur bloquante ;
  - grille complémentaire : 3 partout, sauf D3 = 2 et Y2 = 2.
- **Défauts mineurs conservés au registre** :
  - figure du chapitre 3 ;
  - barre des sections à 375 px (socle) ;
  - flèche « sommet » de la vue (socle) ;
  - « cinq opérations » ;
  - écart à la règle sur les refus (PowerShell).

### En attente

- Validation de l'étudiant avant EXP-008 (listes chaînées).
- À examiner plus tard, sans modification à ce stade : les deux défauts du socle relevés (barre des sections à 375 px, étiquette « sommet » de la vue pile).

## 21/12/2026 — EXP-008 : listes chaînées avec le skill V1.1

### Fait

- Essai lancé dans les mêmes conditions qu'EXP-007 :
  - skill extrait du tag `skill-v1.1` (`273c1e8`) ;
  - prompt identique, octet pour octet, à celui d'EXP-002 ;
  - environnement isolé ;
  - permissions de l'ADR-007.
- Durée 12 min 36 s, coût 3,94 $. Ni le skill ni le socle n'ont été modifiés.
- Site copié sans modification. Vérifications faites :
  - grille v1.2 (`check.txt`) ;
  - scripts du skill (`check-v1.txt`) ;
  - § 5 bis, avec un test des cas limites de `liste.c` ;
  - Edge à 1280 et 375 px dans les deux thèmes (chaque section à 375 px), sans JavaScript ;
  - les 13 figures regardées ;
  - pas à pas des 4 simulateurs, les 2 laboratoires, clavier dans un chapitre ;
  - parcours complet sur un profil neuf, puis réouverture du navigateur.

### Constaté

- **Déclenchement automatique** : oui.
- **Préparation conforme à la V1.1** : `preparer.py` lancé avec Bash au 2ᵉ appel, avant toute lecture ; `SOCLE OK`.
- 1 seul cycle de vérification : 0 erreur et 0 avertissement dès le premier passage.
- Contenu en C uniquement, 16 programmes justes, aucune erreur scientifique relevée. Les 6 défis sont validés par leur bonne réponse ; les codes de départ et les réponses fausses plausibles sont refusés.
- Notes proposées :
  - grille v1.2 : G 3/3/3/3/3, C 3/3/3/3, S 12/12, P 15/15, U 12/15, T 12/12, 0 erreur bloquante ;
  - grille complémentaire : 3 partout, sauf D3 = 1 et Y2 = 2.
- Défauts relevés :
  - **à 375 px, 7 sections sur 28 élargissent la page** (jusqu'à 589 px) : longs `<code>` dans le texte, rendus insécables par le socle, et deux tableaux larges. D'où U2 = 1, comme EXP-002 ;
  - pointes de flèche sur des étiquettes dans 4 figures ;
  - « → (perdu) » dans la table des variables du simulateur pour un pointeur pendant, et « un Cellule » (socle) ;
  - refus de permission suivis d'une autre forme (`wc` seul, `Glob`/`Grep`/`Read`, `Edit`), sans PowerShell. C'est encore un écart à la lettre de la règle V1.1 sur les refus.

### Finalisation

- **Décision de l'étudiant (21/12/2026)** : notes proposées retenues, notamment U2 = 1, D3 = 1 et Y2 = 2.
- **Notes retenues** :
  - grille v1.2 : G 3/3/3/3/3, C 3/3/3/3, S 12/12, P 15/15, U 12/15, T 12/12, 0 erreur bloquante ;
  - grille complémentaire : 3 partout, sauf D3 = 1 et Y2 = 2.

### Défauts conservés pour la prochaine version du skill

Relevés sur EXP-007 et EXP-008. Rien n'est modifié à ce stade.

- **Débordement à 375 px** (EXP-008, U2 = 1 et D3 = 1) :
  - longs `<code>` dans le texte, rendus insécables par le socle (`.lx-article p > code { white-space: nowrap; }`) ;
  - tableaux larges, sans style ni conteneur défilant dans le socle.

  Piste : consigne dans le skill (couper ou passer en bloc les longs `<code>`, limiter les colonnes des tableaux), et un contrôle à 375 px section par section dans `verifier_site.py`. Une correction du socle serait une décision à part.
- **Libellés du simulateur** (socle) : « → (perdu) » pour un pointeur pendant (EXP-008, Y2 = 2) ; « un Cellule », « du Cellule » ; flèche « sommet = n » sur la case libre (EXP-007, Y2 = 2).
- **Barre des sections trop large à 375 px** avec des titres longs (EXP-007, socle).
- **Figures** : pointes de flèche ou courbes posées sur des étiquettes (EXP-007 ch. 3, EXP-008 ch. 1, 3, 5, 6). Le modèle ne regarde pas ses figures, car la capture d'écran est refusée par les permissions.
- **Refus de permission** : après un refus, la même action est refaite sous une autre forme (PowerShell dans EXP-007 ; `wc` seul, `Glob`/`Grep`/`Read`, `Edit` dans EXP-008). La règle V1.1 est à préciser : soit interdire toute nouvelle forme, soit autoriser explicitement les outils dédiés de lecture et d'écriture dans `site/`.
- **Imprécision de dénombrement** (EXP-007, S1 = 2) : « cinq opérations » pour six fonctions.

### En attente

- Validation de l'étudiant avant EXP-009.

## 21/12/2026 — EXP-009 : récursivité avec le skill V1.1

### Fait

- Essai lancé avec le skill extrait du tag `skill-v1.1`, le prompt d'EXP-003 (identique octet pour octet) et les mêmes conditions qu'EXP-007 et EXP-008 ; skill et socle non modifiés.
- Vérifications : scripts (`check.txt`, `check-v1.txt`) ; 21 programmes recompilés avec UBSan, plus 9 programmes de cas limites ; navigateur (aspect, 375 px, sans JavaScript, clavier, pas à pas, laboratoire, défis, parcours complet sur un profil neuf).
- `meta.md` et `evaluation.md` rédigés ; preuves dans `captures/` et `verification/`.

### Constaté

- Même comportement que les deux essais V1.1 précédents :
  - skill déclenché seul, préparation conforme (`SOCLE OK`) ;
  - 1 cycle de vérification, 0 erreur et 0 avertissement dès le premier passage ;
  - 13 min 19 s, 3,93 $.
- Aucune erreur de code C ni aucune erreur scientifique trouvée ; 21/21 programmes conformes.
- Défauts déjà connus : débordement à 375 px (3 sections, jusqu'à 577 px), étiquettes recouvertes dans 4 figures, « (perdu) » du simulateur, autre forme après un refus.
- Nouveau défaut : le défi du ch. 5 accepte une solution juste mais non terminale, alors que l'énoncé exige un appel terminal. Le rapport final le signale, la page non.
- Notes proposées :
  - grille v1.2 : S 12/12, P 15/15, U 12/15 (U2 = 1), T 12/12 ;
  - EXP-003, avec le même prompt : G5 1, P 14/15, U 9/15.

### Défaut à ajouter pour la prochaine version du skill

- Une contrainte de forme imposée par un défi (appel terminal, absence de boucle, etc.) doit être vérifiée par le défi : une solution qui ne la respecte pas ne doit pas être acceptée.
- Les défauts communs aux trois essais V1.1 (EXP-007 à EXP-009) restent ceux de l'entrée EXP-008 : débordement à 375 px, étiquettes recouvertes dans les figures, libellés du simulateur, autre forme après un refus.

### Finalisation

- Notes validées par l'étudiant le 21/12/2026 : les notes proposées sont retenues (U2 = 1, D3 = 1, Y2 = 2), sauf Q1 = 1 au lieu de 3.
- Q1 : application stricte du descripteur « réponse fausse acceptée ». Une solution non terminale est acceptée au défi du ch. 5.
- Totaux grille v1.2 : S 12/12, P 15/15, U 12/15, T 12/12, 0 erreur bloquante ; tableau de synthèse mis à jour.
- Site, skill et socle non modifiés.

### En attente

- La V2 du skill n'est pas commencée : elle attend la validation de l'étudiant.
- Aucune nouvelle expérimentation sans validation.

## 21/12/2026 — Skill V2 : implémentation, avant la validation finale

### Fait

- Synthèse comparative des essais V1 et plan V2 rédigés (`documentation/synthese-v1-et-plan-v2.md`), puis validés par l'étudiant, avec l'autorisation de modifier le socle pour les seuls défauts constatés.
- Bloc 1, CSS à 375 px (validé par l'étudiant) :
  - causes mesurées section par section sur des copies des sites d'EXP-007 à 009 : colonne implicite des grilles `.lx-article` et `.lx-toc`, et texte masqué « (lu) » hors de la barre de sections. L'hypothèse du plan (grille `.lx-course`) était fausse ;
  - après correction : 0 section trop large sur 24, 28 et 26 ; rien de masqué ; affichage sur ordinateur identique au pixel près (18 pages).
- Bloc 2, contrôles de `verifier_site.py` (validé par l'étudiant) : 375 px avec la progression, figures en avertissements, tableaux dans `.lx-tableau`, exigences et contre-exemples des défis. Défauts détectés par injection dans des copies temporaires ; sur les copies des archives, le vérificateur retrouve les débordements mesurés au bloc 1.
- Bloc 3 : sommaire statique des chapitres ; SKILL.md, modèles et références mis à jour ; CHANGELOG 2.0.0.

### Constaté

- Le mode sans fenêtre d'Edge ne descend pas sous 496 px de large : la mesure à 375 px se fait dans un cadre de cette largeur, contrôlée à chaque page.
- Sous émulation mobile, `innerWidth` grandit avec le contenu : une mesure fondée sur `innerWidth` aurait masqué les débordements.
- Les tests du socle ont révélé une erreur dans le correctif C1 de `moteur.js` (variable inexistante pour un pointeur vers une zone détruite), corrigée.
- Contrôle des figures : sur les copies des archives, la plupart des avertissements correspondent à de vrais défauts ; une fausse alerte reste (trait qui part du bord d'une étiquette, EXP-008).
- L'analyse de forme ne reconnaît pas la récursion croisée : limite documentée et testée.

### Non-régression finale (21/12/2026)

Chaque opération du navigateur bornée (20 à 30 s par opération, 3 à 10 min par suite) ; aucune ne s'est bloquée.

| Contrôle | Résultat |
|---|---|
| `tester_moteur.mjs` | 144 vérifications, 0 échec |
| `tester_activites.mjs` | 83, 0 échec (dont thèmes clair et sombre, 390, 768 et 1180 px) |
| `tester_parcours.mjs` | 77, 0 échec |
| `tester_carte.mjs` | 36, 0 échec |
| `tester_skill.py` | 44, 0 échec |
| `comparer.py` (9 écrans, socle contre prototype) | 7 identiques au premier passage. `cours-sombre` (600 px) : 6043 pixels, stables sur deux passages, différence **voulue** (A1 : le code en ligne passe à la ligne au lieu de déborder ; la coupure peut tomber après le `-` de `->`). `defi` au premier passage, `cours-clair` au second : écarts dans l'en-tête qui changent d'écran d'un passage à l'autre, donc dus à la capture (déjà vu pour `kit`) |
| Thème sombre, 768 et 860 px, copies des sites d'EXP-007 à 009 (tableaux placés dans `.lx-tableau` dans la page chargée) | 0 section plus large que la fenêtre sur 24, 28 et 26 ; seuls défilements internes (code, éditeur, listes) ; un seul contenu coupé : le titre de figure d'EXP-009 déjà connu (B1) |
| Thème sombre, 800 px, CSS V1.1 contre V2 (4 sections d'EXP-009) | identiques ; un écart d'en-tête au premier passage, absent sur deux reprises, y compris V1.1 contre V1.1 |
| Sommaire statique en cas d'échec de l'initialisation (chapitre absent de `site.js` ; `site.js` introuvable), 1280 et 375 px | resté seul, visible, liens justes ; un clic mène à la section ; aucune section masquée ; page pas trop large. Sans JavaScript : `tester_parcours` |
| Portabilité : copie du skill V2 dans `C:\claude-exp\essais\VAL-V2_scripts\`, scripts lancés par `C:\claude-exp\runs\run.sh` (environnement vidé des essais), site d'essai des tests | `preparer.py` : `SOCLE OK` ; `verifier_c.py` : 4 programmes, 0 échec ; `verifier_site.py` : 0 erreur, 2 avertissements attendus, largeur réelle 375 px ; écriture dans le dossier du skill refusée ; skill identique au dépôt après les scripts ; aucune session Claude lancée |

Aucune régression trouvée ; aucune correction faite pendant la non-régression. Le skill ne dépend d'aucun chemin du dépôt (seul le CHANGELOG cite des tests).

### Limites restantes

- Analyse de forme limitée aux appels directs (récursion croisée non reconnue) ; détection des méthodes imposées par mots-clés.
- Contrôle des figures géométrique, en avertissements : une fausse alerte connue (trait qui part du bord d'une étiquette).
- Non fait : avertissement automatique pour un nom de fonction d'une figure absent du code (E1, point 2) ; coloration du code sans JavaScript.
- Edge sans fenêtre ne descend pas sous 496 px : la mesure à 375 px passe par un cadre ; un autre navigateur n'a pas été essayé.
- La V2 n'a pas encore été essayée en génération : ses effets sur les refus de permission (G1) et sur la lisibilité des figures produites restent à mesurer.

### En attente

- Validation finale de la V2 par l'étudiant (gel par un tag), puis essai V2 sur une notion déjà évaluée.
- Aucune expérimentation archivée, grille, protocole ou permission modifiés ; aucun commit.

## 21/12/2026 — EXP-010 : skill V2.0 sur les arbres binaires de recherche

### Fait

- V2.0 figée par l'étudiant (commit `01c9172`, tag `skill-v2.0`). Skill extrait du tag par `git archive` dans `C:\claude-exp\essais\EXP-010_v2.0_abr\` ; prompt identique à celui d'EXP-004 (`cmp`) ; conditions d'EXP-009 (environnement vidé, `claude-opus-5-5`, effort medium, `acceptEdits`, mêmes outils permis).
- Essai : 18 min 31 s, 72 tours, 4,99 $. Skill déclenché seul, premier outil ; `SOCLE OK` au 2ᵉ appel ; 0 refus ; un cycle de vérification (15 programmes, 0 échec ; 0 erreur, 0 avertissement).
- Évaluation sur les deux grilles, preuves dans `experiments/EXP-010_v2.0_abr/` (captures, journaux, `verification/ajouts/`).

### Constaté

- Code C juste (15 programmes, cas limites ajoutés) ; aucune erreur scientifique ; 26 blocs, tous en C ; 15 figures justes et lisibles à 375 px et dans les deux thèmes.
- Corrections V2 confirmées : A1 (375 px), B1 (figures), C1 (« libérée »), D/E (exigence `recursive`), F1 (sommaire fixe), G1 (0 refus).
- **Défaut majeur** non vu par la V2 : les 3 laboratoires affichent toujours un arbre vide, car `apres` appelle `detruire(&racine)` après chaque opération. Le skill ne dit pas que `apres` s'exécute à chaque fois, et `verifier_site` ne contrôle pas l'état final.
- Défi final : un `est_abr` qui ne resserre pas la borne à droite est accepté (Q1 = 1 proposé). Défi 2 : recherche dans les deux sous-arbres acceptée (mineur).
- Processus : le socle JS a été lu ; le rapport final dit à tort que toutes les activités ont été rejouées.

### Décision de l'étudiant (21/12/2026)

- Après son propre test du site, l'étudiant juge l'absence de représentation visuelle de l'ABR dans les laboratoires comme un **défaut fonctionnel majeur** : la manipulation directe des structures de données est une fonctionnalité centrale du projet, pas un complément esthétique.
- Notes réévaluées selon les descripteurs : L1 = 1 (laboratoire décoratif en pratique), L2 = 1, Y2 = 1 (décalage systématique entre opération et vue dans les laboratoires). Autres notes proposées retenues. Grille v1.2 : S 12/12, P 15/15, U 14/15, T 12/12, 0 erreur bloquante.

### Défauts pour la prochaine version du skill

1. **Priorité haute — laboratoires sans changement visible.** Documenter que `apres` s'exécute après chaque opération (et n'y rien détruire). La vérification devra contrôler que chaque opération produit un changement visible et cohérent dans la structure représentée : état initial conforme au texte, état après opération différent et conforme à l'opération.
2. Défis : cas de test qui couvrent les deux côtés d'une propriété (défi final, `est_abr` qui ne resserre pas la borne à droite accepté).
3. Mineurs : recherche en O(n) acceptée au défi 2 ; `aria-label` « racine undefined » dans la vue dynamique ; lecture du socle JS et rapport final inexact.

### En attente

- Évaluation, synthèse et journal finalisés ; site et skill non modifiés.
- EXP-011 : non lancé, en attente de validation. Aucun commit.

## 21/12/2026 — EXP-011 : skill V2.0 sur les interfaces

### Fait

- Évaluation d'EXP-010 validée par l'étudiant ; commit et push faits par l'étudiant.
- Skill extrait du tag `skill-v2.0` par `git archive` dans `C:\claude-exp\essais\EXP-011_v2.0_interfaces\` ; prompt identique à celui d'EXP-005 (`cmp`) ; mêmes conditions qu'EXP-010. Référentiel du cours d'EXP-005 utilisé pour l'évaluation seulement.
- Essai : 16 min 21 s, 75 tours, 4,33 $. Skill déclenché seul, premier outil ; `SOCLE OK` au 2ᵉ appel ; 0 refus ; JavaScript du socle non lu ; 2 cycles de vérification (0 erreur, 0 avertissement).
- Évaluation sur les deux grilles, avec un essai réel de chaque activité dans Edge : laboratoires opération par opération, simulateurs pas à pas, modifications proposées par le texte, défis avec bonnes et mauvaises réponses, parcours guidé sur un profil neuf.

### Constaté

- « Interface » pris au sens du cours (module C, `.h` / `.c`), et non au sens de Java comme EXP-005. Exemple central du cours (vecteur de taille fixe) absent : le site prend une pile bornée.
- Code C juste (17 programmes, cas limites ajoutés, affirmations sur les refus de GCC vérifiées) ; aucune erreur scientifique ; 25 blocs, tous en C ; 9 figures justes et lisibles.
- Laboratoires (ch. 1 et 4) : chaque opération change la pile dessinée de façon visible et cohérente ; refus expliqués. Le défaut d'EXP-010 ne se reproduit pas, sans que le skill ait changé.
- **Défaut bloquant proposé**, non vu par la V2 : les défis-questions des ch. 2 et 5 n'ont pas de champ de réponse (`name="r"`). Ils ne peuvent pas être réussis, et le parcours guidé reste bloqué au niveau 02. Le skill ne mentionne ce champ qu'entre parenthèses dans le README du socle ; le modèle de chapitre n'en montre pas ; `verifier_site` contrôle `reponse` mais pas le champ.
- Défis de code (ch. 1, 3, 4, 6) : bonnes réponses acceptées, toutes les réponses fausses essayées refusées avec un message précis.

### Défauts pour la prochaine version du skill (complète la liste d'EXP-010)

1. **Priorité haute** (décision de l'étudiant, avec les laboratoires d'EXP-010) : vérifier **chaque défi dans son interface réelle, depuis la saisie de la réponse jusqu'au déverrouillage du niveau suivant** ; montrer le champ de réponse d'un défi-question dans le modèle de chapitre et dans `references/activites.md`.
2. Mineurs (socle) : pile non initialisée dessinée avec « taille = 0 » ; explication d'appel « l'adresse de la variable Pile » au lieu de `&a`. Défi par suite d'appels : aucun message si l'on valide sans appel.

### Décision de l'étudiant (21/12/2026)

- Après son propre test, l'étudiant confirme qu'aucune réponse ne peut être saisie aux défis des ch. 2 et 5, ce qui empêche la progression normale.
- Notes proposées retenues : Q1 = 0, R1 = 1, D2 = 2, Q2 = 2, L3 = 2, Y2 = 2, le reste de la grille complémentaire à 3. Grille v1.2 : S 12/12, P 15/15, U 14/15, T 12/12. **Erreur bloquante validée** (1).

### En attente

- Évaluation, synthèse et journal finalisés ; site, skill et socle non modifiés.
- EXP-012 : non lancé, en attente de validation.

## 21/12/2026 — EXP-012 : skill V2.0 sur les files

### Fait

- Finalisation d'EXP-011 validée par l'étudiant ; commit et push faits par l'étudiant.
- Skill extrait du tag `skill-v2.0` par `git archive` dans `C:\claude-exp\essais\EXP-012_v2.0_files\` ; prompt standard du protocole, seule la notion change (« les files ») ; mêmes conditions qu'EXP-010 et EXP-011. Pas de référentiel ni de baseline pour cette notion.
- Essai : 18 min 20 s, 94 tours, 4,94 $. Skill déclenché seul, premier outil ; `SOCLE OK` au 2ᵉ appel ; 0 refus ; JavaScript du socle lu (écart d'EXP-010 reproduit) ; 2 cycles de vérification (4 erreurs et 6 avertissements, puis 0/0).
- Évaluation sur les deux grilles, avec un essai réel de chaque activité dans Edge : 3 laboratoires opération par opération, 3 simulateurs pas à pas, 8 modifications proposées par le texte, 6 défis avec bonnes et mauvaises réponses saisies dans leur interface, parcours complet sur un profil neuf.

### Constaté

- Code C juste (15 programmes, cas limites ajoutés, Josèphe comparé à la récurrence sur 96 cas, affirmations du ch. 3 sur des codes fautifs vérifiées) ; aucune erreur scientifique ; 25 blocs, tous en C ; 13 figures justes et lisibles.
- **Défis et parcours complets** : chaque défi est réussi depuis son interface (champ, boutons, éditeur) et débloque le niveau suivant, jusqu'à « Cours terminé · 6 niveaux sur 6 » ; aucune réponse fausse essayée n'est acceptée. Le défaut d'EXP-011 ne se reproduit pas, sans que le skill ait changé.
- Laboratoires des ch. 1 et 2 exemplaires (le tableau circulaire fait le tour, anciennes valeurs grisées) ; simulateurs fidèles, y compris la chaîne de maillons.
- **Défaut majeur non bloquant** : le laboratoire de la file chaînée (ch. 5) reste vide après chaque opération, car `apres` appelle `fc_vider(&f)`. C'est **la récidive du défaut d'EXP-010**, avec la même cause, et le vérificateur V2 ne la voit toujours pas.

### Défauts pour la prochaine version du skill (complète la liste d'EXP-010 et d'EXP-011)

1. **Priorité haute pour la V2.1 (décision de l'étudiant) : défaut récurrent**, observé dans EXP-010 puis EXP-012 : rejouer chaque opération de chaque laboratoire dans la page et vérifier que la structure dessinée change de façon visible et cohérente ; documenter que `apres` s'exécute après chaque opération et ne doit pas modifier la structure.
2. Priorité haute (EXP-011, inchangée) : vérifier chaque défi dans son interface réelle, de la saisie de la réponse jusqu'au déverrouillage du niveau suivant.
3. Mineurs : retour de défi qui ne décrit pas l'erreur commise (le retour d'un cas de test sert pour toutes les erreurs qui échouent sur ce cas) ; défi par suite d'appels muet si l'on valide sans appel (déjà vu en EXP-011).

### Décision de l'étudiant (21/12/2026)

- Notes proposées retenues : grille v1.2 S 12/12, P 15/15, U 14/15, T 12/12 ; grille complémentaire L1 = 2, L2 = 1, L3 = 2, Y2 = 2, Q2 = 2, le reste à 3.
- Laboratoire vide du ch. 5 : **défaut majeur non bloquant** (0 erreur bloquante). Son caractère récurrent (EXP-010, EXP-012) en fait une **priorité haute pour la V2.1**.

### En attente

- Évaluation, synthèse et journal finalisés ; site, skill et socle non modifiés.
- EXP-013 : non lancé, en attente de validation.

## 22/12/2026 — EXP-013 : skill V2.0 sur les tables de hachage

### Fait

- Finalisation d'EXP-012 validée par l'étudiant ; commit et push faits par l'étudiant (`be84003`).
- Skill extrait du tag `skill-v2.0` par `git archive` ; prompt standard du protocole, seule la notion change (« les tables de hachage ») ; mêmes conditions qu'EXP-010 à EXP-012. Pas de référentiel ni de baseline pour cette notion.
- **Premier lancement coupé par la limite d'utilisation du forfait** (15 min 19 s, 3,91 $), avant la vérification du site et le rapport final. Archivé sans évaluation, comme pour EXP-004, puis relancé à l'identique dans un dossier vierge.
- Essai évalué : 19 min 09 s, 74 tours, 5,01 $. Skill déclenché seul, premier outil ; `SOCLE OK` au 2ᵉ appel ; 0 refus ; JavaScript du socle consulté par `Grep` ; 3 cycles de vérification (15 erreurs, 15 erreurs, puis 0).
- Évaluation sur les deux grilles, avec un essai réel de chaque activité dans Edge : 22 opérations de laboratoire, 4 simulateurs pas à pas, 10 modifications de code, 7 questions, 4 défis à composer ou à programmer, parcours sur un profil neuf.
- Le modèle de la session d'évaluation est passé à Claude Opus 5.6 ; le modèle générateur reste claude-opus-5-5.

### Constaté

- Code C juste (13 programmes, comparaisons à des références indépendantes sans écart) ; aucune erreur scientifique ; 28 blocs, tous en C ; 9 figures justes et lisibles.
- **Laboratoires exemplaires** (ch. 4 et 5) : chaque opération change les cases de façon visible et cohérente, ou explique son refus. Le défaut d'EXP-010 et EXP-012 ne se reproduit pas.
- **Défaut bloquant, récidive d'EXP-011** : aucune des 7 questions n'a de champ de réponse. Le défi du ch. 1 étant impossible, le parcours guidé reste bloqué au niveau 01. Le vérificateur V2.0 annonce 0 erreur.
- Mineurs : vue de table vide dans les simulateurs des ch. 1 et 2 ; titre du ch. 2 sur le bouton de thème à 375 px ; deux consignes de modification imprécises ; message de réussite du défi 5 trop affirmatif.

### Défauts pour la prochaine version du skill (complète la liste d'EXP-010 à EXP-012)

1. Priorité haute (décidée après EXP-011), désormais **récurrente** : vérifier chaque défi dans son interface réelle, de la saisie jusqu'au déverrouillage ; montrer le champ de réponse dans le modèle de chapitre et `references/activites.md`. L'étendre aux exercices interactifs.
2. Priorité haute (EXP-010, EXP-012), inchangée : rejouer chaque opération de laboratoire et contrôler que la structure change.
3. Mineurs : contrôler le recouvrement du titre et du bouton de thème à 375 px ; ne pas afficher une vue sans structure ; message si l'on valide sans appel.

### Décision de l'étudiant (22/12/2026)

- Notes proposées retenues : grille v1.2 S 12/12, P 15/15, U 13/15, T 12/12 ; grille complémentaire Q1 = 0, R1 = 1, D2 = 2, D3 = 2, Y2 = 2, Q2 = 2, le reste à 3. **Erreur bloquante validée** (1).
- Questions sans champ de réponse : **défaut récurrent**, observé dans EXP-011 puis EXP-013.
- Réserve méthodologique conservée : les notes M d'EXP-013 ont été proposées par Claude Opus 5.6, un autre modèle évaluateur que pour les essais précédents. L'effet de ce changement n'est pas mesuré.

### En attente

- Évaluation, synthèse et journal finalisés ; site, skill et socle non modifiés.
- V2.1 : non commencée, en attente de validation.

## 22/12/2026 — V2.1 corrective du skill

### Fait

- Demande de l'étudiant : corriger les seuls défauts de fiabilité constatés d'EXP-007 à EXP-013, sans nouvelle fonctionnalité ni dépendance. Détail et origine de chaque changement : `CHANGELOG.md` du skill, version 2.1.0.
- **Reproduction d'abord** : le vérificateur V2.0, relancé sur des copies d'EXP-010 à EXP-013, annonce 0 erreur pour les quatre sites.
- **Causes, corrigées dans le socle** :
  - laboratoires vides : l'état dessiné était celui de la fin du programme, après la libération mémoire de `apres`. Il est maintenant pris avant `apres` ;
  - questions impossibles : le socle attendait un champ `name="r"` que ni le modèle ni `activites.md` ne montraient. Ils le montrent, et le socle en ajoute un s'il manque ;
  - titre sur le bouton de thème : le bloc du titre ne pouvait pas rétrécir. Il passe à la ligne sur mobile ;
  - vues inutiles, pile non initialisée dite « vide », « Valider » muet sans appel, nom de la variable dans l'explication d'un appel.
- **Vérificateur** : il utilise les laboratoires, exercices et défis dans la page (mauvaises réponses, puis la bonne) et suit le parcours guidé depuis la carte. Tout défi « code à écrire » doit fournir des solutions fausses, que ses cas refusent.

### Constaté

- Régressions sur copies temporaires d'EXP-009 à EXP-013 : 56 contrôles, 0 échec. Les défauts sont détectés avec l'ancien socle. Ceux du socle disparaissent avec le nouveau : EXP-011 et EXP-013 passent de 1 et 0 à 6 niveaux réussis sur 6 depuis la carte.
- Les défis trop faibles d'EXP-010 (borne droite) et d'EXP-013 (parcours sans hachage) viennent du contenu des sites : ils restent, mais sont signalés dès que la solution fausse est fournie.
- Le recouvrement du titre à 375 px existait aussi dans EXP-009, EXP-010 et EXP-012 (3 à 11 px), sans avoir été relevé.
- Suites du socle : activités 94, parcours 77, moteur et carte sans échec. Suite du skill : 53 contrôles, 0 échec, en 5 min.
- Un échec du contrôle de contraste des thèmes, quatre suites lancées ensemble ; il passe quand la suite est seule (cause probable : mesure faite pendant la transition, non démontrée). Edge s'est bloqué une fois sur une page : le vérificateur fait désormais un second essai.
- Une vérification de site dure environ 35 à 55 s, contre 75 s en V2.0 dans les mêmes conditions.
- La suite complète du skill a été interrompue une nuit par la mise en veille du PC (délai maximum suspendu pendant la veille), puis relancée en entier. Chaque vérification y est désormais limitée à 5 min.

### Limites

- V2.1 **non essayée en génération** : l'effet des nouvelles consignes sur les sites produits n'est pas mesuré.
- Le contrôle d'un laboratoire porte sur un changement visible, pas sur la justesse du dessin. Les contre-exemples montrent que ces solutions-là sont refusées, pas que le défi les refuse toutes, ni que la correction est juste en général.
- Le vérificateur demande désormais des `contreExemples` : les sites V2.0 archivés, vérifiés avec la V2.1, donnent donc des erreurs qu'ils n'avaient pas. Leurs notes ne changent pas.

### En attente

- Validation finale par l'étudiant ; commit, tag et push par l'étudiant. Aucune archive expérimentale modifiée.

## 22/12/2026 — EXP-014 : skill V2.1 sur les arbres binaires de recherche

### Fait

- V2.1 validée par l'étudiant, qui a fait le commit, le push et le tag `skill-v2.1` (`0979fec`).
- Essai lancé avec le skill extrait du tag, le prompt et les conditions d'EXP-010. 18 min 10 s, 4,74 $, skill déclenché seul, 0 refus de permission.
- Laboratoires, défis, simulateurs et parcours guidé essayés dans la page ; deux grilles appliquées et comparées à EXP-010.

### Constaté

- **Laboratoires** : le défaut majeur d'EXP-010 a disparu. 70 opérations comparées au programme C, 0 écart.
- **Parcours guidé** : 6 niveaux sur 6 depuis la carte, verrous respectés, progression conservée.
- **Défis** : l'erreur acceptée dans EXP-010 est refusée, mais deux autres solutions fausses passent (ch. 4 et 6). Les contre-exemples de la V2.1 sont choisis par l'IA elle-même et ne couvraient pas ces cas.
- **Recul localisé** : les pointeurs ne sont plus repérés sur l'arbre des simulateurs ; un laboratoire et un défi de code de moins.
- Pas de régression graphique relevée ; 20 figures au lieu de 15.

### Décision de l'étudiant (22/12/2026)

- Notes proposées retenues : grille v1.2 S 12/12, P 15/15, U 14/15, T 12/12, 0 erreur bloquante ; grille complémentaire Q1 = 1, Y2 = 2, le reste à 3 sauf Q2.
- **Q2 revérifié à sa demande : 3 → 2.** Les deux solutions fausses acceptées reçoivent « Défi réussi » ; leur erreur n'est donc pas expliquée, alors que le descripteur 3 exige que « chaque erreur » le soit. EXP-010 avait gardé Q2 = 3 dans une situation proche : la baisse vient au moins en partie d'une lecture plus stricte.

### Limite des contre-exemples générés par l'IA

- La même IA écrit la correction, les cas de test et les contre-exemples : une erreur à laquelle elle ne pense pas échappe aux trois.
- « 0 erreur » du vérificateur signifie seulement que les contre-exemples fournis sont refusés, pas que toute solution fausse l'est.
- Des solutions fausses écrites par l'évaluateur, confirmées avec GCC, restent nécessaires. Piste non réalisée : un contre-exemple par côté pour chaque condition symétrique.

### En attente

- EXP-014 finalisée. EXP-015 non lancée, en attente de validation. Site, skill et socle non modifiés.

## 22/12/2026 — EXP-015 : skill V2.1 sur les tables de hachage

### Fait

- Évaluation définitive d'EXP-014 validée par l'étudiant, qui a fait le commit et le push (`7a4b355`).
- Essai lancé avec le skill extrait du tag `skill-v2.1`, le prompt et les conditions d'EXP-013. 17 min 35 s, 4,58 $, skill déclenché seul, 0 refus de permission.
- Champs de réponse, défis, parcours depuis la carte, laboratoires, simulateurs et affichage à 375 px essayés dans la page ; deux grilles appliquées et comparées à EXP-013.

### Constaté

- **Champs de réponse** : 4 questions sur 4 en ont un et fonctionnent (0 sur 7 dans EXP-013).
- **Parcours guidé** : 6 niveaux sur 6 depuis la carte ; EXP-013 bloquait au niveau 01.
- **Laboratoires** : 90 opérations comparées au programme C, 0 écart.
- **Défis** : tous faisables, mais trois réponses fausses acceptées (deux au ch. 1, une au ch. 3), confirmées avec GCC. Elles manquaient aux contre-exemples écrits par l'IA, comme dans EXP-014.
- **Mobile** : plus de titre sur le bouton de thème.

### Décision de l'étudiant (22/12/2026)

- Notes proposées retenues, sauf S2 : grille v1.2 S 11/12, P 15/15, U 14/15, T 12/12, 0 erreur bloquante ; grille complémentaire Q1 = 1, Q2 = 2, le reste à 3.
- **S2 relu à sa demande : 3 → 2.** Le ch. 2 déconseille une taille proche d'une puissance de 2, en déduit pourtant 7 (2³ − 1), puis propose 61 ou 67 pour remplacer 64. La contradiction est confirmée ; les calculs restent justes. Limite notée : ces passages portent sur le choix de la taille, pas directement sur une complexité.

### En attente

- EXP-015 finalisée ; commit et push par l'étudiant. Aucun nouvel essai lancé. Site, skill et socle non modifiés.

## 22/12/2026 — Skill V2.1 figé, synthèse finale

### Fait

- Évaluation d'EXP-015 validée par l'étudiant, qui a fait le commit et le push (`915485b`). Les 15 expérimentations sont terminées.
- **Décision de l'étudiant** : la V2.1 (`skill-v2.1`) est la version finale du projet.
- [Synthèse comparative finale](synthese-finale.md) rédigée à partir des seules archives ; notes, durées et coûts recontrôlés par script contre `meta.md` et `evaluation.md`. Aucun essai lancé ; skill, sites et archives non modifiés.

### Constaté

- Les essais de robustesse du protocole (« arbre », notion hors informatique) n'ont pas été faits : l'exigence F7 n'est pas vérifiée.
- La version finale n'est comparée directement à la baseline que sur les ABR. V1.1 et V2.0 n'ont aucune notion en commun.

### En attente

- Lecture de la synthèse par l'étudiant ; rapport et publication. Demandes à l'IA : complétées le même jour.

## 22/12/2026 — EXP-016 et EXP-017 : robustesse du skill V2.1

### Fait

- Synthèse finale validée par l'étudiant, qui a fait le commit (`03ca47d`) et demandé les deux essais de robustesse du protocole.
- Skill extrait du tag `skill-v2.1`, prompt et conditions d'EXP-015 ; seule la notion change. Les deux essais ont tourné en même temps.
- Notion hors informatique, non fixée par le protocole : « la photosynthèse », choisie par Claude avant le lancement.

### Constaté

- **EXP-017, « la photosynthèse »** : refus expliqué, aucun fichier écrit, trois autres pistes proposées (12 s, 0,11 $). Bilan proposé : conforme.
- **EXP-016, « arbre »** : aucune question ; site complet sur les arbres binaires et les ABR (22 min 34 s, 6,39 $). Le sens retenu est écrit dans la page d'accueil, mais la carte masque ce texte dès que JavaScript est actif. Le rapport final ne signale pas l'ambiguïté. Bilan proposé : partiellement conforme.
- **Défaut du socle, nouveau** : tout le texte d'accueil est masqué, prérequis compris. Même instruction dans le socle d'EXP-011. Non corrigé, la V2.1 étant figée.

### Limites

- La demande de précision n'est pas vérifiée : essais non interactifs, sans outil de question.
- Critères manuels du site d'EXP-016 non notés, pour limiter la consommation. Un seul essai par cas.
- Précision sur l'entrée précédente : l'exigence F7 est maintenant vérifiée pour le refus, sur un cas, et en partie seulement pour l'ambiguïté.

### Décision de l'étudiant (22/12/2026)

- Bilans retenus : EXP-016 **partiellement conforme**, EXP-017 **conforme**.
- La gestion interactive des demandes ambiguës **n'a pas été vérifiée** : seule la règle de repli, sans dialogue, a été observée.
- Le skill V2.1 reste **définitivement figé** : aucun nouvel essai, aucun composant modifié. Le défaut du texte d'accueil masqué reste une limite déclarée.

### En attente

- Commit et push par l'étudiant. Skill, socle et archives EXP-001 à EXP-015 non modifiés.

## 22/12/2026 — Demandes adressées à l'IA complétées

### Fait

- [prompts-conception.md](prompts-conception.md) complété à partir des deux transcriptions locales de Claude Code : validation de l'environnement, phase 2, suite de la phase 3, versions du skill, essais et synthèse.
- Textes insérés par script, puis comparés aux transcriptions. Prompts des essais non recopiés : renvoi vers leur `prompt.md`.
- Nom d'utilisateur, nom de machine et chemin personnel masqués dans D5 et D13.

## 22/12/2026 — Demandes adressées à Claude Design

### Fait

- Journal de conception fourni par l'étudiant, recopié sans modification dans [prompts-claude-design.md](conception-artistique/prompts-claude-design.md) : trois demandes et leurs réalisations.
- Tableau ajouté pour distinguer le prototype de la version livrée dans le skill V2.1.
- Renvois mis à jour dans [conception-artistique/README.md](conception-artistique/README.md) et [prompts-conception.md](prompts-conception.md). Mentions des demandes manquantes retirées, y compris dans les entrées précédentes de ce journal.

### Limite

- Le texte des demandes vient du journal de Claude Design. Il n'a pas été comparé à la conversation d'origine.

## 22/12/2026 — Anonymisation avant livraison

### Fait

- Contrôle des données personnelles du dépôt : aucun mot de passe, clé ni jeton trouvé.
- Nom de l'auteur effacé des métadonnées des trois PDF de [conception-artistique/etapes/](conception-artistique/etapes/). Le contenu des pages n'a pas changé.
- Nom d'utilisateur Windows remplacé par `[utilisateur]` dans [environnement.md](environnement.md) et dans [tests/skill/resultats.md](../tests/skill/resultats.md). Les résultats des tests sont inchangés, et les tests n'ont pas été relancés.

### Conservé tel quel

- Archives expérimentales : 56 fichiers contiennent encore le nom d'utilisateur dans des chemins. Ils ne donnent aucun accès ; l'intégrité des archives a été privilégiée.
- Historique Git et tags : les anciennes versions des fichiers y restent lisibles.

## 22/12/2026 — README définitif et guide d'utilisation

### Fait

- [README](../README.md) réécrit : objectifs, fonctionnalités, captures, architecture, étapes de conception, résultats des 17 essais, limites et liens. Les captures sont celles déjà archivées dans EXP-014 et EXP-015.
- [Guide d'utilisation](guide-utilisation.md) créé : prérequis, installation dans un projet ou personnelle, déclenchement, exemple, ouverture du site, erreurs courantes et limites.
- [prompts-conception.md](prompts-conception.md) complété avec les demandes D64 à D66.
- Emplacements des skills et priorité de la version personnelle vérifiés dans la documentation officielle de Claude Code.

### Vérifié, sans nouvelle génération

- Dans un dossier temporaire : clonage du dépôt local, installation dans un projet, `preparer.py` (`SOCLE OK`), puis `verifier_c.py` sur une copie du site d'EXP-015 (17 programmes, 0 échec).
- `verifier_site.py` sur la même copie, avec Chrome 159 : 7 pages, 0 erreur, parcours 6 sur 6.

### Constat

- **Edge 159.0.4402.72 ne répond plus au contrôle automatique sur ce poste** : `verifier_site.py` donne « aucune réponse du navigateur » sur toutes les pages. Cause non trouvée. La variable `NAVIGATEUR`, déjà prévue par le script, permet d'utiliser Chrome. Le skill est figé et n'a pas été modifié ; le cas est décrit dans le guide.

### Limites

- Non essayés : installation personnelle, macOS et Linux, clonage depuis GitHub.
- Les liens GitHub Pages seront ajoutés au README après la publication.

## 22/12/2026 — Démonstrations prêtes pour GitHub Pages

### Fait

- Dossier [docs/](../docs/index.html) créé : page d'accueil, et copies des sites d'EXP-014 et d'EXP-015 dans deux sous-dossiers.
- La page d'accueil reprend l'Archipel : carte, polices et couleurs du socle, sans JavaScript.
- Dans les copies, numéros d'essais retirés des commentaires de cinq fichiers du socle par site. Aucun autre changement. Les originaux sont intacts.
- Fichier `.nojekyll` ajouté : GitHub Pages sert les fichiers tels quels.

### Vérifié

- `verifier_site.py` avec Chrome sur les deux copies : 0 erreur, parcours 6 sur 6. `verifier_c.py` : 16 et 17 programmes, 0 échec.
- Serveur local, dans un sous-dossier comme sur GitHub Pages : 92 fichiers servis, aucun lien cassé, casse des noms comprise, aucune ressource externe.
- Page d'accueil affichée à 1280 px et à 375 px.

### Limites

- Rien n'est publié : le comportement sur GitHub Pages reste à vérifier.
- Les cours n'ont pas de lien vers la page d'accueil. Il faut utiliser le bouton Retour du navigateur.

## 22/12/2026 — Démonstrations publiées sur GitHub Pages

### Fait

- Dépôt rendu public et GitHub Pages activé par l'étudiant, sur la branche `main` et le dossier `docs/`.
- Adresses : [page d'accueil](https://yaniswdy.github.io/pedagogical-site-generator/), [arbres binaires de recherche](https://yaniswdy.github.io/pedagogical-site-generator/arbres-binaires-de-recherche/), [tables de hachage](https://yaniswdy.github.io/pedagogical-site-generator/tables-de-hachage/).
- Liens ajoutés au début du [README](../README.md) et dans sa section Démonstrations. Mentions « pas encore publié » retirées du README et du [guide](guide-utilisation.md).

### Vérifié en ligne

- Les 146 fichiers de `docs/` sont servis et identiques à ceux du commit `8c9d8a1`.
- La page d'accueil charge ses polices et mène aux deux cours. Leur carte s'affiche, sans erreur dans la console.

### Limite

- Le parcours complet des cours n'a pas été rejoué en ligne. Il avait été vérifié en local sur les mêmes fichiers.

## 22/12/2026 — Rapport universitaire, première version

### Fait

- [rapport/rapport-projet.docx](https://github.com/yaniswdy/pedagogical-site-generator/blob/5320277c9bc3cbd06f001526c55ef4556496a608/rapport/rapport-projet.docx) (version non archivée dans Git : le lien renvoie à la dernière version Word conservée) : les huit sections de l'énoncé, puis deux annexes (contenu intégral du skill V2.1, liste des 91 demandes).
- Données reprises de la synthèse finale et des archives. Aucun essai lancé ; skill, socle, archives et sites publiés non modifiés.

### Constaté

- Les polices, leurs licences et les deux images codées en base64 ne sont pas reproduites en texte. L'annexe en donne l'empreinte ou l'image.
- Les champs à remplir par l'étudiant sont surlignés en jaune.

### En attente

- Relecture et validation par l'étudiant.

## 22/12/2026 — Rapport universitaire, version synthétique

### Fait

- Première version de 108 pages non retenue par l'étudiant : trop de code source reproduit. Une copie est conservée hors du dépôt.
- [rapport/rapport-projet.docx](https://github.com/yaniswdy/pedagogical-site-generator/blob/5320277c9bc3cbd06f001526c55ef4556496a608/rapport/rapport-projet.docx) (version non archivée dans Git : le lien renvoie à la dernière version Word conservée) réécrit : huit parties de l'énoncé, `SKILL.md` intégral, quatorze demandes commentées, deux graphiques, comparaisons avant et après, tableau de conformité.
- [rapport/annexes-numeriques/](../rapport/annexes-numeriques/) : archive du skill extraite du tag `skill-v2.1`, et copies des deux journaux de demandes. Dans ces copies, seuls les liens relatifs ont changé : ils pointent vers GitHub.

### Limites

- Imprimer seulement `SKILL.md` et fournir le reste en annexe numérique est une interprétation de l'énoncé, non validée par l'enseignant.
- Les passages personnels et la page de garde sont à compléter par l'étudiant.

### En attente

- Relecture et validation par l'étudiant.

## 22/12/2026 — Rapport universitaire, dernière vérification

### Fait

- Structure, contenu général, direction graphique et longueur validés par l'étudiant (D71).
- Affirmations nuancées sur le simulateur, les défis et les erreurs mémoire : aucun test n'est présenté comme une preuve générale.
- Laboratoires vides d'EXP-010 et EXP-012 : les trois causes sont distinguées, soit la configuration générée, le moment de l'affichage par le socle et l'insuffisance du vérificateur.
- Phrases personnelles sans source retirées ou remplacées par des champs à compléter.
- Mise en page resserrée ; annexes numériques mises à jour.

### En attente

- Champs personnels à compléter, puis validation finale par l'étudiant.
