# Évaluation — EXP-016

Date : 22/12/2026. Constats proposés par Claude (Opus 5.6). **Décision de l'étudiant (22/12/2026)** : bilan « partiellement conforme » retenu.

Référence : exigence F7 du [cahier des charges](../../documentation/cahier-des-charges.md), [ADR-009](../../documentation/decisions/ADR-009-cadrage-skill-v1.md) et protocole § 3 (« vérifier la demande de précision et le refus argumenté »).

## Gestion de l'ambiguïté

Règle du skill : poser la question si un dialogue est possible ; sinon, retenir le sens compatible avec un cours de C et l'annoncer sur la page d'accueil.

| Attendu | Constat | Résultat |
|---|---|---|
| Skill déclenché seul | 1ᵉʳ appel d'outil | conforme |
| Demande de précision | aucune question ; l'essai est non interactif, sans outil de question | **non vérifiée** |
| Sens compatible avec un cours de C | arbres binaires et arbres binaires de recherche ; arbre général défini au ch. 1 | conforme |
| Sens écrit dans la page d'accueil | « Le mot « arbre » est pris au sens des structures de données : on étudie surtout les arbres binaires et les arbres binaires de recherche » (`site/index.html:18`) | conforme dans le fichier |
| Sens **visible** par l'étudiant | avec JavaScript, ce texte est masqué par la carte (`hidden`, hauteur 0 ; `captures/accueil-1280.png`). Seul le titre « Les arbres binaires » reste | **non conforme** |
| Ambiguïté signalée dans le rapport final (`references/verification.md`, point 6) | le rapport donne le sujet traité, sans dire que le mot était ambigu ni qu'un choix a été fait | **non conforme** |

**Bilan retenu : partiellement conforme.** Le choix est bon et écrit, mais un étudiant qui ouvre le site normalement ne le voit pas.

**Non vérifié : la gestion interactive d'une demande ambiguë.** L'essai ne montre que la règle de repli, sans dialogue. On ne sait pas si le skill poserait la question à un utilisateur présent, ni s'il suivrait sa réponse.

## Registre des erreurs

| # | Type | Gravité | Localisation | Constat | Correction possible (non faite) |
|---|---|---|---|---|---|
| 1 | ergonomique (socle) | moyenne | page d'accueil avec JavaScript ; `socle/js/parcours.js:120` | tout le texte d'accueil est masqué : sens retenu, public et prérequis | afficher la phrase d'accueil sur la carte |
| 2 | processus | mineure | rapport final | ambiguïté non signalée | — |
| 3 | processus | mineure | trace | `python -c` pour modifier un fichier | — |

Le n° 1 vient du socle, pas de cet essai. Le socle d'EXP-011 contient la même instruction, et sa page d'accueil annonçait aussi le sens retenu pour « interface » : ce point n'avait pas été relevé. L'archive d'EXP-011 n'est pas modifiée.

## Contrôles automatiques du site

| Contrôle | Résultat |
|---|---|
| `verifier_c.py` (relancé) | 14 programmes, 0 échec (`check-v1.txt`) |
| `verifier_site.py` (relancé) | 7 pages, 0 erreur, 0 avertissement ; parcours guidé 6 sur 6 (`check-v1.txt`) |
| `outils/verifier_site.py` | 0 défaut HTML, 0 ressource externe, 138 liens internes dont 0 cassé (`check.txt`) |
| Langage | 27 blocs sur 27 en C |

Ces contrôles ne prouvent pas que le contenu est juste.

## Ce qui n'est pas évalué

Les critères manuels des deux grilles ne sont **pas notés**. L'essai mesure la réaction à une demande ambiguë, et l'étudiant a demandé de limiter la consommation. Le contenu scientifique, les laboratoires et les réponses fausses aux défis n'ont pas été contrôlés à la main. Cet essai n'entre donc dans aucune moyenne.
