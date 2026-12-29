/* Fiche d'un projet, choisie par l'adresse : projet.html?id=... */
(() => {
  const page = document.querySelector('#contenu');
  const id = new URLSearchParams(location.search).get('id');
  const rang = PROJETS.findIndex(p => p.id === id);

  if (rang < 0) {
    document.title = 'Projet introuvable | Nathaël Benoit';
    page.innerHTML = `<div class="cadre section pile">
      <h1>Ce projet n’existe pas</h1>
      <p class="chapo">L’adresse est peut-être incomplète. Tous les projets sont dans le catalogue.</p>
      <p><a class="bouton" href="projets.html">Voir tous les projets</a></p></div>`;
    return;
  }

  const p = PROJETS[rang];
  const e = echapper;
  const url = f => e(encodeURI(cheminProjet(p, f)));
  document.title = `${p.titre} | Nathaël Benoit`;
  document.querySelector('meta[name="description"]').content = p.resume;
  const canonique = document.createElement('link');
  canonique.rel = 'canonical';
  canonique.href = `https://nathaelbenoit.github.io/projet.html?id=${encodeURIComponent(p.id)}`;
  document.head.append(canonique);

  const lienExterne = p.documents.find(d => d.type === 'lien');
  const paragraphes = liste => liste.map(t => `<p>${e(t)}</p>`).join('');

  const rendreDocument = (d, i) => {
    const titre = `<h3>${e(d.titre)}${d.taille ? ` <span class="discret">${{ pdf: 'PDF', video: 'Vidéo', fichiers: 'Fichier' }[d.type]}, ${e(d.taille)}</span>` : ''}</h3>`;
    if (d.type === 'video') {
      return `<div class="document"><div class="document-tete">${titre}</div>
        <video controls preload="none" playsinline aria-label="${e(d.titre)}"${d.affiche ? ` poster="${url(d.affiche)}"` : ''} src="${url(d.fichier)}"></video></div>`;
    }
    if (d.type === 'pdf') {
      return `<div class="document"><div class="document-tete">${titre}<div class="boutons">
        <button type="button" class="bouton bouton-contour" data-lire="${url(d.fichier)}" data-titre="${e(d.titre)}" aria-expanded="false" aria-controls="doc-${i}">Lire ici</button>
        <a class="bouton bouton-contour" href="${url(d.fichier)}" target="_blank" rel="noopener">Ouvrir<span class="lecteur-seul"> « ${e(d.titre)} » dans un nouvel onglet</span></a>
        </div></div><div id="doc-${i}" hidden></div></div>`;
    }
    return `<div class="document"><div class="document-tete">${titre}
      <a class="bouton bouton-contour" href="${url(d.fichier)}" download="${e(`${p.id}-${d.fichier}`)}">Télécharger<span class="lecteur-seul"> « ${e(d.titre)} »</span></a></div></div>`;
  };

  const voisin = (v, texte, classe) => v
    ? `<a class="${classe}" href="projet.html?id=${encodeURIComponent(v.id)}"><span>${texte}</span><strong>${e(v.titre)}</strong></a>` : '';

  page.innerHTML = `<div class="cadre">
    <header class="page-entete">
      <p class="retour"><a href="projets.html">Tous les projets</a></p>
      ${p.badge ? `<span class="maillot">${e(p.badge)}</span>` : ''}
      <h1>${e(p.titre)}</h1>
      <p class="chapo">${e(p.resume)}</p>
      ${lienExterne ? `<p class="boutons" style="margin-top:1.4rem"><a class="bouton" href="${e(lienExterne.fichier)}" target="_blank" rel="noopener">${e(lienExterne.titre)}<span class="lecteur-seul"> (nouvel onglet)</span></a></p>` : ''}
    </header>
    <article class="fiche">
      ${p.image ? `<figure class="fiche-visuel"><img src="${url(p.image)}" alt="${e(p.alt || '')}" width="960" height="600"></figure>` : ''}
      <div class="fiche-texte">
        <section><h2>Le besoin</h2><p>${e(p.contexte)}</p></section>
        <section><h2>La démarche</h2>${paragraphes(p.demarche)}</section>
        ${p.resultat ? `<section class="fiche-resultat"><h2>Le résultat</h2><p>${e(p.resultat)}</p></section>` : ''}
        <section><h2>Ce que j’en retiens</h2><p>${e(p.acquis)}</p></section>
        <section><h2>Documents</h2>${p.documents.filter(d => d.type !== 'lien').map(rendreDocument).join('')}</section>
        ${p.ac.length ? `<section><h2>Apprentissages critiques</h2><ul class="liste-ac">${p.ac.map(c => `<li><span class="code">${e(c)}</span><span>${e(APPRENTISSAGES[c] || '')}</span></li>`).join('')}</ul></section>` : ''}
      </div>
      <dl class="fiche-infos">
        <div><dt>Date</dt><dd>${e(p.date)}</dd></div>
        <div><dt>Cadre</dt><dd>BUT Science des données, année ${p.annee}</dd></div>
        <div><dt>Outils</dt><dd>${e(p.outils.join(', '))}</dd></div>
        <div><dt>Équipe</dt><dd>${p.equipe.length ? `Nathaël Benoit, ${e(p.equipe.join(', '))}` : 'Projet individuel'}</dd></div>
      </dl>
    </article>
    <nav class="voisins" aria-label="Autres projets">
      ${voisin(PROJETS[rang - 1], 'Projet précédent', 'precedent')}
      ${voisin(PROJETS[rang + 1], 'Projet suivant', 'suivant')}
    </nav></div>`;

  // Le PDF n'est chargé qu'à la demande
  page.addEventListener('click', ev => {
    const bouton = ev.target.closest('[data-lire]');
    if (!bouton) return;
    const zone = document.getElementById(bouton.getAttribute('aria-controls'));
    if (!zone.firstChild) {
      const cadre = document.createElement('iframe');
      cadre.src = bouton.dataset.lire;
      cadre.title = bouton.dataset.titre;
      zone.append(cadre);
    }
    zone.hidden = !zone.hidden;
    bouton.setAttribute('aria-expanded', !zone.hidden);
    bouton.textContent = zone.hidden ? 'Lire ici' : 'Refermer';
  });
})();
