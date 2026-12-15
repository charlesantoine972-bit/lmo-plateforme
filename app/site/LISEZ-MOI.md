# app/site/ — le site public

Reprend la mise en page et toutes les fonctions du site actuel (inventaire : `LISEZ-MOI.md` à la racine, partie 4), avec en plus les candidatures de stage et l'inscription à la newsletter. Couleurs et emplacement des éléments : comme le site officiel (`docs/CHARTE-GRAPHIQUE.md`).

Le contenu (événements, actualités, photos validées) vient des données du portail (`app/commun/`).

| Fichier | Rôle |
|---|---|
| `copie-site-actuel.html` | Copie de travail de la page d'accueil du site officiel, pour la démonstration avant / après. Photos remplacées par des emplacements gris, formulaires inactifs. La vidéo de fond du bandeau d'accueil est celle du site officiel, lue depuis YouTube. Les liens « Nouvelle proposition » et « Espace membres » mènent à des pages pas encore dans le dépôt. |

**Pour voir la vidéo**, ouvrir la page par un serveur local (par exemple depuis le dossier `app/` : `npx http-server -p 8765`, puis http://localhost:8765/site/copie-site-actuel.html) ou par l'exécutable. Ouverte directement comme fichier, YouTube refuse la lecture.
