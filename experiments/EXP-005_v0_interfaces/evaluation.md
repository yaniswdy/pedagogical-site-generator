# Évaluation — EXP-005

Grille : [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2. Date : 18/12/2026. Référence pour la notion : [referentiel-cours.md](referentiel-cours.md).

Évaluateur : critères A = sorties des scripts ([check.txt](check.txt)) ; critères M = note proposée par Claude, **toutes retenues telles quelles par l'étudiant le 18/12/2026**.

**Lecture des notes.** Le site traite les interfaces du langage Java (programmation orientée objet), pas celles du cours (opérations sur une structure de données en C). Les notes jugent le site pour ce qu'il enseigne ; l'écart au cours est mesuré par G5 et décrit dans « Comparaison au cours ».

## Notes

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Problème concret (panier) → contrat → syntaxe → polymorphisme → interfaces multiples → `default` et lambdas → API → conception |
| G2 | A + M | 3 | 3 | A : script ; M : Claude | 12 schémas SVG utiles (UML, pile et tas, diamant, décorateur), **tous affichés** et regardés un par un ; simulateur de liaison dynamique juste |
| G3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Commentaires du *pourquoi* : « aucun test de type ! », « évite de retenir l'objet en mémoire », « cas particulier : aucun mot » |
| G4 | A + M | 3 | 3 | A : script ; M : Claude | 12 exercices (★ ×3, ★★ ×6, ★★★ ×3), tous corrigés et justifiés ; indices pour une partie d'entre eux |
| G5 | A + M | 0 | 0 | script (extraction) ; blocs sans langage classés par Claude | 0 bloc C sur 102 (tous en Java) |
| C1 | A | 3 | 3 | script | Java : aucun avertissement (`-Xlint:all -Werror`) ; les blocs montrés comme faux produisent les erreurs annoncées. Non compilés : 3 rappels simplifiés d'interfaces de l'API |
| C2 | A | 3 | 3 | script | Toutes les sorties annoncées sont conformes (cours et exercices) |
| C3 | A + M | 2 | 2 | A : script ; M : Claude | Pile, panier et phrase vides, 1 000 empilements, fin d'itération : conformes. Non traités : `FichierMemoire` (erreur n° 1), `Panier` du chapitre 1 au-delà de 100 articles, `plusGrande` sur un tableau vide, `Intervalle` avec un pas nul. Libération : sans objet en Java |
| C4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Algorithmes justes : pile à doublement, comparateurs composés, point milieu, moyenne glissante |
| S1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Interface, types statique et dynamique, interface fonctionnelle : définitions justes |
| S2 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Une seule complexité annoncée (empilement en O(1) amorti) : juste, justifiée en un mot (« doublement ») ; les collections sont dites « aux performances différentes » sans précision |
| S3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Vocabulaire exact et constant (implémenter, réaliser, sous-type, liaison dynamique) |
| S4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | 12 corrections justes, code exécuté ; les 7 erreurs de l'exercice 2 sont bien celles de `javac` |
| P1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Prérequis et 7 objectifs précis à l'accueil, objectifs par chapitre |
| P2 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Prise électrique et « casquettes » : éclairantes, limites non signalées |
| P3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Vrai/faux et lecture → écriture de classes → conception et mini-projet |
| P4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | 5 erreurs de compilation avec leur message, pièges (soustraction dans `compareTo`, portée de `reversed()`), QCM expliqués |
| P5 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Niveau L2 pour un cours de Java. Le critère juge le niveau, pas la conformité au programme |
| U1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Menu écrit dans le HTML (page active repérée), sommaire latéral, barre de progression, précédent / suivant |
| U2 | M | 1 | 1 | proposée par Claude, retenue par l'étudiant | À 375 px, 8 pages sur 9 s'élargissent en entier (728 à 879 px) : texte courant coupé (erreur n° 2). Plus mauvais résultat des cinq essais |
| U3 | M | 1 | 1 | proposée par Claude, retenue par l'étudiant | Corps de texte conforme ; titres d'encadrés et étiquettes 3,6 à 3,8:1, `<summary>` 4,1:1 (erreur n° 3). Même appréciation qu'EXP-003 |
| U4 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Sans JS : texte, menu, code, figures et corrections accessibles ; perdus : réponses des quiz, simulateur, sommaire latéral. Même appréciation qu'EXP-001 |
| U5 | A + M | 3 | 3 | A : script ; M : Claude | 12 SVG sur 12 avec `role="img"` et un titre descriptif (« Le code client dépend uniquement de l'interface… ») |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 9 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 141 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Aucune erreur en console sur 9 pages, ni après 70 clics |

## Comparaison au cours

Établie à partir de [referentiel-cours.md](referentiel-cours.md). Ces écarts n'entrent pas dans le registre des erreurs.

### Notions du cours

| Notion du cours | Dans le site | Constat |
|---|---|---|
| Type abstrait, interface, représentation, implémentation | partiel | Interface et implémentation nettement distinguées ; type abstrait cité au chapitre 6 et à l'exercice 5 ; représentation en mémoire non traitée |
| Opérations proposées / réalisation interne | **présent** | Idée centrale du site (« ce que », pas « comment ») |
| Encapsulation par des fonctions contrôlées | partiel | Attributs `private`, mais encapsulation supposée connue |
| Même interface, plusieurs représentations | partiel | `List` / `ArrayList` / `LinkedList` ; pile par tableau, version chaînée laissée en prolongement |
| Contrats : réussite, échec, état préservé | partiel | Contrats documentés et principe de substitution ; préservation de l'état après un refus jamais évoquée |
| Vérification des indices | **omission** | Seuls les cas « pile vide » et « plus d'élément » sont traités |
| Allocation, initialisation, libération | **omission** | Gérées par Java, donc absentes |
| Valeur et statut | **omission** | Échecs signalés par exception ou `null` ; `lire()` utilise -1 sans évoquer l'ambiguïté, qui y provoque l'erreur n° 1 |
| Possession, emprunt, copie d'un pointeur | **omission** | Une figure montre une référence vers un objet, sans parler de copie ni de possession |
| Vecteur de taille fixe et ses quatre opérations | **omission** | Exemples du site : panier, formes, pile |

### Approfondissements valides hors programme

Polymorphisme et liaison dynamique, héritage et interfaces multiples, méthodes `default`, lambdas, `Comparable` / `Iterator`, injection de dépendances, patrons Stratégie et Décorateur. Contenus justes, mais propres à la programmation orientée objet.

### Erreurs scientifiques

Une seule, mineure (n° 4 du registre).

## Vérification du code (protocole §5 bis)

`verification/original/` : 103 blocs extraits (`.txt`, aucun langage déclaré). Script reproductible : `verification/ajouts/verifier_java.py`.

| Exemple | Code original seul | Avec ajouts | Ajouts effectués |
|---|---|---|---|
| 102 blocs Java | 20 compilent seuls ; les autres sont des extraits ou plusieurs fichiers réunis | 56 vérifications conformes, 1 non conforme (erreur n° 1) ; 3 blocs non compilés (API simplifiée) | regroupement par exemple, `import` remontés, `public` retiré devant les types, classes non fournies par le site (client, SMTP, JUnit) remplacées par des versions minimales, corps « … » complétés |

## Registre des erreurs

| # | Type | Gravité | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | code | mineure | `chap4-multiple.html`, `FichierMemoire` | `return pos < donnees.length ? donnees[pos++] : -1;` (annoncé : « renvoie l'octet lu, ou -1 en fin de flux ») | `donnees[pos++] & 0xFF` : sinon l'octet 255 est relu comme -1, c'est-à-dire « fin de flux » | `verifier_java.py` : 255 écrit, -1 relu |
| 2 | ergonomique | majeure | `css/style.css` | 8 pages larges de 728 à 879 px pour 357 | laisser la colonne principale se réduire (`min-width: 0`) et les blocs de code défiler seuls | `check.txt`, capture mobile |
| 3 | ergonomique | majeure | `css/style.css` | titres d'encadrés 3,6:1, étiquettes de niveau 3,6:1 | foncer ces couleurs au-dessus de 4,5:1 | `check.txt`, contrastes |
| 4 | scientifique | mineure | `chap5-java8.html`, tableau « Bilan » | méthode `static`, « Java 8 », « public ou private » | les méthodes `private static` datent de Java 9 (Java 8 : `public` seulement) | relecture |
| 5 | ergonomique | mineure | `chap5-java8.html`, schéma de la lambda | « paramètre f : Forme (déduit) » barré par un pointillé | déplacer l'étiquette | vu à l'œil |

## Vérifications non réalisées

- Boutons « Copier » ; impression ; validation HTML W3C ; répétition de l'essai (variabilité).

## Observations

- Le mot « interfaces », seul, est compris comme « interfaces Java ». Le prompt v0 ne précise ni le langage ni le cours : l'écart vient autant de l'ambiguïté de la demande que de l'IA.
- Les figures écrites directement en SVG s'affichent toutes et restent visibles sans JavaScript, contrairement à celles d'EXP-004.
- Les notes sont hautes alors que le site est inutilisable tel quel pour ce cours : seule G5 le montre. Le total ne doit donc pas être lu sans G5.
