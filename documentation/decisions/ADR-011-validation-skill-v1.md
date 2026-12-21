# ADR-011 — Validation du skill V1 avant le premier essai

- Statut : acceptée. L'étudiant a validé les points 1 à 4 le 21/12/2026 ; les points 5 et 6 sont soumis à sa validation.
- Date : 21/12/2026
- Origine : demande de l'étudiant après l'écriture du skill V1 ; [spécifications V1](../specifications-v1.md) § 5 (K3) et § 6

## Contexte

Le skill V1 est écrit (`SKILL.md`, références, modèles, scripts). Avant EXP-006, il restait à :
- trancher K3 ;
- fixer l'évaluation complémentaire ;
- borner les cycles de correction ;
- vérifier, dans l'environnement isolé, que le skill est découvert et invoqué, et que ses scripts passent les permissions de l'[ADR-007](ADR-007-effort-et-permissions-des-essais.md).

## Décision

1. **Noyau (K3)** : les 8 parties de F4 sont obligatoires pour le site entier, réparties entre les chapitres et non répétées dans chacun. Les autres parties dépendent de leur pertinence pour la notion.
2. **Navigateur lancé depuis Python** : `verifier_site.py` ouvre le site local dans Edge ou Chrome sans fenêtre, par la seule commande `python` autorisée. Aucune permission n'est ajoutée. Si l'opération est refusée ou impossible, le script le signale comme non vérifié et l'IA ne la contourne pas.
3. **Cycles de correction** : 3 au plus (vérifier, corriger, revérifier). Les erreurs restantes sont ensuite rapportées, pour borner la consommation.
4. **Grille complémentaire** : la [grille complémentaire V1](../grille-complementaire-v1.md), familles D, N, R, L, Y, Q et H, est figée avant EXP-006. La [grille v1.2](../grille-evaluation.md) reste inchangée et seule utilisée pour la comparaison avec la baseline.
5. **Code repérable par l'outil historique** : chaque bloc s'écrit `<pre data-fichier="x.c" …><code class="language-c">…</code></pre>`, et `verifier_site.py` l'exige.
   - Avec `<pre data-fichier>` seul, `outils/verifier_site.py` ne voyait aucun bloc (`blocs_code=0`). Le comptage G5 et l'extraction du code de la procédure § 5 bis en dépendent.
   - Ni l'outil ni la grille ne changent : c'est le skill qui adopte le balisage déjà reconnu.
   - Le socle lit `textContent` et remplace le bloc, donc la balise `<code>` ne change rien avec JavaScript.
6. **Dossier de sortie** : c'est le dossier demandé par l'utilisateur, `site` dans le prompt du protocole. À défaut, c'est `<slug>/`.

## Options écartées

- **Modifier `outils/verifier_site.py`** pour reconnaître `data-fichier` : l'instrument de la grille v1.2 aurait changé.
- **Pas de limite de cycles** : coût imprévisible.
- **Vérifier avec Node** : la commande n'est pas autorisée pendant les essais.

## Conséquences

- EXP-006 peut être lancé dans les conditions de l'ADR-007, sans changement de permissions.
- Les résultats de la sonde du navigateur peuvent servir de preuves A dans la grille complémentaire. Ils ne remplacent pas les critères M.
- Le déclenchement automatique, observé une fois sur une notion neutre, reste à relever à chaque essai (protocole § 4).
