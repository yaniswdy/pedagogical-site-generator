# Journal des versions du skill

Chaque règle cite son origine (protocole, ADR-009).

**Sigles**
- F, NF : cahier des charges.
- DA, CA, PE, LA, SI, TE : spécifications V1.
- v0-1 à v0-8 : exigences de la synthèse de la baseline v0.
- K : contradictions tranchées des spécifications V1.

Les expériences EXP-004 et EXP-005 ne sont l'origine d'aucune règle.

## 1.0.0 — 21/12/2026, première version, avant le premier essai V1

| Règle | Où | Origine |
|---|---|---|
| Entrée : notion, niveau L2 par défaut, documents facultatifs | SKILL.md | F1 ; demande de l'étudiant du 21/12/2026 |
| Refus argumenté hors informatique ; question ou sens annoncé si la notion est ambiguë | SKILL.md § 1 | F7, v0-8, ADR-009 § 1 |
| Sortie `<slug>/` autonome, hors ligne, publiable sur GitHub Pages | SKILL.md, pages.md | F3, NF3, TE1, TE2 |
| Contenus de programmation en C uniquement | SKILL.md, pedagogie.md | F2, PE3, ADR-008, v0-1 |
| Socle copié tel quel, jamais modifié ni redessiné | SKILL.md, `preparer.py` | TE3, TE5, K2, DA1 à DA7 |
| Aucun cours ni simulateur complet propre à une notion dans le skill | SKILL.md | NF4, K2 |
| 3 à 10 chapitres, défi par chapitre, défi final, progression | pedagogie.md, pages.md | CA2, CA3, CA8 |
| Noyau obligatoire : les 8 parties de F4, réparties sur le site sans répétition par chapitre ; autres parties selon la pertinence | pedagogie.md | F4, PE2, K3 (décision de l'étudiant du 21/12/2026) |
| Analogies avec leur limite | pedagogie.md, verification.md | v0-7 |
| Figures SVG dans le HTML, texte alternatif, couleurs du thème | pages.md | F5, K5, v0-3, DA5 |
| Contenu essentiel lisible sans JavaScript ; laboratoire avec équivalent fixe | SKILL.md, pages.md | NF2, TE4, K6, v0-4 |
| Code C compilé et exécuté par GCC via un script Python, sans changer les permissions | `verifier_c.py`, verification.md | F6, NF1, v0-2, ADR-007, ADR-009 § 2 |
| Code affiché relié à un fichier vérifié ; programmes complets téléchargeables | pages.md, `verifier_site.py` | F6, PE4 |
| Activités limitées aux capacités du moteur ; instruction non prise en charge refusée et signalée | activites.md | SI6, décision de l'étudiant (étape 5 de la phase 3) |
| Simulation jamais présentée comme une compilation | SKILL.md, verification.md | SI8 |
| Laboratoires, simulateurs et défis rejoués par le moteur ; cohérence avec GCC contrôlée | activites.md, `verifier_site.py` | LA1, LA2, SI1 à SI7, X1 |
| Indices progressifs, retours explicatifs, corrections détaillées | pedagogie.md, activites.md | PE6, SI7 |
| Barème : les essais faux ne coûtent rien ; déverrouillage par la réussite seule | activites.md (socle) | décision de l'étudiant du 21/12/2026 |
| Vérification du site avant livraison : identifiants, liens, figures, langage des blocs | `verifier_site.py` | NF3, v0-6 |
| Pas de `eval` ni de `new Function` | SKILL.md, `verifier_site.py` | décision de l'étudiant (phase 3) |
| Navigateur lancé depuis Python pour vérifier le site local, dans les permissions de l'essai ; refus ou absence signalés sans contournement | `verifier_site.py`, SKILL.md | décision de l'étudiant du 21/12/2026 |
| 3 cycles de correction au plus, puis erreurs restantes rapportées | SKILL.md | décision de l'étudiant du 21/12/2026 (limiter la consommation) |
| Vérification indisponible signalée ; aucun résultat inventé ; aucun contournement | SKILL.md, verification.md | ADR-009 § 2 ; demande de l'étudiant du 21/12/2026 |
| Quelques cas de test ne prouvent pas la correction d'un algorithme | SKILL.md, verification.md | NF1 ; demande de l'étudiant (étape 7) |
