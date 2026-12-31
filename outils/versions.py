"""Met à jour le numéro de version des styles et des scripts dans toutes les pages.

Utilisation, après une modification de assets/css, assets/js ou data :  python outils/versions.py

Le navigateur garde ces fichiers en mémoire. Sans numéro, un visiteur peut recevoir une page
récente avec une ancienne feuille de style, et donc une mise en page cassée. Le numéro dépend
du contenu du fichier : il ne change que si le fichier change.
"""
import hashlib
import re
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
ADRESSE = re.compile(r'((?:href|src)="(?:\.\./|/)?)((?:assets/css|assets/js|data)/[\w.-]+\.(?:css|js))(?:\?v=\w+)?"')


def numero(chemin):
    """Huit caractères tirés du contenu, identiques sous Windows et Linux."""
    contenu = (RACINE / chemin).read_bytes().replace(b"\r\n", b"\n")
    return hashlib.sha256(contenu).hexdigest()[:8]


def avec_versions(html):
    """Le texte de la page, avec les numéros à jour. Un fichier introuvable est laissé tel quel."""
    def remplacer(m):
        if not (RACINE / m[2]).is_file():
            return m[0]
        return f'{m[1]}{m[2]}?v={numero(m[2])}"'
    return ADRESSE.sub(remplacer, html)


if __name__ == "__main__":
    modifiees = 0
    for page in [*RACINE.glob("*.html"), *RACINE.glob("en/*.html")]:
        ancien = page.read_bytes()
        nouveau = avec_versions(ancien.decode("utf-8")).encode("utf-8")
        if nouveau != ancien:
            page.write_bytes(nouveau)
            modifiees += 1
    print(f"{modifiees} page(s) mise(s) à jour.")
