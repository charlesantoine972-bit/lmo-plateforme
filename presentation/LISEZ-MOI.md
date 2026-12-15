# Film de présentation

Film de marque d'environ 42 secondes : logo animé, « avant » (le travail à la main), basculement, « maintenant » (vrais écrans du prototype, personnes inventées), fin sur le logo. Le son (souffles, tics, impacts, nappe) est fabriqué dans la page : aucune musique sous droits.

- `film.html` : le film. Ouvert dans un navigateur depuis un serveur local, un clic le lit avec le son.
- `enregistrer.js` : l'enregistre en vidéo avec Microsoft Edge sans affichage. Commande : `node presentation/enregistrer.js`.
- `Presentation-portail-LMO.mp4` : la vidéo obtenue.

Les plans « maintenant » reprennent les captures du guide (`docs/guide/img/`). Après un changement de l'application : `node docs/guide/captures.js` (démonstration lancée), puis `node presentation/enregistrer.js`.
