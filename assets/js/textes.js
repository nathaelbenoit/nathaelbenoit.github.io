/* Textes de l'interface dans les deux langues. La langue vient de <html lang="..."> :
   les pages de la racine sont en français, celles du dossier en/ en anglais. */
const LANGUE = document.documentElement.lang === 'en' ? 'en' : 'fr';

// Chemin vers la racine du site : les pages anglaises sont un dossier plus bas
const RACINE = LANGUE === 'en' ? '../' : '';

const TEXTES = {
  fr: {
    pageProjets: 'projets.html',
    pageProjet: 'projet.html',
    themeClair: 'Passer au thème clair',
    themeSombre: 'Passer au thème sombre',
    types: { 'Projet': 'Projet', 'Projet universitaire': 'Projet universitaire', 'Concours': 'Concours' },
    taille: t => t,
    // Catalogue
    annee: p => `BUT ${p.annee}, ${p.date.toLowerCase()}`,
    compteur: n => (n === 0 ? 'Aucun projet' : `${n} projet${n > 1 ? 's' : ''}`),
    // Fiche projet
    introuvable: 'Projet introuvable',
    introuvableTitre: 'Ce projet n’existe pas',
    introuvableTexte: 'L’adresse est peut-être incomplète. Tous les projets sont dans le catalogue.',
    voirTous: 'Voir tous les projets',
    tous: 'Tous les projets',
    formats: { pdf: 'PDF', video: 'Vidéo', fichiers: 'Fichier' },
    lire: 'Lire ici',
    refermer: 'Refermer',
    ouvrir: 'Ouvrir',
    ouvrirDetail: titre => ` « ${titre} » dans un nouvel onglet`,
    telecharger: 'Télécharger',
    telechargerDetail: titre => ` « ${titre} »`,
    nouvelOnglet: ' (nouvel onglet)',
    besoin: 'Le besoin',
    demarche: 'La démarche',
    resultat: 'Le résultat',
    acquis: 'Ce que j’en retiens',
    documents: 'Documents',
    noteDocuments: '',
    apprentissages: 'Apprentissages critiques',
    date: 'Date',
    cadre: 'Cadre',
    cadreValeur: annee => `BUT Science des données, année ${annee}`,
    outils: 'Outils',
    equipe: 'Équipe',
    individuel: 'Projet individuel',
    autres: 'Autres projets',
    precedent: 'Projet précédent',
    suivant: 'Projet suivant',
    // Bilan
    competence: (numero, nom) => `Compétence ${numero} : ${nom.toLowerCase()}`,
    colonnes: ['Code', 'Apprentissage critique', 'Projets']
  },
  en: {
    pageProjets: 'projects.html',
    pageProjet: 'project.html',
    themeClair: 'Switch to light theme',
    themeSombre: 'Switch to dark theme',
    types: { 'Projet': 'Project', 'Projet universitaire': 'University project', 'Concours': 'Competition' },
    taille: t => t.replace(',', '.').replace('Mo', 'MB').replace('Ko', 'KB'),
    // Catalogue
    annee: p => `Year ${p.annee}, ${p.date}`,
    compteur: n => (n === 0 ? 'No projects' : `${n} project${n > 1 ? 's' : ''}`),
    // Fiche projet
    introuvable: 'Project not found',
    introuvableTitre: 'This project does not exist',
    introuvableTexte: 'The address may be incomplete. You can find every project in the catalogue.',
    voirTous: 'See all projects',
    tous: 'All projects',
    formats: { pdf: 'PDF', video: 'Video', fichiers: 'File' },
    lire: 'Read here',
    refermer: 'Close',
    ouvrir: 'Open',
    ouvrirDetail: titre => ` “${titre}” in a new tab`,
    telecharger: 'Download',
    telechargerDetail: titre => ` “${titre}”`,
    nouvelOnglet: ' (new tab)',
    besoin: 'The need',
    demarche: 'The approach',
    resultat: 'The result',
    acquis: 'What I learned',
    documents: 'Documents',
    noteDocuments: 'Available in French only.',
    apprentissages: 'Learning outcomes',
    date: 'Date',
    cadre: 'Context',
    cadreValeur: annee => `BUT in Data Science, year ${annee}`,
    outils: 'Tools',
    equipe: 'Team',
    individuel: 'Individual project',
    autres: 'Other projects',
    precedent: 'Previous project',
    suivant: 'Next project',
    // Bilan
    competence: (numero, nom) => `Skill ${numero}: ${nom.toLowerCase()}`,
    colonnes: ['Code', 'Learning outcome', 'Projects']
  }
}[LANGUE];
