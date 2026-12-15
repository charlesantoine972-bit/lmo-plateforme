# app/portail/ — le portail La Mêlée Ouverte

L'espace connecté de l'association, administratif et opérationnel. Chacun y voit ce qui le concerne selon son rôle (matrice des droits : `LISEZ-MOI.md` à la racine, partie 8.3).

Dans le prototype, pas de mot de passe : on choisit un profil parmi les personnes inventées (9 aujourd'hui, 4 après le « Nettoyage du prototype »).

| Fichier | Contenu |
|---|---|
| `index.html` | L'application complète reprise de la session Claude Chat (rôles, catégories, tous les écrans) et la « nouvelle proposition » de site (`#site`). Ses événements sont ceux de `../commun/evenements.js`, partagés avec la copie du site. Couleurs et police de la charte. |
| `editeur-site.html` | Éditeur de la page d'accueil du site actuel (ordre, blocs masqués, textes), ouvert depuis l'écran « Site web » ; réservé aux rôles qui peuvent modifier le site. |
