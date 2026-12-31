"""Contrôle le site avant une mise en ligne.

Utilisation, depuis n'importe quel dossier :  python outils/verifier.py
Aucune dépendance. Code de sortie 1 si un problème est trouvé.
"""
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlparse

from versions import avec_versions

RACINE = Path(__file__).resolve().parent.parent
SITE = "https://nathaelbenoit.github.io/"
TYPES = ("Projet", "Projet universitaire", "Concours")
erreurs, avertissements = [], []


def lire(chemin):
    return (RACINE / chemin).read_text(encoding="utf-8")


def existe(chemin):
    """Vrai si le fichier existe avec la même casse : GitHub Pages distingue A et a, pas Windows."""
    dossier = RACINE
    for partie in Path(chemin).parts:
        if partie == "..":
            dossier = dossier.parent
        elif not dossier.is_dir() or partie not in {f.name for f in dossier.iterdir()}:
            return False
        else:
            dossier = dossier / partie
    return dossier.is_file()


# 1. Projets : identifiants, types, fichiers, visuels et apprentissages critiques
source = lire("data/projets.js")
blocs = re.split(r"^  \{\n(?=    id: ')", source.split("const COMPETENCES")[0], flags=re.M)[1:]
libelles = set(re.findall(r"^  '(AC[^']+)':", source, flags=re.M))
ids, utilises = [], set()
for bloc in blocs:
    pid = re.match(r"    id: '([^']+)'", bloc).group(1)
    if pid in ids:
        erreurs.append(f"projet « {pid} » : identifiant en double")
    ids.append(pid)
    genre = re.search(r"^    type: '([^']*)'", bloc, flags=re.M)
    if not genre or genre.group(1) not in TYPES:
        erreurs.append(f"projet « {pid} » : type absent ou inconnu, attendu {' / '.join(TYPES)}")
    visuel = re.search(r"^    image: '([^']+)'", bloc, flags=re.M)
    if not visuel:
        avertissements.append(f"projet « {pid} » : pas d'image, un dossard numéroté est affiché")
    else:
        petite = f"assets/projets/{pid}/{visuel.group(1).replace('.webp', '-480.webp')}"
        utilises.add(petite)
        if not existe(petite):
            erreurs.append(f"projet « {pid} » : petite image absente, lancer outils/vignettes.py")
    for fichier in re.findall(r"(?:image|fichier|affiche): '([^']+)'", bloc):
        if fichier.startswith("https://"):
            continue
        chemin = f"assets/projets/{pid}/{fichier}"
        utilises.add(chemin)
        if not existe(chemin):
            erreurs.append(f"projet « {pid} » : fichier introuvable, {chemin}")
    for code in re.findall(r"'(AC\d[^']+)'", bloc):
        if code not in libelles:
            erreurs.append(f"projet « {pid} » : apprentissage critique inconnu, {code}")

# Traduction anglaise : un texte absent s'affiche en français, c'est donc un simple avertissement
traduction = lire("data/projets.en.js")
blocs_en = dict(re.findall(r"^  '([a-z0-9-]+)': \{\n(.*?)^  \}", traduction, flags=re.M | re.S))
for pid, bloc in zip(ids, blocs):
    if pid not in blocs_en:
        avertissements.append(f"projet « {pid} » : pas encore traduit dans data/projets.en.js")
        continue
    attendus = len(re.findall(r"\{ type: '", bloc))
    titres = re.search(r"^    documents: \[(.*?)\]", blocs_en[pid], flags=re.M | re.S)
    if len(re.findall(r"'[^']+'", titres.group(1) if titres else "")) != attendus:
        erreurs.append(f"projet « {pid} » : {attendus} titre(s) de document attendu(s) dans data/projets.en.js")
for pid in blocs_en.keys() - set(ids):
    erreurs.append(f"data/projets.en.js : projet inconnu, {pid}")
for code in sorted(libelles - set(re.findall(r"^  '(AC[^']+)':", traduction, flags=re.M))):
    avertissements.append(f"apprentissage critique {code} : pas encore traduit dans data/projets.en.js")

# 2. Pages : liens, images, scripts, ancres et fiches projet
pages = [p for dossier in (RACINE, RACINE / "en", RACINE / "pages") for p in sorted(dossier.glob("*.html"))]
for page in pages:
    nom = page.relative_to(RACINE).as_posix()
    html = page.read_text(encoding="utf-8")
    if avec_versions(html) != html:
        erreurs.append(f"{nom} : styles ou scripts modifiés, lancer outils/versions.py")
    cibles = re.findall(r'(?:href|src)="([^"]+)"', html) + re.findall(r'content="0; url=([^"]+)"', html)
    cibles += [c for c in re.findall(r'content="(https://[^"]+)"', html) if c.startswith(SITE)]
    for cible in cibles:
        adresse = urlparse(cible.replace(SITE, "/", 1))
        if adresse.scheme:  # site externe, mailto:, tel:
            continue
        chemin = unquote(adresse.path)
        if not chemin:
            chemin = nom
        elif chemin.startswith("/"):
            chemin = chemin.lstrip("/")
            if not chemin or chemin.endswith("/"):  # adresse d'un dossier : sa page index
                chemin += "index.html"
        else:
            chemin = (page.parent / chemin).resolve().relative_to(RACINE).as_posix()
        utilises.add(chemin)
        if not existe(chemin):
            erreurs.append(f"{nom} : lien cassé, {cible}")
        elif adresse.fragment and f'id="{adresse.fragment}"' not in lire(chemin):
            erreurs.append(f"{nom} : ancre introuvable, {cible}")
        elif chemin in ("projet.html", "en/project.html") and adresse.query.startswith("id=") and adresse.query[3:] not in ids:
            erreurs.append(f"{nom} : projet inconnu, {cible}")

# 3. Feuille de style : polices et images
for cible in re.findall(r"url\('([^']+)'\)", lire("assets/css/styles.css")):
    chemin = (RACINE / "assets/css" / cible).resolve().relative_to(RACINE).as_posix()
    utilises.add(chemin)
    if not existe(chemin):
        erreurs.append(f"styles.css : fichier introuvable, {cible}")

# 4. Fichiers de assets/ que rien n'utilise
for fichier in sorted((RACINE / "assets").rglob("*")):
    chemin = fichier.relative_to(RACINE).as_posix()
    if fichier.is_file() and chemin not in utilises and fichier.name != "OFL.txt":
        erreurs.append(f"fichier inutilisé, {chemin}")

# 5. Plan du site
plan = lire("sitemap.xml")
for pid in ids:
    for page in ("projet.html", "en/project.html"):
        if f"/{page}?id={pid}<" not in plan:
            erreurs.append(f"sitemap.xml : adresse absente, {page}?id={pid}")

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
print(f"{len(pages)} pages et {len(ids)} projets contrôlés.")
for avertissement in avertissements:
    print(f"  À noter : {avertissement}")
if erreurs:
    print(f"{len(erreurs)} problème(s) :")
    print("\n".join(f"  - {e}" for e in erreurs))
    sys.exit(1)
print("Aucun problème.")
