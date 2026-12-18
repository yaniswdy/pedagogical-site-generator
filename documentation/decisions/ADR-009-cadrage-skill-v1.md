# ADR-009 — Cadrage du skill v1 : notion ambiguë, exécution du code, notions réservées

- Statut : acceptée (validée par l'étudiant le 18/12/2026)
- Date : 18/12/2026
- Origine : résultat d'expérience ([synthèse de la baseline v0](../synthese-baseline-v0.md))

## Contexte

La synthèse de la baseline v0 laisse deux points à trancher avant la conception du skill : que faire d'une notion ambiguë quand personne ne peut répondre, et comment exécuter les exemples C alors que les essais n'autorisent pas le lancement direct d'un programme compilé.

Par ailleurs, les essais v0 sur les deux notions réservées à la généralisation (arbres binaires de recherche, interfaces) ont été lancés **et dépouillés** avant la conception du skill. Leurs résultats sont donc connus.

## Décision

1. **Notion ambiguë.** Le skill pose une question quand un dialogue est possible. Sinon, il retient le sens compatible avec un cours de C et l'annonce sur la page d'accueil du site.
2. **Exécution du code.** Un script Python du skill compile et exécute les exemples, **dans le respect des permissions existantes** (ADR-007) :
   - il se lance par une commande `python` simple, déjà autorisée ; aucune permission n'est ajoutée ni modifiée ;
   - il ne compile et n'exécute que les exemples C du site en cours de génération ;
   - s'il est refusé, le skill ne cherche pas à contourner le refus : il signale que le code n'a pas été exécuté.

   Son fonctionnement dans l'environnement d'essai reste **à tester** avant le premier essai v1.
3. **Notions réservées déjà consultées.** Le fait est déclaré, et ses effets sont limités :
   - les exigences du skill s'appuient sur le cahier des charges et sur EXP-001 à EXP-003, pas sur EXP-004 ni EXP-005 ;
   - le skill ne contient rien de propre aux arbres ni aux interfaces, et ne reprend pas le référentiel du cours d'EXP-005 ;
   - chaque règle du skill cite son origine dans le `CHANGELOG.md`, ce qui rend ce point vérifiable.

## Options écartées

- **Autoriser le lancement direct des programmes compilés** : les essais v1 ne seraient plus dans les mêmes conditions que la v0.
- **Remplacer les deux notions réservées** : il faudrait refaire deux essais v0, dont les résultats devraient à leur tour rester non lus jusqu'à la fin de la conception.

## Conséquences

- La comparaison v0 / version finale sur les arbres et les interfaces n'est **plus à l'aveugle**. Les notions restent inédites pour le skill, mais pas pour ceux qui le conçoivent : une influence involontaire est possible. Ses résultats seront présentés comme une indication, avec cette réserve.
- Les files et les tables de hachage, jamais générées ni consultées, donnent le test de généralisation le plus propre. Elles n'ont en revanche pas d'essai v0 pour la comparaison.
- Le point 1 est une règle générale. Il répond aussi à l'ambiguïté vue dans EXP-005, mais découle de F7, fixée avant tout essai.
