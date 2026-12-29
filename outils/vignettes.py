"""Prépare les visuels des projets dans les deux tailles utilisées par le site.

Utilisation :
  python outils/vignettes.py                        crée les visuel-480.webp absents
  python outils/vignettes.py <id> <image>           crée les deux visuels d'un projet à partir
                                                    d'une capture (PNG, JPEG ou WebP)
Dépendance : pip install pillow
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
PROJETS = Path(__file__).resolve().parent.parent / "assets" / "projets"


def enregistrer(image, chemin, qualite):
    image.save(chemin, quality=qualite, method=6)
    print(f"créé : {chemin.relative_to(PROJETS.parent.parent).as_posix()}")


if len(sys.argv) == 3:
    identifiant, source = sys.argv[1:]
    dossier = PROJETS / identifiant
    if not dossier.is_dir():
        sys.exit(f"Dossier introuvable : assets/projets/{identifiant}/")
    with Image.open(source) as image:
        # Recadre au format 16:10 en gardant le haut de l'image
        visuel = ImageOps.fit(image.convert("RGB"), (960, 600), Image.LANCZOS, centering=(0.5, 0))
    enregistrer(visuel, dossier / "visuel.webp", 84)
    (dossier / "visuel-480.webp").unlink(missing_ok=True)  # à refaire à partir du nouveau visuel
elif len(sys.argv) != 1:
    sys.exit(__doc__)

for grande in sorted(PROJETS.glob("*/visuel.webp")):
    petite = grande.with_name("visuel-480.webp")
    if not petite.exists():
        with Image.open(grande) as image:
            enregistrer(image.convert("RGB").resize((480, 300), Image.LANCZOS), petite, 80)
