/* Comportements communs à toutes les pages : thème, langue, menu mobile, année du pied de page.
   Les textes affichés sont dans textes.js. */

// Protège le texte inséré dans la page et ajoute les espaces insécables du français
const echapper = texte => String(texte)
  .replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  .replace(/ (?=[?!:;»])/g, '\u00a0').replace(/« /g, '«\u00a0');

// Adresse d'un fichier de projet : chaque projet a son dossier dans assets/projets/
const cheminProjet = (projet, fichier) => `${RACINE}assets/projets/${projet.id}/${fichier}`;

// Adresse de la fiche d'un projet, dans la langue de la page
const lienProjet = p => `${TEXTES.pageProjet}?id=${encodeURIComponent(p.id)}`;

// Vignette d'un projet, en deux tailles : le navigateur choisit selon la place disponible
const vignette = p => {
  const grande = cheminProjet(p, p.image);
  return `<img src="${grande}" srcset="${grande.replace('.webp', '-480.webp')} 480w, ${grande} 960w" sizes="(max-width: 40em) 92vw, (max-width: 60em) 46vw, 380px" alt="" width="960" height="600" loading="lazy">`;
};

// Étiquettes posées en haut à gauche de l'image : type du projet, puis distinction éventuelle
const etiquettes = p => `<p class="etiquettes"><span class="etiquette">${echapper(TEXTES.types[p.type] || p.type)}</span>${
  p.badge ? `<span class="maillot">${echapper(p.badge)}</span>` : ''}</p>`;

// Dossard numéroté, affiché pour les projets sans image
const dossard = (numero, outil) =>
  `<div class="dossard" aria-hidden="true"><div class="dossard-fond"><span class="dossard-numero">${numero}</span><span class="dossard-outil">${echapper(outil)}</span></div></div>`;

(() => {
  const racine = document.documentElement;
  const boutonTheme = document.querySelector('.bouton-theme');
  const nommerTheme = () => {
    boutonTheme.setAttribute('aria-label',
      racine.dataset.theme === 'dark' ? TEXTES.themeClair : TEXTES.themeSombre);
    // Couleur de la barre du navigateur sur téléphone
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(racine).getPropertyValue('--fond').trim();
  };

  nommerTheme();
  boutonTheme.addEventListener('click', () => {
    racine.dataset.theme = racine.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', racine.dataset.theme); } catch { /* stockage bloqué : le choix vaut pour la page */ }
    nommerTheme();
  });

  // Le changement de langue garde le projet ouvert ou les filtres en cours
  const boutonLangue = document.querySelector('.bouton-langue');
  const adresseLangue = boutonLangue.getAttribute('href');
  const suivreAdresse = () => boutonLangue.setAttribute('href', adresseLangue + location.search);
  suivreAdresse();
  ['pointerenter', 'pointerdown', 'focus', 'click'].forEach(ev => boutonLangue.addEventListener(ev, suivreAdresse));

  const boutonMenu = document.querySelector('.bouton-menu');
  const menu = document.querySelector('.menu');
  const ouvrirMenu = ouvert => {
    menu.classList.toggle('ouvert', ouvert);
    boutonMenu.setAttribute('aria-expanded', ouvert);
  };
  boutonMenu.addEventListener('click', () => ouvrirMenu(!menu.classList.contains('ouvert')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) ouvrirMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('ouvert')) { ouvrirMenu(false); boutonMenu.focus(); }
  });

  document.querySelectorAll('[data-annee]').forEach(e => { e.textContent = new Date().getFullYear(); });
})();
