/* Fiche d'un projet, choisie par l'adresse : projet.html?id=... ou en/project.html?id=... */
(() => {
  const T = TEXTES;
  const page = document.querySelector('#contenu');
  const id = new URLSearchParams(location.search).get('id');
  const rang = PROJETS.findIndex(p => p.id === id);

  if (rang < 0) {
    document.title = `${T.introuvable} | Nathaël Benoit`;
    page.innerHTML = `<div class="cadre section pile">
      <h1>${T.introuvableTitre}</h1>
      <p class="chapo">${T.introuvableTexte}</p>
      <p><a class="bouton" href="${T.pageProjets}">${T.voirTous}</a></p></div>`;
    return;
  }

  const p = PROJETS[rang];
  const e = echapper;
  const url = f => e(encodeURI(cheminProjet(p, f)));
  document.title = `${p.titre} | Nathaël Benoit`;
  document.querySelector('meta[name="description"]').content = p.resume;

  // Adresse de référence et versions linguistiques, pour les moteurs de recherche
  const site = 'https://nathaelbenoit.github.io/';
  const adresses = { fr: `${site}projet.html?id=${p.id}`, en: `${site}en/project.html?id=${p.id}` };
  const declarer = attributs => document.head.append(Object.assign(document.createElement('link'), attributs));
  declarer({ rel: 'canonical', href: adresses[LANGUE] });
  Object.entries(adresses).forEach(([hreflang, href]) => declarer({ rel: 'alternate', hreflang, href }));

  const note = p.noteDocuments || T.noteDocuments; // langue des documents, sur les pages anglaises
  const lienExterne = p.documents.find(d => d.type === 'lien');
  const paragraphes = liste => liste.map(t => `<p>${e(t)}</p>`).join('');

  const rendreDocument = (d, i) => {
    const titre = `<h3>${e(d.titre)}${d.taille ? ` <span class="discret">${T.formats[d.type]}, ${e(T.taille(d.taille))}</span>` : ''}</h3>`;
    if (d.type === 'video') {
      return `<div class="document"><div class="document-tete">${titre}</div>
        <video controls preload="none" playsinline aria-label="${e(d.titre)}"${d.affiche ? ` poster="${url(d.affiche)}"` : ''} src="${url(d.fichier)}"></video></div>`;
    }
    if (d.type === 'pdf') {
      return `<div class="document"><div class="document-tete">${titre}<div class="boutons">
        <button type="button" class="bouton bouton-contour" data-lire="${url(d.fichier)}" data-titre="${e(d.titre)}" aria-expanded="false" aria-controls="doc-${i}">${T.lire}</button>
        <a class="bouton bouton-contour" href="${url(d.fichier)}" target="_blank" rel="noopener">${T.ouvrir}<span class="lecteur-seul">${e(T.ouvrirDetail(d.titre))}</span></a>
        </div></div><div id="doc-${i}" hidden></div></div>`;
    }
    return `<div class="document"><div class="document-tete">${titre}
      <a class="bouton bouton-contour" href="${url(d.fichier)}" download="${e(`${p.id}-${d.fichier}`)}">${T.telecharger}<span class="lecteur-seul">${e(T.telechargerDetail(d.titre))}</span></a></div></div>`;
  };

  const voisin = (v, texte, classe) => v
    ? `<a class="${classe}" href="${lienProjet(v)}"><span>${texte}</span><strong>${e(v.titre)}</strong></a>` : '';

  page.innerHTML = `<div class="cadre">
    <header class="page-entete">
      <p class="retour"><a href="${T.pageProjets}">${T.tous}</a></p>
      <h1>${e(p.titre)}</h1>
      <p class="chapo">${e(p.resume)}</p>
      ${lienExterne ? `<p class="boutons espace"><a class="bouton" href="${e(lienExterne.fichier)}" target="_blank" rel="noopener">${e(lienExterne.titre)}<span class="lecteur-seul">${T.nouvelOnglet}</span></a></p>` : ''}
    </header>
    <article class="fiche">
      <figure class="fiche-visuel">${p.image
        ? `<img src="${url(p.image)}" alt="${e(p.alt || '')}" width="960" height="600">`
        : dossard(rang + 1, p.outils[0])}${etiquettes(p)}</figure>
      <div class="fiche-texte">
        <section><h2>${T.besoin}</h2><p>${e(p.contexte)}</p></section>
        <section><h2>${T.demarche}</h2>${paragraphes(p.demarche)}</section>
        ${p.resultat ? `<section class="fiche-resultat"><h2>${T.resultat}</h2><p>${e(p.resultat)}</p></section>` : ''}
        <section><h2>${T.acquis}</h2><p>${e(p.acquis)}</p></section>
        <section><h2>${T.documents}</h2>${note ? `<p class="discret note-documents">${e(note)}</p>` : ''}${p.documents.filter(d => d.type !== 'lien').map(rendreDocument).join('')}</section>
        ${p.ac.length ? `<section><h2>${T.apprentissages}</h2><ul class="liste-ac">${p.ac.map(c => `<li><span class="code">${e(c)}</span><span>${e(APPRENTISSAGES[c] || '')}</span></li>`).join('')}</ul></section>` : ''}
      </div>
      <dl class="fiche-infos">
        <div><dt>${T.date}</dt><dd>${e(p.date)}</dd></div>
        <div><dt>${T.cadre}</dt><dd>${T.cadreValeur(p.annee)}</dd></div>
        <div><dt>${T.outils}</dt><dd>${e(p.outils.join(', '))}</dd></div>
        <div><dt>${T.equipe}</dt><dd>${p.equipe.length ? `Nathaël Benoit, ${e(p.equipe.join(', '))}` : T.individuel}</dd></div>
      </dl>
    </article>
    <nav class="voisins" aria-label="${T.autres}">
      ${voisin(PROJETS[rang - 1], T.precedent, 'precedent')}
      ${voisin(PROJETS[rang + 1], T.suivant, 'suivant')}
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
    bouton.textContent = zone.hidden ? T.lire : T.refermer;
  });
})();
