# Charte graphique La Mêlée Ouverte — règles à respecter

**VALIDÉ** (demande de Charles, 15 décembre 2026) : toute l'interface respecte deux références :

1. **La charte graphique officielle** : « Brand Guidelines LMO 2023 », agence Unaniime, 32 pages. Le PDF reste chez Charles (`LMO - Charte Graphique.pdf`, dossier « DOSSIER BRAND LMO / 00 - Brand Guidelines ») ; il n'est pas mis dans ce dépôt public. Ce fichier en résume les règles.
2. **Le site officiel** (https://lameleeouverte.pro) : **ses couleurs et l'emplacement des éléments** (ordre des sections, en-tête, bandeau vidéo, encart « Notre prochain événement », pied de page). La copie de référence est `app/site/copie-site-actuel.html`.

Le nom, le sigle, les logos, le symbole, le motif et les photos appartiennent à l'association (voir `README.md`).

## Couleurs

**Primaires** (charte, p. 19), utilisées partout :

| Nom | Web | RVB | CMJN |
|---|---|---|---|
| Bleu (bleu tirant sur le violet) | `#2A41EA` | 42 65 234 | 88 72 0 0 |
| Noir (noir / gris profond) | `#151619` | 21 22 25 | 82 72 59 84 |
| Blanc | `#FFFFFF` | 255 255 255 | 0 0 0 0 |

**Secondaires** (p. 20) : `#87A0D8`, `#4560E5`, `#97B3D6`, `#607CE2`, `#3C455E`, `#738FDD`. **Avec parcimonie** : pour faire ressortir une information, jamais en grand fond ni pour le texte courant.

**Couleurs du site officiel** (réglages globaux Elementor, relevés le 15 décembre 2026) :

| Rôle sur le site | Valeur |
|---|---|
| Principale (en-tête, titres, boutons) | `#002060` (bleu marine) |
| Accent | `#2940EA` (le bleu de la charte, à 1 près) |
| Fond secondaire (bandes grises) | `#F1F1F1` |
| Texte | `#000000` |
| Blanc | `#FFFFFF` |

À noter : le bleu marine `#002060` du site n'est pas dans la charte. Pour le site, on suit le site officiel (consigne de Charles) ; pour le portail, la question est ouverte (tableau de bord, « Points ouverts »).

## Typographie (p. 22 à 27)

- **Titres et mises en avant : Gilroy Bold** (et Gilroy Light en complément). Gilroy est une police payante, absente de Google Fonts : il faut la licence de l'association pour l'embarquer ; en attendant, Poppins SemiBold sert de remplacement, et c'est noté comme écart.
- **Texte courant : Poppins Light** ; mots ou phrases clés en **Poppins SemiBold**.
- Mise en avant sur fond bleu ou noir : Poppins Light + SemiBold, en blanc.
- **Interdits** : texte tout en capitales ; texte centré.

## Logo (p. 4 à 11)

- Trois logos : **La Mêlée Ouverte** (le collectif d'entreprises), **LMO** (collectif et groupe d'échange), **Level by LMO** (réservé au collectif des apprentis).
- Quatre déclinaisons chacun : blanc sur fond bleu ; principal sur fond blanc ; déclinaison 01 sur fond blanc ; déclinaison 02 sur fond noir.
- **Zone de protection** : un carré de X autour du logo, X = hauteur et largeur du symbole LMO. Rien n'y entre.
- **Taille minimum** : 10 px (web et impression).
- **Interdits** : pivoter, déformer, modifier les éléments, couper, mettre une ombre, changer les couleurs.

## Symbole et motif (p. 13 à 16)

- **Symbole** : un carré qui évoque le ballon ; utilisable seul comme symbole ou comme élément graphique.
- **Motif (pattern)** : deux versions, **blanc** sur les fonds bleus et foncés, **bleu** sur les fonds clairs.

## Direction artistique (p. 29 à 31)

- Photos choisies avec soin : jeux de lumière et d'ombre, travail sur la saturation.
- Palette « sérieuse, avec une touche de luminosité audacieuse » : le bleu.

## Incohérences du PDF (à faire trancher par l'agence ou Charles)

- `#87A0D8` est donné avec R125 (ce qui ferait `#7DA0D8`) ; `#97B3D6` avec R159 (ce qui ferait `#9FB3D6`). Ce résumé garde les valeurs web.
- Page 24 : texte courant en Poppins **Light** ; page 25 : « Corps de text : Poppins Bold ». Ce résumé retient la page 24.
- « En blanc » pour la mise en avant sur fond foncé est lu sur l'exemple de la page 26, pas écrit dans le texte.

## Contrôle

`gardien-brief-app` et `ui-designer` vérifient ces règles à chaque changement d'interface. Un écart n'est pas corrigé en douce : il est signalé, et seul Charles décide d'une exception.
