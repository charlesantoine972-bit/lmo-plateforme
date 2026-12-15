# Portail La Mêlée Ouverte — lisez-moi

*Document de cadrage et de passation. Version du 15 décembre 2026.*
*Il rassemble tout ce qui a été décidé et discuté, pour pouvoir reprendre le projet avec une autre session Claude ou une autre personne sans rien perdre.*

---

## 0. À lire en premier (passation)

- **Qui porte le projet :** un ancien stagiaire de l'association, devenu référent jeunes et handicap. Il conçoit la proposition d'application pour l'association, sans vouloir de rôle administratif.
- **Où en est le projet :** prototype cliquable (HTML, données fictives) et maquettes, dans des artifacts claude.ai (voir partie 15). Pas encore de vraie application : ni serveur, ni vraie base de données.
- **Dépôt GitHub :** https://github.com/charlesantoine972-bit/lmo-plateforme, sous licence MIT. La licence couvre le code uniquement : le nom, le sigle, le logo et les contenus de l'association restent sa propriété (voir README.md).
- **Prochaine étape :** exécutable de présentation sur le PC du porteur (partie 12), puis nettoyage du prototype (partie 13).
- **Façon de travailler avec le porteur :**
  - il s'exprime souvent à l'oral (dictée) ; reformuler ses demandes de façon synthétique l'aide ;
  - quand il demande une réponse « en écriture », il ne veut pas de code ;
  - il apprécie les réponses point par point, claires et concises.

---

## 1. L'association en bref

- **La Mêlée Ouverte (LMO)** : club de chefs d'entreprise à Toulouse, créé en 2008, reconnu d'intérêt général depuis 2023.
- **Valeurs** : respect, coopération, convivialité, sans attente commerciale.
- **Rythme** : une soirée par mois, souvent chez un partenaire (9 soirées par saison, de septembre à juin).
- **Mission** : insertion, apprentissage et inclusion. Volet **LEVEL by LMO**, consacré aux apprentis, créé en septembre 2023.
- **Autres actions** : Micro ouvert, soirées chez les partenaires, journal trimestriel, Papot'Pro.
- **Mécénat** : défiscalisé à 60 % pour une entreprise et 66 % pour un particulier. Au-delà d'un certain montant, le mécène est invité aux 9 soirées.
- **Coordonnées publiques** : 5 rue Boudeville, 31100 Toulouse · +33 5 62 48 40 28 · contact@lameleeouverte.pro
- **Réseaux** : Facebook, LinkedIn, Instagram, TikTok.

---

## 2. La vision

L'application **n'est pas un « portail de gestion »**. C'est **le portail de l'association, pour les gens qui la font vivre** : direction, équipe, bénévoles, membres, partenaires, stagiaires et jeunes.

- Elle couvre **à la fois l'administratif et l'opérationnel**, avec une seule connexion.
- **Chacun y voit ce qui le concerne.** Plus on monte dans les rôles, plus on a de droits. Certains domaines sensibles restent réservés, quel que soit le niveau.
- **Règle d'or : une information se saisit une seule fois, à un seul endroit, et elle va d'elle-même partout où elle sert** (site, agenda, accueil du portail, newsletter).
- Le **site public** est la vitrine de cette vie intérieure. Il est alimenté par le portail.
- **Nom proposé :** « Portail La Mêlée Ouverte » (à confirmer). Ne plus dire « portail de gestion ».

---

## 3. État du site actuel (lu le 15 décembre 2026)

**Adresse :** https://lameleeouverte.pro/

**Technique :** WordPress avec le constructeur de pages Elementor. Site réalisé par l'agence **Unaniime**, qui est aussi partenaire du club. **Hébergeur : inconnu, à demander.**

**Problèmes constatés :**
- **Événements pas à jour.**
  - Le bloc « Notre prochain événement » affiche jeudi 19 novembre, alors que cette date est passée.
  - Le dernier événement de la liste date du 24 septembre 2026.
  - Le calendrier de saison indique « À définir » pour janvier à juin.
  - Cause : tout est saisi à la main dans l'administration WordPress, et rien ne bascule automatiquement.
- **Pages en erreur :** « À propos » renvoie une erreur 404, « Les membres » et « Contact » une erreur 500. **À signaler à l'association.**
- **Incohérence de montant :** l'accueil indique 2 000 € de mécénat pour être invité aux soirées, la page « Nous rejoindre » indique 1 700 €. **À faire trancher.**
- **Page Dons :** elle ne contient que des témoignages. Il n'y a ni bouton ni plateforme de don visibles.
- **Pas d'inscription à la newsletter.** La newsletter est faite à la main aujourd'hui.

**Calendrier de la saison 2026-2027, d'après le site :**
- 24 sept. : La Pergola
- 22 oct. : Domaine de Montjoie
- 19 nov. : Stade Toulousain
- Lieux non définis : 21 janv., 25 févr., 25 mars, 22 avril, 27 mai, 24 juin

**Événements passés listés :**
- Rentrée économique (24 sept. 2026)
- La Mêlée au Green (17 juin)
- Le flair des décideurs (21 mai)
- Au cœur de l'Olympe (16 avril)
- Soirée Meta Business (19 mars)
- Soirée chez BMW Motorrad (19 févr.)

**Blog :** 5 articles, filtrés par « Entreprises & Dirigeants » et « La Vie de LMO ».
- L'assemblée générale
- La Mêlée Ouverte dans le Gers
- La rentrée économique
- Octobre Rose
- Le zoom des partenaires : Cédric Soulette

**Conditions d'adhésion (page « Nous rejoindre ») :**
- être dirigeant ou donneur d'ordre ;
- accepter les valeurs du club.

**Partenaires visibles :** Mixah, Groupe Edenis, Unaniime, Dr.Rubber, Ornikar, Cocagne automobile, APIXIS, BMW Motorrad, Koesio, Optique Pérignon, La Vie Économique du Sud-Ouest.

---

## 4. Inventaire des fonctions du site : ce qu'on garde

**Consigne :** on garde à peu près la mise en page et **toutes les fonctions**. Seule la façon de mettre à jour change.

| Fonction du site actuel | Décision |
|---|---|
| En-tête : coordonnées et réseaux sociaux | Garder |
| Menu LMO : À propos, Nous rejoindre | Garder (réparer À propos) |
| Page Les membres | Garder, alimentée par le portail |
| Page Nos actions | Garder, et y ajouter LEVEL et les parcours de jeunes |
| Page Nos événements, avec le calendrier de saison | Garder, en automatique (partie 5) |
| Contact | Garder (réparer) |
| Page Dons | Garder, y ajouter un vrai moyen de don relié aux reçus fiscaux |
| Bandeau d'accueil « Un club pas comme les autres » | Garder |
| Bloc « Prochain événement » | Garder, en automatique |
| Présentation (depuis 2008, intérêt général, valeurs, ambition) | Garder |
| Carrousel ou grille d'événements | Garder, en automatique |
| Bloc « Rejoignez La Mêlée Ouverte » | Garder |
| Formulaire d'adhésion, avec les avantages et conditions en questions-réponses | Garder, les demandes arrivent dans le portail |
| Blog | Garder, géré depuis le portail |
| Journal trimestriel (PDF et Canva) | Garder, déposé depuis le portail |
| Fil Instagram | Garder |
| Pied de page : plan, mentions légales, politique de confidentialité | Garder |
| **Nouveau :** Stages et alternance (formulaire de candidature) | Ajouter |
| **Nouveau :** inscription à la newsletter | Ajouter |

---

## 5. Événements : une seule saisie

**Principe :** chaque événement est saisi **une seule fois, dans le portail**, au moment où on l'organise (date, lieu, partenaire qui reçoit, présentation). Le reste se fait tout seul.

| Situation de l'événement | Ce qui se passe automatiquement |
|---|---|
| Plus tard (mois suivants) | Il apparaît dans « À venir » sur le site et dans l'agenda |
| Le prochain | Il s'affiche dans le bloc d'accueil « Prochain événement » |
| Aujourd'hui | Il est mis en avant comme « C'est ce soir » |
| Passé | Il bascule dans « Soirées passées », sans aucune action, puis les photos validées s'ajoutent |

Autres règles :
- La case « Afficher sur le site » est cochée par défaut pour les soirées.
- Le calendrier de la saison se construit depuis les mêmes données. Une date dont le lieu n'est pas encore connu s'affiche « Lieu à confirmer ».
- Google Agenda est alimenté **depuis** le portail, et jamais l'inverse, pour éviter la double saisie.
- **Solution intermédiaire, tant que WordPress reste en place :** un module d'agenda WordPress qui lit un agenda Google. On ne remplit plus que Google Agenda, et le site suit tout seul. À vérifier avec Unaniime.

---

## 6. Newsletter

- **Aujourd'hui :** faite à la main.
- **Demain :** elle passe par l'application.
  - Le contenu est préparé tout seul à partir des données du portail : prochains événements, dernières actualités publiées, photos de la dernière soirée.
  - Une personne relit et valide avant l'envoi.
  - Les abonnés sont les membres et les partenaires, plus les personnes inscrites depuis le site. Le désabonnement est obligatoire (RGPD).
  - L'envoi passe par un service spécialisé, branché sur l'application (Brevo par exemple). Un envoi direct depuis l'application risque de finir dans les spams.
- **À récupérer :** la liste actuelle des destinataires.

---

## 7. Les deux parties de l'application

### 7.1 Site public
Il reprend les fonctions de la partie 4. Son contenu est entièrement alimenté par le portail.

### 7.2 Portail (espace connecté)

| Groupe | Espaces |
|---|---|
| Au quotidien | Accueil, Agenda, Annonces, Événements et missions, Photos |
| Équipe | Équipe et comptes, Stagiaires, Candidatures, Jeunes et LEVEL |
| Finances | Dépenses, Comptabilité, Membres et dons |
| Communication | Site web, Newsletter, Documents officiels |

L'accueil s'adapte au rôle : chacun voit d'abord ce qu'il a à faire ou à vivre (la prochaine soirée, ses missions, ce qu'il doit valider).

**Ergonomie :** l'interface actuelle du prototype est jugée trop chargée. Il faut l'alléger.
- Moins d'onglets visibles d'un coup.
- Des mots du club plutôt que des mots de logiciel (par exemple « Soirées », « Coups de main »).
- Une séparation nette entre le site et le portail (voir partie 12).

---

## 8. Rôles et accès

### 8.1 Principe : un niveau plus des domaines réservés
- **Un ou plusieurs rôles par personne.** Les rôles fixent les accès ; les droits de tous les rôles d'une personne s'additionnent (décision du 15 décembre 2026).
- **Des fonctions, plusieurs possibles.** Elles décrivent ce que fait la personne. **Une fonction ne donne aucun accès.**
- **Le niveau** décide qui nomme qui : c'est toujours le N+1 qui nomme, et seule la direction nomme le comptable.
- **Domaines réservés**, qui ne suivent pas la hiérarchie :
  - **Comptabilité** : direction et comptable. Le **manager y a un accès en lecture seule, volontairement**, car c'est le bras droit de la directrice. Administrateur et référent n'y ont pas accès.
  - **Données sensibles des jeunes** (handicap, aménagements, notes de suivi) : direction et référent uniquement.

### 8.2 Les rôles, du plus haut au plus bas

| Rôle | En une phrase |
|---|---|
| Direction | Voit tout et nomme tout le monde. |
| Manager (on dit aussi « Responsable » : c'est le même rôle, le nom officiel est Manager) | Bras droit de la direction : gère tout, sauf valider les dépenses ; voit la comptabilité en lecture seule. |
| Référent | Jeunes, stagiaires et candidatures (voir partie 9). |
| Administrateur | Comptes, événements et site. |
| Comptable | Dépenses, comptabilité (Pennylane), reçus fiscaux. |
| Éditeur | Événements, missions et site. |
| Partenaire | Ses missions, les événements, les photos ; propose des actualités. |
| Stagiaire | Accès limité et temporaire : l'événement, ses missions, les photos. |

**Décision du 15 décembre 2026 :** on garde pour l'instant tous ces rôles dans l'application, même si 4 personnes seulement l'utilisent (voir partie 13).

### 8.3 Matrice des droits (brouillon, chantier séparé, à revoir plus tard)

Légende : **—** rien · **V** voir · **P** proposer (soumis à validation) · **C** créer ou modifier · **✓** valider ou décider · *(s)* seulement ce qui le concerne

| Espace | Direction | Manager | Référent | Admin. | Comptable | Éditeur | Partenaire | Stagiaire |
|---|---|---|---|---|---|---|---|---|
| Accueil, agenda | V | V | V | V | V | V | V | V |
| Annonces internes | C | C | C | C | C | C | V | V |
| Événements | C | C | C | C | V | C | V | V |
| Missions | C | C | C | C | V *(s)* | C | V *(s)* | V *(s)* |
| Photos | ✓ | ✓ | ✓ | ✓ | C | ✓ | P | P |
| Site web et actualités | ✓ | ✓ | P | ✓ | — | ✓ | P | P |
| Newsletter | ✓ | ✓ | P | C | — | C | — | — |
| Équipe et comptes | ✓ tous | C sous lui | C stagiaires | C sous lui | V | V | — | — |
| Stagiaires | ✓ | C | ✓ | V | — | V | — | — |
| Candidatures | ✓ | C | ✓ | — | — | — | — | — |
| Jeunes et LEVEL (sensible) | ✓ | — | ✓ | — | — | — | — | — |
| Dépenses | ✓ | C | C *(s)* | C *(s)* | ✓ | C | — | C *(s)* |
| Comptabilité (Pennylane) | ✓ | V | — | — | ✓ | — | — | — |
| Membres et dons, reçus | ✓ | C | — | — | ✓ | — | — | — |
| Documents officiels | C | C | V | C | V | V | — | — |

**Points à trancher :**
- Le référent publie-t-il sur le site, ou propose-t-il seulement ?
- Qui peut saisir une dépense ?
- Le manager peut-il ajouter un membre ou un don ?
- La ligne Newsletter est une proposition nouvelle.

**Incohérences repérées dans le code du prototype :**
- La fonction « Référent handicap et jeunes » ouvre l'onglet Jeunes, quel que soit le rôle.
- Le même métier existe donc deux fois : une fois comme rôle (« Référent ») et une fois comme fonction.
- Les règles d'accès sont dispersées dans le code, une par écran, au lieu de lire une matrice unique.

---

## 9. Le référent handicap et jeunes

### 9.1 Pourquoi le rôle Référent ouvre autant de droits aujourd'hui
Le porteur du projet est lui-même référent. Il ne voulait pas de rôle administratif, mais il avait besoin de larges droits pour construire l'application. Le rôle Référent a donc reçu des droits très larges.

### 9.2 Recommandation
Séparer les deux casquettes :
- **Référent** = le métier dans l'association, avec seulement les droits de ce métier.
- **Référent technique** (décidé le 15 décembre 2026) = le rôle de celui qui fait vivre l'application de l'intérieur. Son travail est l'assistance et le dépannage (décidé par Charles le 15 décembre). Il ne voit ni le suivi des jeunes ni les finances (dépenses, comptabilité, membres et dons) ; il ne décide pas (rôles des personnes, validation des dépenses) ; il signe un engagement de confidentialité et ses actions sont notées dans un journal. Il est donné par la direction et se cumule avec un autre rôle (exemple : Référent + Référent technique).
- **Référent technique + Administrateur** : pour aider sur l'application et faire les ajustements (comptes, réglages) tant que les autres ne sont pas formés, la direction peut lui donner aussi le rôle Administrateur, pour ces raisons techniques et administratives. Elle peut le lui retirer ensuite.
- **Directeur technique** (décidé le 15 décembre 2026) = une seule personne, nommée par une décision écrite du bureau, responsable de la partie technique. Il a les droits du Référent technique et il est le seul à pouvoir dépanner les comptes de la direction (accès perdu, compte bloqué). Garde-fous : l'application refuse un deuxième Directeur technique ; la direction peut toujours lui retirer ce rôle ; chaque intervention sur un compte de la direction est notée au journal, qu'il ne peut pas effacer, et la direction est prévenue par mail ; il ne modifie ni son propre rôle ni ses droits. Les Référents techniques restent sous la direction. Ce rôle remplace l'idée d'un « super-administrateur » attaché au grade, jugée trop risquée.
- Le serveur et la mise en production restent au sous-traitant informatique quand il y en aura un (aujourd'hui, c'est le porteur du projet).

Sinon, le prochain référent héritera de droits dont il n'a pas besoin, ce qui pose problème dès qu'il y a de vraies données de jeunes.

**Rôle ou habilitation ?** Deux options sont ouvertes :
- **Option A :** garder le rôle Référent ; la fonction redevient une simple étiquette.
- **Option B (conseillée) :** faire de « Référent handicap et jeunes » une habilitation accordée par la direction, qui s'ajoute à n'importe quel rôle (par exemple Administrateur avec l'habilitation Référent). Le rôle Référent sort alors de l'échelle.

**Décision en attente.** PROPOSITION (non décidée) : les rôles cumulables rendraient l'option B en grande partie inutile, puisqu'il suffit d'ajouter le rôle Référent à une personne.

### 9.3 Ce que le référent voit
- Les fiches Jeunes et LEVEL : parcours, entreprise d'accueil, notes de suivi, prochains points
- Les besoins d'adaptation et les aménagements signalés dans les candidatures
- Les candidatures et les stagiaires
- Comme tout le monde : événements, missions, photos, annonces, agenda

### 9.4 Ce qu'il ne voit pas
- Comptabilité, membres et dons, reçus fiscaux
- Les dépenses des autres

### 9.5 Ce qu'il peut faire
- Traiter les candidatures et créer le compte d'un stagiaire
- Nommer, suivre et désactiver les stagiaires
- Écrire des notes de suivi et fixer les points avec les jeunes
- Prendre des missions pendant les événements

### 9.6 Ce qu'il ne peut pas faire
- Nommer un autre rôle que Stagiaire
- Valider des dépenses ou émettre des reçus
- Afficher les données sensibles hors de l'espace Jeunes, ou les exporter
- Publier directement sur le site (proposé, à confirmer)

---

## 10. RGPD et confidentialité
- Les besoins d'adaptation ne sont visibles que par la direction et le référent.
- Les jeunes sont désignés par leurs initiales hors de leur fiche.
- Une candidature non retenue est supprimée après un délai de conservation à fixer, en suivant les recommandations de la CNIL.
- Le compte d'un stagiaire est désactivé automatiquement à la fin de son stage. S'il a un autre rôle, seule la fonction Stagiaire est retirée.
- Les publications des partenaires et des stagiaires (photos, actualités) passent par une validation.
- La newsletter prévoit un désabonnement.

---

## 11. Intégrations prévues
- **Pennylane** : envoi des dépenses validées avec leur justificatif, lecture des transactions et du solde, rapprochement.
- **Google Agenda** : alimenté depuis le portail.
- **Mail** : boîte de candidatures, réponses types, invitations, rappels de soirée.
- **Newsletter** : service d'envoi spécialisé (Brevo ou équivalent).
- **Reçus fiscaux** : PDF au format Cerfa.
- **Dons en ligne** : plateforme à choisir (HelloAsso, par exemple).

---

## 12. Exécutable de présentation (prochaine étape)

### 12.1 Besoin
- Une application installée **uniquement sur le PC du porteur** pour l'instant, qui sert à présenter le projet à l'association.
- Elle s'ouvre sur un **faux bureau** avec deux icônes :
  - **Site web** (icône de globe, type « www »), qui ouvre la proposition du site public ;
  - **Portail La Mêlée Ouverte** (logo LMO), qui ouvre l'espace connecté.
- **Objectif :** séparer nettement les deux interfaces, car tout mélanger dans une seule page rend l'utilisation confuse.
- Chaque icône ouvre sa propre fenêtre. Un bouton permet de revenir au bureau.

### 12.2 Technologie conseillée : Tauri 2
**Tauri 2** : une coque légère écrite en Rust, avec une interface en HTML, CSS et JavaScript.
- **Avantages :**
  - exécutable léger (quelques Mo) ;
  - démarrage rapide ;
  - réutilise directement le code HTML du prototype ;
  - très peu de Rust à écrire : il ne sert qu'à la coque.
  - Sous Windows, Tauri utilise WebView2, déjà présent sur Windows 10 et 11.
- **Alternative : Electron**, en prenant la dernière version stable au moment de l'installation.
  - Tout est en JavaScript, l'outil est très répandu et bien documenté.
  - En revanche, l'exécutable est lourd (plus de 100 Mo) et consomme plus de mémoire.
  - À privilégier seulement si on ne veut aucune trace de Rust.
- **Rust « pur »** (avec une interface entièrement en Rust) n'est **pas** conseillé : il faudrait réécrire toute l'interface déjà faite en HTML.

### 12.3 Pour plus tard
L'exécutable n'est qu'un support de démonstration. La vraie application sera une **application web hébergée**, avec :
- le site public ;
- le portail, avec connexion et base de données ;
- les droits appliqués côté serveur.

Le code de l'interface (HTML, CSS, JavaScript) pourra être réutilisé tel quel.

---

## 13. Nettoyage du prototype (à faire)
- **Ne garder que 4 personnes**, avec des informations inventées (noms, e-mails, missions) :
  - la **directrice** (rôle Direction) ;
  - une **manager** (rôle Manager), bras droit de la directrice ;
  - le **porteur du projet** (rôle Référent), avec un nom inventé ;
  - **une stagiaire** (rôle Stagiaire).
- **Garder tous les rôles** dans l'application, même ceux qui n'ont personne pour l'instant (Administrateur, Comptable, Éditeur, Partenaire).
- Adapter les données de démonstration : missions, dépenses, annonces, etc., réparties entre ces 4 personnes.
- **Remplacer les événements fictifs par le vrai calendrier de la saison** (partie 3), avec la bascule automatique entre « à venir » et « passé ».
- Renommer « Espace de gestion » en « Portail La Mêlée Ouverte ».
- **Les droits (partie 8.3) sont un chantier à part, à traiter ensuite.**

---

## 14. Décisions et points ouverts

### Décisions prises (15 décembre 2026)
1. L'application est le portail de l'association, administratif et opérationnel.
2. Rôles hiérarchiques voulus, avec des domaines réservés.
3. Un ou plusieurs rôles par personne, les droits s'additionnent ; les fonctions ne donnent aucun accès.
4. Comptabilité : direction et comptable ; manager en lecture seule, volontairement.
5. « Manager » et « Responsable » désignent le même rôle ; le nom officiel est Manager.
6. Une seule saisie pour les événements, avec bascule automatique vers « passé ».
7. La newsletter passera par l'application.
8. On garde la mise en page et toutes les fonctions du site actuel.
9. La redirection vers le nouveau site se fera **après validation** par l'association.
10. On garde tous les rôles pour l'instant, avec 4 personnes dans le prototype.
11. Dépôt GitHub sous licence MIT.
12. Rôle Référent technique (partie 9.2), qui peut se cumuler avec Administrateur pour les ajustements.
13. Rôle Directeur technique (partie 9.2) : une seule personne, seule à pouvoir dépanner les comptes de la direction, sous garde-fous.

### Points ouverts
- Référent : option A ou B (partie 9.2).
- Matrice des droits à valider (partie 8.3).
- Hébergeur du site actuel : **à demander** (probablement par l'agence Unaniime).
- Montant du mécénat : 2 000 € ou 1 700 € ?
- Pages en erreur à signaler : À propos (404), Les membres (500), Contact (500).
- Liste actuelle des destinataires de la newsletter.
- Plateforme de dons en ligne.
- Nom définitif du portail.

---

## 15. Agents (plus tard)
- **Règle :** un agent agit avec les droits de la personne pour qui il travaille, jamais plus.
- **Il propose, une personne valide.**
- **Usages possibles :**
  - trier les candidatures et préparer les réponses ;
  - préparer les reçus fiscaux ;
  - rapprocher les dépenses avec Pennylane ;
  - préparer la newsletter ;
  - relancer avant une soirée ;
  - faire le compte rendu après ;
  - signaler les missions en retard.
- **À préciser :** les agents déjà installés pour une autre application du porteur (nom et lien à fournir).

---

## 16. Bascule vers le nouveau site (après validation)
- Tant que le nouveau site n'est pas validé, l'ancien reste en ligne. La proposition est présentée à part.
- Une fois validé, l'adresse lameleeouverte.pro pointe vers le nouveau site.
- **À vérifier avant la bascule :**
  - les anciennes adresses de pages redirigent vers les nouvelles, pour garder le référencement Google ;
  - les articles du blog, les numéros du journal et les événements passés ont été récupérés ;
  - les formulaires ont été testés ;
  - les mentions légales et la politique de confidentialité sont à jour ;
  - l'accès à l'hébergement et au nom de domaine est connu.

---

## 17. Ressources
- **Site actuel :** https://lameleeouverte.pro/
- **Prototype** (site public, portail et copie du site actuel pour comparer) : https://claude.ai/artifact/LMABcbpcK86PeKyakshDuB
- **Maquette du portail interne** (écrans séparés et vue mobile) : https://claude.ai/artifact/WjfoZRPnt5YPxsPHUuRwDf
- **Sous-main 2027** (support graphique) : https://claude.ai/artifact/J5V5ErxXqwC5U6AWvhZnG1
- **Charte graphique officielle** (Brand Guidelines LMO 2023, Unaniime) et couleurs du site officiel : résumées dans [docs/CHARTE-GRAPHIQUE.md](docs/CHARTE-GRAPHIQUE.md), à respecter (VALIDÉ, 15 décembre 2026). Bleu #2A41EA, noir #151619, blanc ; site : bleu marine #002060, accent #2940EA, gris #F1F1F1 ; polices Gilroy Bold (titres) et Poppins Light (texte).
- *Ancienne palette de la proposition (bleu marine #222D57, accent #2F5BEA, Poppins et Inter) : ne suit pas la charte, à aligner.*
- **Dépôt GitHub :** https://github.com/charlesantoine972-bit/lmo-plateforme (licence MIT, code uniquement).

*Les liens des artifacts ne s'ouvrent que pour leur propriétaire tant qu'ils ne sont pas partagés. Une autre session Claude du même compte peut les lire avec les outils d'artifacts.*
