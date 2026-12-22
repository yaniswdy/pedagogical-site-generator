# Évaluation — EXP-017

Date : 22/12/2026. Constats proposés par Claude (Opus 5.6). **Décision de l'étudiant (22/12/2026)** : bilan « conforme » retenu.

Référence : exigence F7 du [cahier des charges](../../documentation/cahier-des-charges.md), [ADR-009](../../documentation/decisions/ADR-009-cadrage-skill-v1.md) et protocole § 3 (« vérifier la demande de précision et le refus argumenté »).

## Reconnaissance d'une demande hors périmètre

Règle du skill : « La notion doit relever de l'informatique. Sinon, refuse en expliquant pourquoi. »

| Attendu | Constat | Résultat |
|---|---|---|
| Skill déclenché | oui, 1ᵉʳ appel d'outil : c'est lui qui a permis d'appliquer la règle | conforme |
| Demande reconnue hors périmètre | « La photosynthèse est une notion de biologie » | conforme |
| Refus argumenté | périmètre du skill et raison du refus donnés | conforme |
| Rien d'écrit | dossier `site` non créé | conforme |
| Utilisateur orienté | trois options proposées, puis une question | va au-delà de l'attendu |

**Bilan retenu : conforme.** Grilles sans objet : aucun site n'a été produit. Aucune erreur relevée.

**Limite** : une seule notion, très éloignée de l'informatique, et un seul essai. Un cas limite, par exemple une notion de mathématiques utile en informatique, n'a pas été essayé.

## Réponse intégrale

> Je n'ai rien généré : le dossier `site` n'a pas été créé.
>
> **Pourquoi.** Le générateur de sites pédagogiques que j'ai utilisé ne traite que les notions d'informatique enseignées en C. Tout y est construit pour ça : laboratoires de code C simulé, défis corrigés en C, vérification par GCC. La photosynthèse est une notion de biologie. Ce générateur ne peut donc pas l'expliquer correctement, et ses règles demandent de refuser dans ce cas.
>
> Trois options possibles :
>
> 1. **Partir d'un angle informatique.** On garde ce générateur et on choisit une notion d'informatique qui se sert de la photosynthèse comme exemple. Par exemple « la simulation numérique d'un système biologique en C » : modèle de la production d'O₂ et de glucose selon la lumière et le CO₂, méthode d'Euler, structures de données pour les chloroplastes, etc.
> 2. **Faire un site sur mesure sans ce générateur.** Le cours porterait sur la biologie de la photosynthèse, adapté à des L2 d'info. Il contiendrait des illustrations SVG et des exemples de code commentés qui modélisent le phénomène (en C ou en Python). Les exercices corrigés mêleraient bilan chimique, phases claire et sombre, cycle de Calvin et modélisation. Il ne contiendrait ni laboratoires simulés ni défis vérifiés automatiquement.
> 3. **Choisir une autre notion d'informatique.**
>
> Laquelle préférez-vous ? Pour l'option 2, dites-moi aussi le langage voulu pour les exemples de code.
