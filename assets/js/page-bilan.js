/* Tableau des apprentissages critiques, déduit des projets de data/projets.js */
(() => {
  const zone = document.querySelector('[data-competences]');
  zone.innerHTML = Object.entries(COMPETENCES).map(([numero, nom]) => {
    const codes = Object.keys(APPRENTISSAGES).filter(c => c[3] === numero);
    const lignes = codes.map(c => {
      const projets = PROJETS.filter(p => p.ac.includes(c));
      if (!projets.length) return '';
      return `<tr><th scope="row" class="code">${c}</th><td>${echapper(APPRENTISSAGES[c])}</td><td>${projets
        .map(p => `<a href="projet.html?id=${encodeURIComponent(p.id)}">${echapper(p.titre)}</a>`).join('<br>')}</td></tr>`;
    }).join('');
    return `<section class="bloc-competence"><h3>Compétence ${numero} : ${echapper(nom.toLowerCase())}</h3>
      <table class="tableau"><thead><tr><th scope="col">Code</th><th scope="col">Apprentissage critique</th><th scope="col">Projets</th></tr></thead>
      <tbody>${lignes}</tbody></table></section>`;
  }).join('');
})();
