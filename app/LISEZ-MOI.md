# app/ — l'interface

Tout ce que l'on voit : le bureau de présentation, le site public et le portail. Du HTML, du CSS et du JavaScript, sans outil de construction, pour que chaque page s'ouvre directement dans un navigateur (et soit capturée par `.claude/outils/captures_avant_apres.py`).

| Dossier ou fichier | Rôle |
|---|---|
| `index.html` | **Bureau de présentation** : deux icônes, « Site web » (globe www) et « Portail La Mêlée Ouverte » (logo LMO). Chaque icône ouvre sa propre fenêtre. |
| `site/` | Le **site public** : accueil, le club, événements, actualités, nous rejoindre, stages, contact. |
| `portail/` | Le **portail** connecté : accueil selon le rôle, événements, missions, photos, équipe, finances, etc. |
| `commun/` | Ce qui sert aux deux : styles de la charte, données de démonstration (4 personnes inventées), matrice des droits. |
| `assets/` | Logo, icônes, images. Le logo et les contenus restent la propriété de l'association (voir `README.md` à la racine). |

Règle : une information est saisie **une seule fois** (dans le portail) et le site la lit ; le site ne garde jamais sa propre copie des événements.

## Lancer la démonstration

Le plus simple : double-cliquer sur `Lancer-demo-LMO.cmd` à la racine du dépôt. Il lance le serveur et ouvre la démonstration dans une fenêtre (Node.js doit être installé). Pour arrêter : fermer la fenêtre réduite « Serveur de la démonstration LMO ».

À la main, depuis la racine du dépôt (Node.js suffit, rien à installer) :

```
node outils/serveur-local.js app
```

Puis ouvrir http://localhost:8765/ dans le navigateur, et cliquer sur « Côte à côte ». Les données de la démonstration restent dans le navigateur ; le bouton « Réinitialiser la démo » du portail les efface. La date du jour de la démonstration se règle dans la barre du bas du bureau.

**Lecture / écriture** : `commun/evenements.js` est la seule source des événements. Le portail l'écrit, le site la lit (encart « Notre prochain événement » et liste « Nos événements ») et se redessine dès qu'elle change. Plus tard, ce même fichier parlera au serveur, sans changer les pages.
