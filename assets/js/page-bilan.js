/* Tableau des apprentissages critiques, déduit des projets de data/projets.js */
(() => {
  const zone = document.querySelector('[data-competences]');
  // Compétences dépliées sur grand écran, repliées sur téléphone où la page serait très longue
  const ouvert = matchMedia('(min-width: 47.5em)').matches ? ' open' : '';
  zone.innerHTML = Object.entries(COMPETENCES).map(([numero, nom]) => {
    const codes = Object.keys(APPRENTISSAGES).filter(c => c[3] === numero);
    const lignes = codes.map(c => {
      const projets = PROJETS.filter(p => p.ac.includes(c));
      if (!projets.length) return '';
      return `<tr><th scope="row" class="code">${c}</th><td>${echapper(APPRENTISSAGES[c])}</td><td>${projets
        .map(p => `<a href="projet.html?id=${encodeURIComponent(p.id)}">${echapper(p.titre)}</a>`).join('<br>')}</td></tr>`;
    }).join('');
    return `<details class="bloc-competence"${ouvert}><summary><h3>Compétence ${numero}\u00a0: ${echapper(nom.toLowerCase())}</h3></summary>
      <table class="tableau"><thead><tr><th scope="col">Code</th><th scope="col">Apprentissage critique</th><th scope="col">Projets</th></tr></thead>
      <tbody>${lignes}</tbody></table></details>`;
  }).join('');
})();
