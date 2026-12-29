/* Catalogue : filtres par année, outil et texte. Les filtres sont conservés dans l'adresse. */
(() => {
  const formulaire = document.querySelector('.filtres');
  const grille = document.querySelector('.grille');
  const compteur = document.querySelector('[data-compteur]');
  const effacer = document.querySelector('[data-effacer]');
  const vide = document.querySelector('.vide');
  const vide3 = document.querySelector('[data-vide-but3]');
  const videAutre = document.querySelector('[data-vide-autre]');
  const { annee, outil, q } = formulaire.elements;

  const simplifier = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");

  // Liste des outils, du plus utilisé au moins utilisé
  const usages = {};
  PROJETS.forEach(p => p.outils.forEach(o => { usages[o] = (usages[o] || 0) + 1; }));
  Object.keys(usages)
    .sort((a, b) => usages[b] - usages[a] || a.localeCompare(b, 'fr'))
    .forEach(o => outil.add(new Option(`${o} (${usages[o]})`, o)));

  // Du plus récent au plus ancien ; le numéro du dossard suit l'ordre chronologique
  const cartes = PROJETS.map((p, i) => {
    const li = document.createElement('li');
    li.className = 'carte';
    li.innerHTML = `
      <div class="carte-visuel">${p.image
        ? `<img src="${echapper(cheminProjet(p, p.image))}" alt="" width="960" height="600" loading="lazy">`
        : dossard(i + 1, p.outils[0])}</div>
      ${p.badge ? `<span class="maillot">${echapper(p.badge)}</span>` : ''}
      <h3><a href="projet.html?id=${encodeURIComponent(p.id)}">${echapper(p.titre)}</a></h3>
      <p>${echapper(p.resume)}</p>
      <p class="carte-infos">BUT ${p.annee}, ${echapper(p.date.toLowerCase())}<br>${echapper(p.outils.join(', '))}</p>`;
    const texte = simplifier([p.titre, p.resume, p.contexte, p.demarche.join(' '), p.outils.join(' '), p.date].join(' '));
    return { p, li, texte };
  }).reverse();
  grille.append(...cartes.map(c => c.li));

  function filtrer() {
    const mots = simplifier(q.value).split(/\s+/).filter(Boolean);
    let n = 0;
    cartes.forEach(({ p, li, texte }) => {
      const visible = (!annee.value || String(p.annee) === annee.value)
        && (!outil.value || p.outils.includes(outil.value))
        && mots.every(m => texte.includes(m));
      li.hidden = !visible;
      if (visible) n++;
    });
    const actif = Boolean(annee.value || outil.value || q.value.trim());
    compteur.textContent = n === 0 ? 'Aucun projet' : `${n} projet${n > 1 ? 's' : ''}`;
    effacer.hidden = !actif;
    vide.hidden = n > 0;
    const attente = annee.value === '3' && !PROJETS.some(p => p.annee === 3);
    vide3.hidden = !attente;
    videAutre.hidden = attente;

    const params = new URLSearchParams();
    if (annee.value) params.set('annee', annee.value);
    if (outil.value) params.set('outil', outil.value);
    if (q.value.trim()) params.set('q', q.value.trim());
    const adresse = location.pathname + (params.size ? `?${params}` : '');
    try { history.replaceState(null, '', adresse); } catch { /* page ouverte sans serveur */ }
  }

  // État initial lu dans l'adresse
  const depart = new URLSearchParams(location.search);
  if (['1', '2', '3'].includes(depart.get('annee'))) annee.value = depart.get('annee');
  if (usages[depart.get('outil')]) outil.value = depart.get('outil');
  q.value = depart.get('q') || '';

  formulaire.addEventListener('input', filtrer);
  formulaire.addEventListener('submit', e => e.preventDefault());
  effacer.addEventListener('click', () => {
    const toutes = formulaire.querySelector('input[name="annee"]');
    toutes.checked = true; outil.value = ''; q.value = '';
    filtrer();
    toutes.focus();
  });
  filtrer();
})();
