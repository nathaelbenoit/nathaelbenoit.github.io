# Portfolio de Nathaël Benoit

Site en ligne : https://nathaelbenoit.github.io

Site statique en HTML, CSS et JavaScript, sans dépendance ni compilation. Il est hébergé par GitHub Pages.

## Démarrer

Il faut Git et Python 3.

```bash
git clone --depth 1 https://github.com/nathaelbenoit/nathaelbenoit.github.io.git
cd nathaelbenoit.github.io
python -m http.server 8000
```

Ouvrir ensuite http://localhost:8000

`--depth 1` évite de télécharger tout l'historique. Le dépôt reste volumineux (environ 180 Mo), surtout à cause des trois vidéos.

## Organisation

```
.
├── index.html             Accueil
├── projets.html           Catalogue des projets, avec filtres
├── projet.html            Fiche d'un projet (projet.html?id=...)
├── experiences.html       Alternance et stages
├── bilan.html             Bilan et apprentissages critiques
├── 404.html               Page d'erreur
├── en/                    Les cinq pages en anglais
├── data/
│   ├── projets.js         Contenu de tous les projets
│   └── projets.en.js      Traduction anglaise des projets
├── assets/
│   ├── css/               Feuille de style
│   ├── js/                commun.js, textes.js (interface FR et EN), puis un script par page
│   ├── fonts/             Police Barlow (licence OFL)
│   ├── images/            Images du site et logos
│   ├── documents/         CV et document de stage
│   └── projets/<id>/      Un dossier par projet : visuel, PDF, vidéo, code
├── outils/
│   ├── verifier.py        Contrôle des liens et des fichiers
│   ├── versions.py        Numéros de version des styles et des scripts
│   └── vignettes.py       Création des visuels en deux tailles
├── pages/                 Redirections depuis les anciennes adresses
├── _archives/             Anciennes images, non publiées
└── _config.yml            Réglages de GitHub Pages
```

Les pages HTML restent à la racine, car leur emplacement détermine leur adresse.

## Modifier le site

| Je veux... | Je modifie... |
|---|---|
| Ajouter un projet | Voir ci-dessous |
| Ajouter une période d'alternance | `experiences.html` : copier un `<li>` en haut de la liste `periodes` |
| Changer les projets phares, l'objectif ou le parcours | `index.html` |
| Remplacer le CV | `assets/documents/cv-nathael-benoit.pdf`, en gardant le même nom. Changer aussi « Version 2025 » dans `index.html` |
| Ajouter une course à pied | Le tableau `courses` dans `index.html` et `en/index.html` |
| Remplacer la photo | `assets/images/profil.webp` (carrée, 720 px, fond transparent) |
| Changer les couleurs | Les variables en haut de `assets/css/styles.css` |
| Changer le menu ou le pied de page | Les six pages HTML de la racine et les cinq de `en/`, où ils sont identiques |

### Version anglaise

Les deux versions partagent les styles, les scripts, les images et `data/projets.js`. Seuls les textes sont doublés :

| Texte français | Texte anglais |
|---|---|
| `index.html`, `projets.html`, `projet.html` | `en/index.html`, `en/projects.html`, `en/project.html` |
| `experiences.html`, `bilan.html` | `en/experience.html`, `en/review.html` |
| `data/projets.js` | `data/projets.en.js` |
| `TEXTES.fr` dans `assets/js/textes.js` | `TEXTES.en`, dans le même fichier |

Toute modification d'un texte français est à reporter en anglais. Un projet sans traduction s'affiche en français, et le script de vérification le signale.

### Ajouter un projet

1. Créer le dossier `assets/projets/<id>/` et y déposer les fichiers. L'`id` est court, en minuscules, sans accent ni espace.
2. Préparer le visuel à partir d'une capture d'écran :

   ```bash
   pip install pillow
   python outils/vignettes.py <id> capture.png
   ```

   Le script recadre la capture et crée `visuel.webp` (960 x 600) et `visuel-480.webp` (480 x 300). Le navigateur choisit la bonne taille.
3. Ajouter un bloc à la fin de la liste dans `data/projets.js`. Le mode d'emploi est en haut du fichier. Le champ `type` vaut `Projet`, `Projet universitaire` ou `Concours` : c'est l'étiquette affichée sur l'image.
4. Traduire ses textes dans `data/projets.en.js`.
5. Ajouter ses deux adresses, française et anglaise, dans `sitemap.xml`.
6. Lancer les deux commandes de la partie « Vérifier et publier ».

## Vérifier et publier

```bash
python outils/versions.py
python outils/verifier.py
```

Le premier script met à jour le numéro placé derrière l'adresse des styles, des scripts et des données (`styles.css?v=...`). Le navigateur recharge ainsi un fichier dès qu'il a changé, au lieu d'afficher la nouvelle page avec d'anciens styles.

Le second signale les numéros de version dépassés, les liens cassés, les fichiers manquants ou inutilisés, les types inconnus, les traductions manquantes et les projets absents du plan du site. Il ne demande aucune installation.

Le travail se fait sur la branche `develop`. Fusionner `develop` dans `main` et pousser `main` met le site en ligne.

## Conventions

- Noms de fichiers en minuscules, sans accent ni espace, avec des tirets : `note-prevision.pdf`.
- Fichiers en UTF-8, indentés de 2 espaces (4 en Python). `.editorconfig` règle l'éditeur automatiquement.
- Messages de commit en français, au présent : « Ajoute le projet X ».
