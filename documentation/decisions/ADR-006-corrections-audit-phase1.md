# ADR-006 — Corrections issues de l'audit de fin de phase 1

- Statut : acceptée
- Date : 18/12/2026
- Origine : audit ciblé des fondations, avant le commit de la phase 1 et avant tout essai. Corrections validées par l'étudiant.

## Contexte

L'audit a relevé des failles de méthode dans le protocole v1.0 et la grille v1.0. Aucun essai n'ayant eu lieu, les corriger maintenant n'invalide aucun résultat.

## Décisions

| Réf. | Problème | Correction | Document |
|---|---|---|---|
| M1 | Les essais lancés dans le dépôt donnent à l'IA accès à la grille, au protocole et aux essais précédents | Chaque essai se fait dans un **dossier vierge hors du dépôt**, contenant uniquement la version testée du skill ; le site produit est ensuite copié dans `experiments/` | protocole §2, §5 |
| M2 | La mémoire automatique de Claude Code peut transmettre des informations d'un essai à l'autre | Désactiver ou vider la mémoire avant chaque essai ; point ajouté au test de validation de l'ADR-005 | protocole §2, §5 ; ADR-005 |
| M3 | Sans skill (v0), le site ne fournit ni programmes de test ni sorties attendues : C1 et C2 ne seraient pas notés comme pour v1 | **Procédure commune** de vérification du code : code original copié sans modification, ajouts de test séparés et signalés, erreurs du code original notées et jamais corrigées avant notation | protocole §5 bis ; grille §C ; modèle `evaluation.md` |
| M4 | Les demandes adressées à l'IA pendant la **conception** n'étaient pas conservées (section 5 du rapport) | Création de [prompts-conception.md](../prompts-conception.md) | nouveau document |
| m1 | T1 était présenté comme une validation HTML automatique, alors que le script ne vérifie que l'imbrication des balises | T1 renommé « Structure HTML », limite déclarée | grille §T et limites |
| m2 | `core.autocrlf = true` : risque de fausses différences de fins de ligne | Normalisation CRLF → LF avant comparaison | protocole §5 bis ; environnement §3 |
| m3 | Aucune comparaison avec la baseline sur des notions inédites | v0 également lancée sur **deux** notions de test choisies dès maintenant : arbres binaires de recherche (C) et interfaces (Java) ; limites documentées | protocole §6 |
| m4 | Rôle de l'évaluateur non précisé | Claude peut proposer une note pour les critères manuels ; l'étudiant décide ; l'auteur de chaque note est indiqué | protocole §5 ; grille ; modèle `evaluation.md` |
| m5 | Version de la CLI non relevée | `Claude Code CLI 2.1.339` ajoutée | environnement §1 |

## Options écartées

- **m3 sur les quatre notions de test** : écarté par l'étudiant pour limiter la consommation de tokens. Deux notions de nature différente (structure de données en C, notion objet en Java) couvrent les deux branches de la règle de choix du langage.
- **Validateur HTML W3C (vnu)** : outil supplémentaire à télécharger ; reconsidéré seulement si des défauts HTML apparaissent lors des essais.

## Conséquences

- Protocole et grille passent en **v1.1**, toujours figés avant le premier essai.
- La comparaison sur notions inédites reste indicative : 2 notions, 1 essai chacune, génération non déterministe.
- Le test de portabilité recoupe en partie l'isolement des essais ; il garde son intérêt pour vérifier qu'une simple copie du dossier suffit.
