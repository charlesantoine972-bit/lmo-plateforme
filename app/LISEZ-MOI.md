# app/ — l'interface

Tout ce que l'on voit : le bureau de présentation, le site public et le portail. Du HTML, du CSS et du JavaScript, sans outil de construction, pour que chaque page s'ouvre directement dans un navigateur (et soit capturée par `.claude/outils/captures_avant_apres.py`).

| Dossier ou fichier | Rôle |
|---|---|
| `index.html` | **Bureau de présentation** (à venir) : deux icônes, « Site web » (globe www) et « Portail La Mêlée Ouverte » (logo LMO). Chaque icône ouvre sa propre fenêtre. |
| `site/` | Le **site public** : accueil, le club, événements, actualités, nous rejoindre, stages, contact. |
| `portail/` | Le **portail** connecté : accueil selon le rôle, événements, missions, photos, équipe, finances, etc. |
| `commun/` | Ce qui sert aux deux : styles de la charte, données de démonstration (4 personnes inventées), matrice des droits. |
| `assets/` | Logo, icônes, images. Le logo et les contenus restent la propriété de l'association (voir `README.md` à la racine). |

Règle : une information est saisie **une seule fois** (dans le portail) et le site la lit ; le site ne garde jamais sa propre copie des événements.
