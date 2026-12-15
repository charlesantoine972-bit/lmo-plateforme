# Tableau de bord — Portail La Mêlée Ouverte

Fil conducteur du projet. Le cadrage complet est dans `LISEZ-MOI.md`.

**Règles**

- **Ce fichier est la référence pour travailler.** Quand Charles dit « base-toi sur le tableau de bord », partir d'ici : règles, puis « Prochaines tâches », puis « État ».
- Ne faire que ce que Charles a demandé ; ne pas changer ce qui existe sans son accord.
- **Demande absente du tableau → l'ajouter ici, tout de suite**, avant de coder : dans la bonne section, au format « Pourquoi / Comment / Où », avec la date. Puis dire à Charles si elle est **faisable maintenant** ou **quelles étapes viennent avant**.
- Statuts : **VALIDÉ** (décidé par Charles, ne bouge plus sans sa consigne), **DEMANDÉ** (à faire), **PROPOSITION** (idée d'une session ou d'un agent, jamais appliquée sans accord).
- Un lot = un commit poussé. Chaque point fait est coché ici, avec le commit.
- Dépôt `lmo-plateforme`, licence MIT pour le code uniquement : le nom, le sigle, le logo et les contenus de l'association restent sa propriété.
- Aucune vraie donnée de l'association dans le dépôt (il est public) : personnes, mails et montants du prototype sont inventés.

## Décisions VALIDÉES (15 décembre 2026)

- **VALIDÉ — Vision** : l'application est le portail de l'association, pour les gens qui la font vivre, administratif et opérationnel ; pas un « portail de gestion ».
- **VALIDÉ — Rôles hiérarchiques** : plus on monte, plus on a de droits, avec des domaines réservés. Un rôle par personne ; les fonctions ne donnent aucun accès.
- **VALIDÉ — Comptabilité** : direction et comptable ; manager en lecture seule, volontairement (bras droit de la directrice).
- **VALIDÉ — Nom du rôle** : Manager (« Responsable » désigne le même rôle).
- **VALIDÉ — Une seule saisie des événements**, avec bascule automatique « à venir / aujourd'hui / passé ».
- **VALIDÉ — Newsletter** : elle passera par l'application (aujourd'hui faite à la main).
- **VALIDÉ — Site** : on garde à peu près la mise en page et toutes les fonctions du site actuel ; la redirection se fera après validation par l'association.
- **VALIDÉ — Charte graphique et site officiel** (demande de Charles, 15 décembre : « le site officiel doit être respecté au niveau couleur et au niveau emplacement des choses ») : la charte officielle (Brand Guidelines LMO 2023) et, pour le site, les couleurs et l'emplacement des éléments du site officiel font foi ; résumé dans `docs/CHARTE-GRAPHIQUE.md` ; contrôlé par `gardien-brief-app` et `ui-designer`.
- **VALIDÉ — Prototype** : tous les rôles sont gardés ; seulement 4 personnes inventées (directrice, manager, référent, stagiaire).

## Prochaines tâches

- [x] **Démonstration lecture / écriture : les événements — DEMANDÉ** (commit `31154fb` ; gardien CONFORME sur le code, captures non faites ; code-reviewer et accessibility-auditor, corrections faites) (demande de Charles, 15 décembre : « entamer les travaux sur la petite application pour montrer [...] comment la lecture et l'écriture peut se faire sur le site [...] comment on peut éditer une page, comment les blocs se répondent entre eux » ; choix de Charles : « Événements d'abord », « Navigateur d'abord »). Pourquoi : montrer qu'une information saisie une seule fois dans le portail met à jour le site tout seul (règle VALIDÉE « une seule saisie des événements »). Comment : une seule source de données des événements (stockage du navigateur pour la démo) ; le portail l'écrit (page Événements : ajouter, modifier, supprimer, publier ou non) ; la copie du site la lit : encart « Notre prochain événement » du bandeau et liste « Nos événements », mis à jour sans recharger ; statut automatique à venir / aujourd'hui / passé, avec une date du jour réglable pour la démonstration ; faux bureau avec deux icônes (site, portail) qui ouvrent deux fenêtres côte à côte ; mise en page et couleurs du site inchangées. L'exécutable Tauri viendra ensuite autour. Où : `app/index.html`, `app/commun/evenements.js`, `app/portail/index.html`, `app/site/copie-site-actuel.html`, `app/assets/`, `outils/serveur-local.js` (nouveau dossier `outils/` : outils de l'application ; `.claude/outils/` reste celui des agents), `.claude/launch.json`. Faisable maintenant.

- [ ] **Exécutable de présentation — DEMANDÉ** (demande de Charles, 15 décembre). Pourquoi : présenter le projet depuis son PC, avec le site et le portail dans deux fenêtres séparées (l'interface actuelle mélange tout). Comment : faux bureau avec deux icônes (globe « www » pour le site, logo LMO pour le portail), chaque icône ouvre sa fenêtre, retour au bureau ; Tauri 2 conseillé (PROPOSITION, à confirmer par Charles). Où : `app/index.html` (bureau), `app/site/`, `app/portail/`, `coquille/`. Prérequis : la tâche suivante (prototype dans le dépôt).
- [ ] **Prototype dans le dépôt — DEMANDÉ** (15 décembre). Pourquoi : il n'existe que dans un artifact claude.ai ; les agents et l'exécutable ont besoin des fichiers. Comment : séparer le site public et le portail en deux pages, garder le code d'interface existant. Où : `app/site/`, `app/portail/`, `app/commun/`.
- [ ] **Nettoyage du prototype — DEMANDÉ** (15 décembre). Pourquoi : coller à la réalité de l'association. Comment : 4 personnes inventées (directrice, manager, référent, stagiaire) ; tous les rôles gardés ; vrai calendrier de la saison à la place des événements fictifs ; « Espace de gestion » renommé « Portail La Mêlée Ouverte ». Où : `app/commun/` (données de démonstration).
- [ ] **Droits d'accès — DEMANDÉ, plus tard** (chantier séparé). Pourquoi : la matrice du `LISEZ-MOI.md` (partie 8.3) est un brouillon ; les règles sont dispersées dans le code. Comment : faire valider la matrice par Charles, puis une seule matrice lue par tous les écrans. Où : `app/commun/`.
- [ ] **Référent : rôle ou habilitation ?** — à trancher par Charles (option A : garder le rôle ; option B, PROPOSITION : habilitation accordée par la direction, plus un accès « Gestionnaire de l'application » à part).

## Fait

- [x] **Vidéo du site officiel dans la copie — DEMANDÉ** (demande de Charles, 15 décembre : « la vidéo qui est sur l'embed du site, tu peux la récupérer et l'implémenter dans la copie ? »). Pourquoi : la copie du site actuel n'avait qu'un fond gris à la place de la vidéo du bandeau d'accueil. Comment : la copie du site actuel (artifact claude.ai) est reprise dans le dépôt ; la vidéo YouTube du site officiel (x-KBjPKW0vs, « recap 2026 paysage », chaîne de l'association) est intégrée en fond du bandeau « Un club pas comme les autres », comme sur le site : muette, en boucle, voile bleu marine ; en plus, un bouton « Mettre la vidéo en pause » (accessibilité, WCAG 2.2.2) et pas de lecture automatique si la personne a demandé moins d'animations. La vidéo n'est pas téléchargée : elle est lue depuis YouTube. Commit `f043d1c`, gardien CONFORME, accessibility-auditor (3 corrections faites). Où : `app/site/copie-site-actuel.html`. Limites : la page doit être ouverte par un serveur local ou l'exécutable (YouTube refuse la lecture dans un fichier ouvert directement) ; dans l'artifact claude.ai, les vidéos d'autres sites sont bloquées.
- [x] **Charte graphique pour les agents — DEMANDÉ** (15 décembre ; commit `f043d1c`, gardien CONFORME). Pourquoi : le gardien et les agents d'interface doivent respecter la charte officielle et le site officiel. Comment : résumé de la charte (PDF de 32 pages, gardé hors du dépôt public), relevé des couleurs du site officiel, renvois dans `CLAUDE.md`, `LISEZ-MOI.md`, `gardien-brief-app` (nouveau contrôle « Charte graphique »), `ui-designer` et `designer-parcours`. Où : `docs/CHARTE-GRAPHIQUE.md`, `.claude/agents/`.

- [x] Cadrage du projet (`LISEZ-MOI.md`) et lien depuis le `README.md` (commit `d195151`).
- [x] **Méthode, agents et structure — DEMANDÉ** (demande de Charles, 15 décembre : transférer tous les agents de truck-and-coach-hub, copier « pas le référentiel, mais juste les derniers trucs », refaire la structure des dossiers et faire pointer les agents sur ce projet). Pourquoi : travailler ici avec la même méthode et la même équipe d'agents que sur Truck & Coach Hub. Comment : `CLAUDE.md` adapté (statuts, cycle, revue de l'équipe, quota), ce tableau de bord, 8 agents génériques repris tels quels avec la consigne de départ changée, `designer-parcours` et `gardien-brief-app` réécrits pour LMO, outil de captures repris. Où : `CLAUDE.md`, `TABLEAU-DE-BORD.md`, `.claude/`, `app/`, `coquille/`, `docs/`, `.gitignore`. Gardien : CONFORME. Commit `f043d1c`.

## Points ouverts (à demander à l'association)

- Hébergeur du site actuel (probablement via l'agence Unaniime).
- Montant du mécénat : 2 000 € ou 1 700 € ?
- Pages en erreur sur le site actuel : À propos (404), Les membres (500), Contact (500).
- Liste actuelle des destinataires de la newsletter.
- Plateforme de dons en ligne.
- Nom définitif du portail (à décider par Charles).
- Portail : bleu marine #002060 du site ou seulement les couleurs de la charte (#2A41EA, #151619) ?
- Licence de la police Gilroy (payante) pour l'embarquer dans le site et le portail.
- Charte PDF : la garder hors du dépôt public (choix par défaut) ?
