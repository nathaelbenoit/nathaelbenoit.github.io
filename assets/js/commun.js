/* Comportements communs à toutes les pages : thème, menu mobile, année du pied de page. */

// Protège le texte inséré dans la page et ajoute les espaces insécables du français
const echapper = texte => String(texte)
  .replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  .replace(/ (?=[?!:;»])/g, '\u00a0').replace(/« /g, '«\u00a0');

// Adresse d'un fichier de projet : chaque projet a son dossier dans assets/projets/
const cheminProjet = (projet, fichier) => `assets/projets/${projet.id}/${fichier}`;

// Étiquettes posées en haut à gauche de l'image : type du projet, puis distinction éventuelle
const etiquettes = p => `<p class="etiquettes"><span class="etiquette">${echapper(p.type)}</span>${
  p.badge ? `<span class="maillot">${echapper(p.badge)}</span>` : ''}</p>`;

// Dossard numéroté, affiché pour les projets sans image
const dossard = (numero, outil) =>
  `<div class="dossard" aria-hidden="true"><div class="dossard-fond"><span class="dossard-numero">${numero}</span><span class="dossard-outil">${echapper(outil)}</span></div></div>`;

(() => {
  const racine = document.documentElement;
  const boutonTheme = document.querySelector('.bouton-theme');
  const nommerTheme = () => boutonTheme.setAttribute('aria-label',
    racine.dataset.theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre');

  nommerTheme();
  boutonTheme.addEventListener('click', () => {
    racine.dataset.theme = racine.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', racine.dataset.theme); } catch { /* stockage bloqué : le choix vaut pour la page */ }
    nommerTheme();
  });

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
