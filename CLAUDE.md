# Portail La Mêlée Ouverte — règles de travail

Avant toute action dans ce dépôt :

1. **Lire `LISEZ-MOI.md`** (le cadrage : vision, rôles, décisions), puis `TABLEAU-DE-BORD.md` (ses règles s'appliquent toutes). Les statuts VALIDÉ / DEMANDÉ / PROPOSITION ne se mélangent jamais.
2. **Ne rien modifier de VALIDÉ sans demande explicite de Charles**, même pour une amélioration. Une idée = une PROPOSITION, présentée comme telle.
3. **Demande ambiguë ou contraire au cadrage : demander** avant de coder.
4. Répondre à Charles en français, de façon claire et structurée. Il dicte souvent : reformuler sa demande en quelques points avant d'agir. Quand il demande une réponse « en écriture », pas de code.
5. **Données personnelles** : le dépôt est public. Aucune vraie donnée de l'association (noms, mails, jeunes, montants) n'y entre ; le prototype n'utilise que des personnes inventées.

## Documents de référence

| Fichier | Contenu |
|---|---|
| `LISEZ-MOI.md` | Cadrage : l'association, la vision, l'inventaire du site actuel, les rôles et la matrice des droits, le RGPD, les décisions |
| `TABLEAU-DE-BORD.md` | Règles, prochaines tâches, état de chaque demande (Pourquoi / Comment / Où) |
| `docs/CHARTE-GRAPHIQUE.md` | Charte graphique officielle et repères du site officiel |
| `app/LISEZ-MOI.md` | Organisation de l'interface (bureau, site, portail) |
| `coquille/LISEZ-MOI.md` | Exécutable de bureau (Tauri 2) |

**Charte graphique** : `docs/CHARTE-GRAPHIQUE.md` (résumé de la charte officielle LMO et des couleurs et emplacements du site officiel). À respecter pour toute interface (VALIDÉ).

## Agents (`.claude/agents/`)

| Agent | Rôle | Quand |
|---|---|---|
| `ui-designer` | Composants, couleurs, typographie, cohérence avec la charte LMO | Conception ou correction d'écran demandée |
| `ux-researcher` | Parcours, navigation, mots du club | Analyse avant une refonte ; ses idées sont des PROPOSITIONS |
| `designer-parcours` | Teste l'application comme une vraie personne de l'association (visiteur du site, stagiaire, référent, manager, directrice) sans voir le code, puis cherche les causes dans le code et propose correctifs et améliorations à `ux-researcher` et `ui-designer`, puis (étape 3) conteste leurs avis | Quand un parcours change, pour savoir si l'application est logique pour ses utilisateurs, ou pour contester un avis sur l'interface ; ses idées sont des PROPOSITIONS |
| `desktop-app-engineer` | Tauri 2, exécutable Windows, fenêtres du bureau | Coquille, installation, mises à jour |
| `rust-refactoring-specialist` | Rangement du code Rust sans changer le comportement | Coquille Tauri, quand elle grossit |
| `minimal-change-engineer` | Le plus petit changement qui répond à la demande | Toute correction ; arbitre du périmètre |
| `code-reviewer` | Relecture : correction, sécurité, maintenabilité | Avant commit, sur le diff |
| `accessibility-auditor` | WCAG 2.2 AA / RGAA | Dès que l'interface change |
| `evidence-collector` | Preuves par captures, rien d'affirmé sans preuve | Vérification d'un écran |
| `gardien-brief-app` | **Contrôle distinct** : conformité au cadrage et au tableau de bord, changements non demandés | **Après chaque lot, avant commit** |

## Cycle d'une modification

1. Classer la demande ; si elle manque au tableau de bord, l'y ajouter d'abord (Pourquoi / Comment / Où, date).
2. Noter le commit de départ (`git rev-parse HEAD`).
3. Modifier uniquement ce qui est demandé.
4. Vérifier : les tests quand ils existeront ; si l'interface change, `python .claude/outils/captures_avant_apres.py <commit de départ> . --sortie verif/` (prérequis : `pip install playwright numpy pillow` puis `python -m playwright install chromium`). `designer-parcours` utilise Playwright pour Node : `npm install playwright` puis `npx playwright install chromium`. L'outil de captures n'a encore jamais tourné sous Windows : l'essayer au premier `app/index.html`.
5. Lancer `gardien-brief-app` (demande, commit de départ). Verdict CONFORME / NON CONFORME / NON VÉRIFIABLE.
6. Commit, cocher le tableau de bord avec le commit, et dire à Charles ce qui n'a pas pu être vérifié (vraies données, vrais envois, exécutable sur son PC).

## Revue de l'équipe

Les agents interviennent **avant** que Charles voie le travail, comme une équipe de collègues.

1. **Avant chaque push et avant la réponse finale à Charles**, en plus du gardien, lancer l'expert du domaine touché (au moins un) :
   - interface (`app/`) → `accessibility-auditor` et `ui-designer` ; si un parcours change : `designer-parcours` d'abord, en trois lancements séparés (étape 1 sans le code, empreinte notée ; étape 2 après `sha256sum -c` ; étape 3 après les avis de `ux-researcher` et `ui-designer`). En cas de désaccord, les avis et les objections sont présentés à Charles sans trancher ;
   - coquille, exécutable, installation (`coquille/`) → `desktop-app-engineer` (et `rust-refactoring-specialist` pour le Rust) ;
   - tout code → `code-reviewer`.
2. **Si un agent trouve un défaut** dans ce qui vient d'être fait : le corriger tout de suite avec la méthode `minimal-change-engineer`, relancer les vérifications et le gardien. Les agents de relecture ne modifient pas le code eux-mêmes : ils signalent, la session corrige.
3. **Limite** : les agents ne réécrivent jamais une décision VALIDÉE ni ne sortent de la demande. Une meilleure idée hors demande devient une PROPOSITION dans la réponse, jamais un changement.
4. **Transparence** : la réponse à Charles contient une section courte « Revue de l'équipe » : quels agents ont relu, ce qu'ils ont signalé, ce qui a été réécrit et pourquoi, leurs propositions, et le verdict du gardien.
5. **Conseil** : quand Charles demande un avis, demander à l'expert concerné les options, leurs avantages et inconvénients et une recommandation, et la présenter comme son avis.
6. **Quota** : Charles rationne son quota. Petit changement → gardien + un expert. Gros lot → les experts de tous les domaines touchés.
