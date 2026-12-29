# Portfolio de Nathaël Benoit

Site en ligne : https://nathaelbenoit.github.io

HTML, CSS et JavaScript, sans étape de compilation. Un `git push` sur `main` met le site à jour.

## Mettre le site à jour

| Je veux... | Je modifie... |
|---|---|
| Ajouter un projet | `data/projets.js` : copier un bloc à la fin de la liste (mode d'emploi en haut du fichier) |
| Ajouter une période d'alternance | `experiences.html` : copier un `<li>` en haut de la liste `periodes` |
| Changer les projets phares, l'objectif ou le parcours | `index.html` |
| Remplacer le CV | Déposer le PDF dans `images/`, puis changer le lien « CV » dans `index.html` |
| Remplacer la photo | `images/profil.png` (carrée, 500 px ou plus) |
| Changer les couleurs | Les variables en haut de `styles/styles.css` |

Après l'ajout d'un projet, ajouter aussi son adresse dans `sitemap.xml`.

Les visuels des projets font 960 x 600 pixels, au format WebP, dans `images/projets/`. Sans visuel, un dossard numéroté s'affiche.

## Voir le site en local

```bash
python -m http.server 8000
```

Puis ouvrir http://localhost:8000

## Organisation

- `index.html` : accueil
- `projets.html` : catalogue avec filtres
- `projet.html?id=...` : fiche d'un projet
- `experiences.html` : alternance et stages
- `bilan.html` : bilan et apprentissages critiques
- `pages/` : redirections depuis les anciennes adresses
- `projets/` : documents, vidéos et fichiers à télécharger
- `fonts/` : police Barlow (licence OFL)
