/*
  Source unique des projets du portfolio.

  AJOUTER UN PROJET
    1. Créer le dossier assets/projets/<id>/ et y déposer les fichiers du projet.
    2. Préparer le visuel : python outils/vignettes.py <id> <capture.png>
    3. Copier un bloc { ... } à la FIN de la liste PROJETS et modifier les champs.
    4. Traduire ses textes dans data/projets.en.js.
    5. Ajouter ses adresses dans sitemap.xml, puis lancer : python outils/verifier.py
  Le catalogue, les filtres, la fiche du projet et le tableau des compétences
  du bilan se mettent à jour tout seuls.

  Champs d'un projet
    id         identifiant court, sans accent ni espace : nom du dossier et adresse
    titre      titre affiché
    annee      1, 2 ou 3 (année de BUT)
    date       date affichée
    type       'Projet', 'Projet universitaire' ou 'Concours' : étiquette affichée
               en haut à gauche de l'image, et filtre du catalogue
    badge      facultatif : distinction affichée en jaune à côté du type
    equipe     membres du groupe, sans Nathaël ; [] pour un projet individuel
    outils     outils utilisés (servent de filtres)
    resume     une ou deux phrases pour la carte du catalogue
    contexte   le besoin de départ
    demarche   liste de paragraphes
    resultat   facultatif : ce qui a été obtenu
    acquis     ce que le projet a apporté
    ac         codes des apprentissages critiques (libellés plus bas)
    image      facultatif : 'visuel.webp', de 960 x 600 pixels, accompagné de
               'visuel-480.webp' pour les petits écrans. outils/vignettes.py crée
               les deux. Sans image, un dossard numéroté est affiché
    alt        description du visuel
    documents  type : 'pdf', 'video', 'fichiers' ou 'lien'
               fichier : nom du fichier dans le dossier du projet, ou adresse
               complète pour un lien
               affiche : facultatif, image montrée avant la lecture d'une vidéo
*/

const PROJETS = [
  // ---------- BUT 1 (2024-2025) ----------
  {
    id: 'montreal-1976',
    titre: 'Montréal 1976 : portrait d’une ville olympique',
    annee: 1,
    date: 'Novembre 2024',
    type: 'Projet universitaire',
    equipe: ['Jérémy Piton', 'Armand-Valentin Gasse'],
    outils: ['PowerPoint'],
    resume: 'Présentation orale, en partie en anglais, du territoire de Montréal et des effets des Jeux olympiques de 1976.',
    contexte: 'Décrire un territoire économique et culturel, puis le présenter à l’oral en anglais. Nous avons choisi Montréal et ses Jeux olympiques de 1976.',
    demarche: [
      'Nous avons étudié la géographie, la démographie et l’économie de la ville, et comparé les données climatiques de 1976 et de 2023.',
      'Nous avons ensuite présenté son histoire, son architecture et les effets culturels et sportifs des Jeux.'
    ],
    acquis: 'Chercher des données fiables, retenir l’essentiel et l’expliquer à l’oral dans une autre langue.',
    ac: ['AC13.04', 'AC13.06'],
    image: 'visuel.webp',
    alt: 'Couverture de la présentation : le stade olympique de Montréal et le logo des Jeux de 1976',
    documents: [{ type: 'pdf', titre: 'Présentation', fichier: 'presentation.pdf', taille: '1,2 Mo' }]
  },
  {
    id: 'economie-haute-vienne',
    titre: 'Portrait économique de la Haute-Vienne',
    annee: 1,
    date: 'Novembre 2024',
    type: 'Projet universitaire',
    equipe: [],
    outils: ['Excel', 'Word'],
    resume: 'Étude démographique, économique et sociale d’un département à partir des données de l’Insee.',
    contexte: 'Dans ce cas d’étude, un parti politique souhaite mieux connaître la population du département de la Haute-Vienne. Il fallait comprendre sa demande et la décomposer en indicateurs.',
    demarche: [
      'J’ai analysé les données de l’Insee pour 2021 : répartition par âge, ratio de dépendance économique et taux de chômage par commune.',
      'J’ai réalisé les graphiques sous Excel, puis rédigé un document argumenté pour orienter le donneur d’ordre.'
    ],
    acquis: 'Traduire une demande en indicateurs et rédiger une synthèse lisible par un non-spécialiste.',
    ac: ['AC13.02', 'AC13.03', 'AC13.04'],
    image: 'visuel.webp',
    alt: 'Histogramme de la population de la Haute-Vienne par tranche d’âge en 2021',
    documents: [{ type: 'pdf', titre: 'Étude', fichier: 'etude.pdf', taille: '290 Ko' }]
  },
  {
    id: 'gestion-fichiers',
    titre: 'De JSON à CSV : nettoyer des données en Python',
    annee: 1,
    date: 'Décembre 2024',
    type: 'Projet universitaire',
    equipe: ['Armand-Valentin Gasse'],
    outils: ['Python'],
    resume: 'Programme qui extrait les données d’un fichier JSON, les nettoie et les exporte en CSV.',
    contexte: 'Rendre exploitables des données fournies dans un fichier JSON.',
    demarche: [
      'Nous avons chargé les données du fichier JSON dans une liste Python, puis supprimé les éléments inutiles.',
      'Nous avons organisé le résultat en une liste de dictionnaires, exportée au format CSV.'
    ],
    acquis: 'Manipuler les structures de données de Python et partir du besoin du client avant de coder.',
    ac: ['AC11.01', 'AC11.02', 'AC11.03', 'AC11.04', 'AC11.05', 'AC11.06'],
    image: 'visuel.webp',
    alt: 'Avant et après : un événement parisien au format JSON, puis les mêmes données rangées dans un tableau CSV',
    documents: [
      { type: 'pdf', titre: 'Sujet du projet', fichier: 'sujet.pdf', taille: '250 Ko' },
      { type: 'fichiers', titre: 'Fichiers du projet (.rar)', fichier: 'fichiers.rar', taille: '1,8 Mo' }
    ]
  },
  {
    id: 'reporting-vba',
    titre: 'Reporting des notes du BUT 1',
    annee: 1,
    date: 'Décembre 2024',
    type: 'Projet universitaire',
    equipe: ['Jérémy Piton'],
    outils: ['Excel', 'VBA'],
    resume: 'Application Excel qui calcule les moyennes par matière et par compétence, avec boutons et graphiques.',
    contexte: 'Permettre à un étudiant de suivre ses notes et d’anticiper ses moyennes de première année.',
    demarche: [
      'Nous avons organisé le barème par matière et par compétence, puis écrit nos propres fonctions VBA pour appliquer les coefficients.',
      'Des boutons permettent d’ajouter, de modifier et de supprimer des notes. Les graphiques se mettent à jour automatiquement.'
    ],
    acquis: 'Automatiser un calcul, concevoir une interface simple et présenter la démarche à l’oral.',
    ac: ['AC11.01', 'AC11.02', 'AC11.03', 'AC11.04'],
    image: 'visuel.webp',
    alt: 'Tableau Excel des notes par compétence, avec les moyennes et des graphiques',
    documents: [
      { type: 'pdf', titre: 'Tableau de bord et sujet', fichier: 'compte-rendu.pdf', taille: '440 Ko' },
      { type: 'fichiers', titre: 'Classeur Excel (.xlsm)', fichier: 'classeur.xlsm', taille: '3,6 Mo' }
    ]
  },
  {
    id: 'enquete-sport',
    titre: 'Les étudiants de Niort et le sport',
    annee: 1,
    date: 'Janvier 2025',
    type: 'Projet universitaire',
    equipe: ['Armand-Valentin Gasse'],
    outils: ['Sphinx iQ3', 'Excel', 'Word'],
    resume: 'Exploitation d’une enquête menée sur le campus : synthèse écrite et tableau de bord.',
    contexte: 'Décrire la pratique sportive des étudiants du campus de Niort à partir d’une enquête.',
    demarche: [
      'L’enquête portait sur le profil des étudiants, leurs habitudes sportives actuelles et passées, les raisons d’un éventuel arrêt et l’influence du Covid-19.',
      'Nous avons collecté et analysé les réponses avec Sphinx iQ3, puis réalisé une synthèse et un tableau de bord.'
    ],
    acquis: 'Repérer les biais d’une enquête et choisir les indicateurs qui répondent à la question posée.',
    ac: ['AC13.01', 'AC13.02', 'AC13.04', 'AC13.05'],
    image: 'visuel.webp',
    alt: 'Tableau de bord de l’enquête : profil des répondants et sports pratiqués',
    documents: [{ type: 'pdf', titre: 'Synthèse et tableau de bord', fichier: 'synthese.pdf', taille: '500 Ko' }]
  },
  {
    id: 'portfolio',
    titre: 'Première version de ce portfolio',
    annee: 1,
    date: 'Janvier à juin 2025',
    type: 'Projet universitaire',
    equipe: [],
    outils: ['HTML/CSS', 'JavaScript'],
    resume: 'Conception d’un site pour présenter mon parcours, mes projets et mon bilan.',
    contexte: 'Rassembler mes projets universitaires et les présenter de façon claire et professionnelle.',
    demarche: [
      'J’ai construit le site au fil de l’année : présentation, projets, compétences, bilan et contact.',
      'Vous consultez aujourd’hui une version entièrement refondue. Le document ci-dessous montre l’ancienne.'
    ],
    acquis: 'Synthétiser mon travail et prendre du recul sur mes compétences.',
    ac: [],
    image: 'visuel.webp',
    alt: 'Page d’accueil de l’ancienne version du portfolio',
    documents: [{ type: 'pdf', titre: 'Captures de l’ancien site', fichier: 'captures.pdf', taille: '210 Ko' }]
  },
  {
    id: 'base-selmarin',
    titre: 'Base de données Sel marin et son interface',
    annee: 1,
    date: 'Mars 2025',
    type: 'Projet universitaire',
    equipe: ['Paul Babin'],
    outils: ['SQL', 'MySQL', 'Python'],
    resume: 'Conception d’une base de données et d’une application Python pour l’alimenter et l’interroger.',
    contexte: 'Cas d’étude « Les sauniers de l’île de Ré » : informatiser les approvisionnements et les ventes d’une coopérative de sel marin, avec un outil utilisable sans écrire de SQL.',
    demarche: [
      'Nous avons conçu le modèle logique, créé les tables et contrôlé leurs relations dans phpMyAdmin.',
      'Nous avons ensuite développé une interface en Python : import de fichiers CSV, requêtes prêtes à l’emploi et saisie de requêtes personnalisées.'
    ],
    acquis: 'Suivre un projet de base de données de bout en bout, de la conception aux tests.',
    ac: ['AC11.01', 'AC11.02', 'AC11.03', 'AC11.04', 'AC11.05', 'AC11.06'],
    image: 'visuel.webp',
    alt: 'Interface de l’application : import d’un fichier, choix d’une requête et boutons pour afficher chaque table',
    documents: [
      { type: 'pdf', titre: 'Compte rendu et sujet', fichier: 'compte-rendu.pdf', taille: '570 Ko' },
      { type: 'fichiers', titre: 'Code SQL et Python (.zip)', fichier: 'code-source.zip', taille: '570 Ko' }
    ]
  },
  {
    id: 'regression-logements',
    titre: 'Estimer le prix des logements en Deux-Sèvres',
    annee: 1,
    date: 'Avril 2025',
    type: 'Projet universitaire',
    equipe: ['Armand-Valentin Gasse'],
    outils: ['R', 'Excel', 'Word'],
    resume: 'Modèles de régression pour prédire la valeur des logements vendus dans le département.',
    contexte: 'Prédire la valeur foncière des logements des Deux-Sèvres à partir des ventes de 2023.',
    demarche: [
      'Nous avons d’abord cherché des relations entre le prix, la surface bâtie, le nombre de pièces et le terrain, à l’aide de nuages de points et du coefficient de détermination.',
      'Un seul modèle pour tout le département donnait de mauvais résultats. Nous avons donc séparé les données selon la commune et le type de bien.'
    ],
    resultat: 'Une prédiction en R fondée sur quatre sous-modèles. Le pouvoir explicatif reste limité, et le rapport détaille pourquoi.',
    acquis: 'Comparer des modèles et reconnaître leurs limites.',
    ac: ['AC12.03', 'AC12.04'],
    image: 'visuel.webp',
    alt: 'Nuage de points de la valeur foncière des logements dans les petites villes, avec sa droite de régression',
    documents: [
      { type: 'pdf', titre: 'Rapport', fichier: 'rapport.pdf', taille: '360 Ko' },
      { type: 'fichiers', titre: 'Fichiers du projet (.rar)', fichier: 'fichiers.rar', taille: '80 Ko' }
    ]
  },
  {
    id: 'estimation-bretagne',
    titre: 'Estimer la population de la Bretagne',
    annee: 1,
    date: 'Mai 2025',
    type: 'Projet universitaire',
    equipe: ['Armand-Valentin Gasse'],
    outils: ['R', 'Excel', 'Word'],
    resume: 'Comparaison de deux méthodes d’échantillonnage pour estimer la population d’une région.',
    contexte: 'Estimer une population à partir d’un échantillon de communes, puis juger la précision du résultat.',
    demarche: [
      'Nous avons programmé en R un échantillonnage aléatoire simple, puis un échantillonnage stratifié selon la taille des communes.',
      'Dans une seconde partie, nous avons repris l’enquête sur le sport pour chercher des liens significatifs entre la pratique des étudiants et leur profil.'
    ],
    acquis: 'Observer concrètement la fluctuation d’échantillonnage et l’intérêt de la stratification.',
    ac: ['AC12.01', 'AC12.02', 'AC12.05', 'AC12.06'],
    image: 'visuel.webp',
    alt: 'Résultats de dix sondages aléatoires simples : population estimée, population réelle et marge d’erreur',
    documents: [{ type: 'pdf', titre: 'Rapport', fichier: 'rapport.pdf', taille: '660 Ko' }]
  },
  {
    id: 'concours-dataviz',
    titre: 'Challenge Dataviz : les jeunes de la diagonale du vide',
    annee: 1,
    date: '22 mai 2025',
    type: 'Concours',
    badge: '1re place nationale',
    equipe: ['Armand-Valentin Gasse', 'Jérémy Piton', 'Jérémie Ndjoye', 'Antonin Vion'],
    outils: ['Excel', 'Power BI', 'Canva'],
    resume: 'Une infographie réalisée en une journée à partir de données de l’Insee, classée première au niveau national.',
    contexte: 'Ce concours d’une journée, organisé avec l’Insee, réunit les BUT Science des données de France. Le thème portait sur les jeunes de 15 à 29 ans.',
    demarche: [
      'Nous avons choisi une question précise : la faible densité de population de la « diagonale du vide » a-t-elle un effet sur la scolarité des jeunes ?',
      'Nous avons préparé les données du recensement, comparé ce territoire au reste de la France, puis construit une infographie qui répond visuellement à la question.'
    ],
    resultat: 'Meilleure visualisation du BUT de Niort, puis première place nationale devant Grenoble et Dole. Les résultats ont été publiés le 12 juin 2025.',
    acquis: 'Travailler à cinq dans un temps très court et défendre une seule idée claire plutôt qu’une accumulation de chiffres.',
    ac: ['AC11.01', 'AC11.04', 'AC12.02', 'AC12.03', 'AC12.04', 'AC13.02', 'AC13.05', 'AC13.06'],
    image: 'visuel.webp',
    alt: 'Extrait de l’infographie : carte de France de la part des 15-29 ans dans la diagonale du vide',
    documents: [
      { type: 'pdf', titre: 'Infographie', fichier: 'infographie.pdf', taille: '440 Ko' },
      { type: 'pdf', titre: 'Annonce du podium', fichier: 'podium.pdf', taille: '4,5 Mo' },
      { type: 'video', titre: 'Présentation de l’équipe pour la finale nationale', fichier: 'video.mp4', taille: '21 Mo', affiche: 'video-affiche.webp' }
    ]
  },
  {
    id: 'indicateurs-fleury-michon',
    titre: 'Fleury Michon : indicateurs de performance',
    annee: 1,
    date: 'Mai 2025',
    type: 'Projet universitaire',
    equipe: ['Jérémy Piton'],
    outils: ['Excel', 'Canva', 'Word'],
    resume: 'Analyse des comptes du groupe et tableau de bord de l’une de ses filiales.',
    contexte: 'Évaluer la performance de l’entreprise Fleury Michon à partir de ses documents comptables.',
    demarche: [
      'Nous avons calculé les indicateurs clés du groupe et rédigé une synthèse.',
      'Nous avons ensuite étudié la filiale Fleury Michon LS et résumé son évolution de 2019 à 2022 dans un tableau de bord.'
    ],
    acquis: 'Lire des documents comptables et mettre en valeur les chiffres utiles à une décision.',
    ac: ['AC13.02', 'AC13.03', 'AC13.04', 'AC13.05'],
    image: 'visuel.webp',
    alt: 'Tableau de bord de Fleury Michon LS : activité, résultat et productivité de 2019 à 2022',
    documents: [{ type: 'pdf', titre: 'Synthèse et tableau de bord', fichier: 'synthese.pdf', taille: '610 Ko' }]
  },
  {
    id: 'calyxis',
    titre: 'Calyxis : comprendre les accidents de la vie courante',
    annee: 1,
    date: 'Juin 2025',
    type: 'Projet universitaire',
    equipe: ['Paul Babin', 'Armand-Valentin Gasse', 'Mariama Diouf'],
    outils: ['Python', 'BigQuery', 'Looker Studio', 'Excel'],
    resume: 'Outil qui nettoie les données de l’observatoire MAVIE et alimente automatiquement un tableau de bord.',
    contexte: 'Calyxis suit les accidents de la vie courante grâce à l’observatoire MAVIE. L’objectif : repérer les profils à risque et les circonstances des accidents pour mieux les prévenir.',
    demarche: [
      'Nous avons travaillé en méthode agile, avec des rôles répartis, des points quotidiens et un suivi des tâches sur Trello.',
      'Un programme Python nettoie les fichiers déposés dans une interface. Les données sont ensuite envoyées dans BigQuery, puis affichées dans Looker Studio.'
    ],
    resultat: 'Un outil réutilisable : tout nouveau fichier de même structure met à jour le traitement et le tableau de bord. Nous l’avons présenté à l’oral en anglais.',
    acquis: 'Mener un projet complet pour un partenaire réel, de la donnée brute à la présentation.',
    ac: ['AC11.01', 'AC11.02', 'AC11.03', 'AC11.04', 'AC11.05', 'AC11.06', 'AC12.01', 'AC12.02', 'AC12.03', 'AC12.04', 'AC12.05', 'AC12.06', 'AC13.01', 'AC13.02', 'AC13.03', 'AC13.04', 'AC13.05', 'AC13.06'],
    image: 'visuel.webp',
    alt: 'Tableau de bord de l’observatoire MAVIE : carte, professions, sexe et âge des répondants',
    documents: [
      { type: 'pdf', titre: 'Présentation et tableaux de bord', fichier: 'presentation.pdf', taille: '2 Mo' },
      { type: 'video', titre: 'Tutoriel de l’outil', fichier: 'video.mp4', taille: '68 Mo', affiche: 'video-affiche.webp' }
    ]
  },

  // ---------- BUT 2 (2025-2026) ----------
  {
    id: 'site-sncf',
    titre: 'Tchoutchou : la régularité des TGV',
    annee: 2,
    date: 'Octobre 2025',
    type: 'Projet',
    equipe: ['Camille Carraco', 'Rose Chauvin'],
    outils: ['PHP', 'MySQL', 'JavaScript'],
    resume: 'Site web dynamique pour explorer les retards et les circulations des TGV, avec comptes utilisateurs.',
    contexte: 'Rendre consultables les données ouvertes de la SNCF sur la régularité mensuelle des TGV.',
    demarche: [
      'Nous avons modélisé une base MySQL pour stocker les données de la SNCF.',
      'Nous avons développé le site en PHP et JavaScript : graphiques sur les retards et les gares, ajout et modification de données, inscription et droits d’accès selon le profil.'
    ],
    acquis: 'Relier une base de données à une interface web et gérer plusieurs types d’utilisateurs.',
    ac: ['AC21.01', 'AC21.03'],
    image: 'visuel.webp',
    alt: 'Page d’accueil du site Tchoutchou SNCF, avec un graphique du retard moyen par gare',
    documents: [
      { type: 'pdf', titre: 'Captures du site', fichier: 'captures.pdf', taille: '120 Ko' },
      { type: 'fichiers', titre: 'Code source (.zip)', fichier: 'code-source.zip', taille: '750 Ko' }
    ]
  },
  {
    id: 'rgpd',
    titre: 'Mettre une entreprise en conformité avec le RGPD',
    annee: 2,
    date: 'Octobre 2025',
    type: 'Projet universitaire',
    equipe: ['Camille Carraco', 'Rose Chauvin', 'Armand-Valentin Gasse'],
    outils: ['PowerPoint'],
    resume: 'Présentation des obligations du RGPD appliquées aux données de ressources humaines d’une entreprise.',
    contexte: 'Conseiller une entreprise industrielle fictive d’une centaine de salariés, dont le service RH doit appliquer le RGPD.',
    demarche: [
      'Nous avons étudié la réglementation et les bonnes pratiques de traitement des données personnelles.',
      'Nous avons présenté les cinq grands principes du RGPD, classés par ordre de priorité et illustrés par des exemples concrets.'
    ],
    acquis: 'Connaître les limites légales à respecter avant d’analyser des données personnelles.',
    ac: ['AC23.02', 'AC23.04', 'AC23.05'],
    image: 'visuel.webp',
    alt: 'Couverture de la présentation : fiche de registre des traitements de données personnelles',
    documents: [{ type: 'pdf', titre: 'Présentation', fichier: 'presentation.pdf', taille: '370 Ko' }]
  },
  {
    id: 'serie-uranium',
    titre: 'Prévoir le cours de l’uranium',
    annee: 2,
    date: 'Novembre 2025',
    type: 'Projet universitaire',
    equipe: ['Camille Carraco'],
    outils: ['Excel', 'Word'],
    resume: 'Analyse d’une série temporelle de quinze ans et prévision sur les quatorze mois suivants.',
    contexte: 'Jouer le rôle de prévisionnistes pour le Fonds monétaire international, à partir du cours de l’uranium.',
    demarche: [
      'Nous avons décrit la série, étudié sa saisonnalité, puis comparé plusieurs modèles de tendance.',
      'Nous avons retenu la tendance quadratique, la plus proche des données, et corrigé la prévision avec les coefficients saisonniers.'
    ],
    resultat: 'Une prévision mensuelle de novembre 2025 à décembre 2026, présentée dans une note de quatre pages.',
    acquis: 'Choisir un modèle de prévision sur un critère mesurable et l’expliquer dans une note courte.',
    ac: ['AC22.01', 'AC22.02', 'AC23.01', 'AC23.03'],
    image: 'visuel.webp',
    alt: 'Courbe du cours de l’uranium depuis 2011, avec les prévisions des quatorze prochains mois en rouge',
    documents: [
      { type: 'pdf', titre: 'Note de prévision', fichier: 'note-prevision.pdf', taille: '950 Ko' },
      { type: 'fichiers', titre: 'Classeur de calcul (.xlsx)', fichier: 'classeur.xlsx', taille: '360 Ko' }
    ]
  },
  {
    id: 'etl-talend',
    titre: 'Alimenter un entrepôt de ventes avec Talend',
    annee: 2,
    date: 'Novembre 2025',
    type: 'Projet',
    equipe: [],
    outils: ['Talend'],
    resume: 'Chaîne ETL complète qui transforme des fichiers sources en un modèle en étoile prêt pour l’analyse.',
    contexte: 'Étude de cas : construire la chaîne de traitement qui alimente une étoile de gestion des ventes.',
    demarche: [
      'À partir de fichiers CSV, j’ai développé un job Talend par dimension (temps, produit, client, fournisseur), puis celui de la table de faits.',
      'Des jobs lanceurs exécutent l’ensemble dans le bon ordre.'
    ],
    acquis: 'Comprendre concrètement le rôle d’un entrepôt de données et l’ordonnancement des traitements, que je retrouve dans mon alternance.',
    ac: ['AC21.02', 'AC21.03', 'AC24.02VCOD', 'AC24.03VCOD'],
    image: 'visuel.webp',
    alt: 'Traitement Talend : les dimensions et les ventes sont croisées, puis séparées entre ventes valides et rejets',
    documents: [
      { type: 'pdf', titre: 'Sujet de l’étude de cas', fichier: 'sujet.pdf', taille: '1,3 Mo' },
      { type: 'fichiers', titre: 'Projet Talend (.zip)', fichier: 'projet-talend.zip', taille: '5,9 Mo' }
    ]
  },
  {
    id: 'clinique-dentaire',
    titre: 'Base de données d’une clinique dentaire',
    annee: 2,
    date: 'Décembre 2025',
    type: 'Projet',
    equipe: ['Paul Babin'],
    outils: ['SQL', 'Oracle'],
    resume: 'Modélisation et création d’une base pour gérer patients, soins, paiements et équipements.',
    contexte: 'Cas d’étude : la clinique dentaire Dentissimo souhaite moderniser sa gestion et réunir toutes ses informations dans une base de données Oracle.',
    demarche: [
      'Nous avons analysé les besoins, puis identifié les entités et leurs relations dans un modèle conceptuel.',
      'Nous avons créé la base Oracle en SQL avec ses contraintes d’intégrité, un jeu de données et des requêtes d’exploitation.'
    ],
    acquis: 'Passer d’un besoin métier à un modèle de données cohérent.',
    ac: [],
    image: 'visuel.webp',
    alt: 'Extrait du modèle conceptuel : patients, actes médicaux, traitements et paiements',
    documents: [
      { type: 'pdf', titre: 'Sujet du projet', fichier: 'sujet.pdf', taille: '140 Ko' },
      { type: 'fichiers', titre: 'Modèles et scripts SQL (.zip)', fichier: 'code-source.zip', taille: '110 Ko' }
    ]
  },
  {
    id: 'vba-apps-script',
    titre: 'Mesurer la satisfaction des futurs étudiants',
    annee: 2,
    date: 'Décembre 2025',
    type: 'Projet',
    equipe: ['Rafaël Brunet--Lare'],
    outils: ['Excel', 'VBA', 'Google Apps Script'],
    resume: 'Collecte automatisée de questionnaires et tableau de bord sur les événements de découverte de la formation.',
    contexte: 'Automatiser la collecte et l’analyse des avis recueillis lors des événements de présentation de la formation.',
    demarche: [
      'Nous avons créé des formulaires en HTML et en VBA. Google Apps Script enregistre les réponses dans Google Sheets, puis VBA les analyse dans Excel.',
      'Un tableau de bord présente l’origine des participants, leur profil et leur satisfaction.'
    ],
    acquis: 'Relier deux environnements bureautiques et automatiser un processus complet.',
    ac: [],
    image: 'visuel.webp',
    alt: 'Tableau de bord : carte des départements d’origine et profil des étudiants',
    documents: [
      { type: 'pdf', titre: 'Tableau de bord', fichier: 'tableau-de-bord.pdf', taille: '420 Ko' },
      { type: 'fichiers', titre: 'Fichiers du projet (.zip)', fichier: 'fichiers.zip', taille: '760 Ko' }
    ]
  },
  {
    id: 'api-webscraping',
    titre: 'Météo et formations : collecter des données du web',
    annee: 2,
    date: 'Janvier 2026',
    type: 'Projet universitaire',
    equipe: ['Camille Carraco', 'Jérémy Piton'],
    outils: ['Python', 'PHP', 'JavaScript', 'HTML/CSS'],
    resume: 'Deux applications : un tableau de bord météo alimenté par une API et une collecte des formations de l’Onisep.',
    contexte: 'Collecter automatiquement des données en ligne par deux techniques, une API et le web scraping, puis en tirer des indicateurs utiles.',
    demarche: [
      'La première application interroge l’API des observations météorologiques françaises (SYNOP). Elle affiche cinq indicateurs, dont une carte des températures, pour toute la France ou pour Poitiers.',
      'La seconde récupère sur le site de l’Onisep les formations liées à l’informatique avec BeautifulSoup, puis génère une page web de résultats.'
    ],
    acquis: 'Choisir entre API et scraping, et fiabiliser une collecte automatisée.',
    ac: [],
    image: 'visuel.webp',
    alt: 'Carte de France des stations météo, colorées selon leur température moyenne',
    documents: [
      { type: 'pdf', titre: 'Sujet du projet', fichier: 'sujet.pdf', taille: '300 Ko' },
      { type: 'fichiers', titre: 'Code source (.zip)', fichier: 'code-source.zip', taille: '1,7 Mo' }
    ]
  },
  {
    id: 'je-filme-ma-formation',
    titre: 'Je filme ma formation',
    annee: 2,
    date: 'Janvier 2026',
    type: 'Concours',
    equipe: ['Eliott Guenard', 'Orian Giraud', 'Théo Gardere'],
    outils: ['Canva'],
    resume: 'Une vidéo pour faire découvrir le BUT Science des données, réalisée pour un concours national.',
    contexte: 'Participer au concours national « Je filme ma formation » en présentant le BUT Science des données.',
    demarche: [
      'Nous sommes partis d’une idée simple : ne pas avoir d’idée. Nous avons ensuite écrit le script et planifié le tournage.',
      'Nous avons filmé au smartphone et monté la vidéo avec Canva.'
    ],
    acquis: 'Raconter une formation technique à un public qui ne la connaît pas.',
    ac: ['AC23.02', 'AC23.03', 'AC23.04'],
    image: 'visuel.webp',
    alt: 'Image de la vidéo : trois étudiants travaillent ensemble devant un ordinateur',
    documents: [{ type: 'video', titre: 'La vidéo du concours', fichier: 'video.mp4', taille: '54 Mo', affiche: 'visuel.webp' }]
  },
  {
    id: 'sig-mcdonalds',
    titre: 'Où ouvrir un restaurant ? Étude cartographique',
    annee: 2,
    date: 'Mars 2026',
    type: 'Projet universitaire',
    equipe: ['Jérémy Piton'],
    outils: ['QGIS', 'Excel'],
    resume: 'Cartes et analyses de l’implantation des restaurants McDonald’s, de la France entière au Poitou-Charentes.',
    contexte: 'Cas fictif : aider les dirigeants d’une chaîne de restauration rapide à conseiller de futurs franchisés.',
    demarche: [
      'Nous avons nettoyé et croisé les données des restaurants, des communes (Insee) et du réseau ferroviaire (SNCF).',
      'Dans QGIS, nous avons cartographié la densité de restaurants par département, puis la population située à moins de 15 km de chaque restaurant.'
    ],
    acquis: 'Utiliser la dimension géographique pour appuyer une décision d’implantation.',
    ac: [],
    image: 'visuel.webp',
    alt: 'Carte de France de la densité de restaurants McDonald’s par département',
    documents: [{ type: 'pdf', titre: 'Rapport et cartes', fichier: 'rapport.pdf', taille: '1,7 Mo' }]
  },
  {
    id: 'metapolis',
    titre: 'MétaPolis : comparer les villes françaises',
    annee: 2,
    date: 'Mars 2026',
    type: 'Projet universitaire',
    equipe: ['Paul Babin', 'Constant Audibert', 'Rafaël Brunet--Lare'],
    outils: ['Python', 'Streamlit', 'Plotly'],
    resume: 'Application en ligne qui compare deux villes sur la population, l’emploi, le logement et la météo.',
    contexte: 'Permettre à chacun de comparer deux villes françaises de plus de 20 000 habitants, sur plusieurs thèmes.',
    demarche: [
      'L’application réunit des fichiers de l’Insee (emploi, logement) et les API d’OpenDataSoft et d’Open-Meteo. Une API d’IA (Groq) rédige un texte de comparaison.',
      'Nous l’avons organisée en pages indépendantes : accueil, focus sur une ville, emploi, logement, météo et comparaison. Les fonctions de chargement et de calcul sont ainsi réutilisées.'
    ],
    resultat: 'Une application publique, utilisable directement dans le navigateur.',
    acquis: 'Concevoir une application maintenable, qui combine données locales et services externes.',
    ac: ['AC21.04', 'AC21.05', 'AC24.01VCOD', 'AC24.02VCOD', 'AC24.04VCOD'],
    image: 'visuel.webp',
    alt: 'Page d’accueil de MétaPolis : nombre de villes affichées, population totale et carte',
    documents: [
      { type: 'lien', titre: 'Ouvrir l’application', fichier: 'https://metapolis.streamlit.app' },
      { type: 'pdf', titre: 'Captures de l’application', fichier: 'captures.pdf', taille: '910 Ko' }
    ]
  }

  // ---------- BUT 3 (2026-2027) : ajouter les nouveaux projets ici ----------
  // (penser à mettre une virgule après l'accolade du projet précédent)
];

/* Compétences du BUT Science des données, parcours VCOD.
   Le 2e chiffre du code (AC1[1].01) indique la compétence. */
const COMPETENCES = {
  1: 'Traiter des données à des fins décisionnelles',
  2: 'Analyser statistiquement les données',
  3: 'Valoriser une production dans un contexte professionnel',
  4: 'Développer un outil décisionnel'
};

const APPRENTISSAGES = {
  'AC11.01': 'Interpréter correctement et prendre en compte le besoin du commanditaire ou du client',
  'AC11.02': 'Respecter les formalismes de notation',
  'AC11.03': 'Connaître la syntaxe des langages et savoir l’utiliser',
  'AC11.04': 'Mesurer l’importance de maîtriser la structure des données à exploiter',
  'AC11.05': 'Comprendre les structures algorithmiques de base et leur contexte d’usage',
  'AC11.06': 'Prendre conscience de l’intérêt de la programmation',
  'AC12.01': 'Réaliser que les sources de données ont des caractéristiques propres à considérer (variation, précision, mise à jour...)',
  'AC12.02': 'Comprendre qu’une analyse correcte ne peut émaner que de données propres et préparées',
  'AC12.03': 'Comprendre l’intérêt des synthèses numériques et graphiques pour décrire une variable statistique',
  'AC12.04': 'Comprendre l’intérêt des synthèses numériques et graphiques pour mettre en évidence des liaisons entre variables',
  'AC12.05': 'Comprendre l’intérêt de l’utilisation d’un modèle probabiliste',
  'AC12.06': 'Appréhender la notion de fluctuation d’échantillonnage, notamment à l’aide de simulations probabilistes',
  'AC13.01': 'Prendre connaissance des biais rencontrés dans la mise en place d’une enquête',
  'AC13.02': 'Identifier l’importance de contextualiser ses données',
  'AC13.03': 'Mesurer l’importance de mettre en évidence des résultats clés par l’utilisation d’indicateurs pertinents',
  'AC13.04': 'Lors de la restitution des résultats, mesurer l’importance d’expliciter également la démarche suivie',
  'AC13.05': 'Comprendre les intérêts de la data visualisation et de l’infographie',
  'AC13.06': 'Mesurer l’importance d’une expression précise et nuancée dans la communication en français et dans une langue étrangère des résultats',
  'AC21.01': 'Comprendre l’organisation des données de l’entreprise',
  'AC21.02': 'Réaliser le rôle central et spécifique de l’entrepôt de données dans la chaîne décisionnelle',
  'AC21.03': 'Identifier et résoudre les problèmes d’intégration de sources complémentaires et hétérogènes',
  'AC21.04': 'Comprendre la nécessité de tester, corriger et documenter un programme',
  'AC21.05': 'Apprécier l’intérêt de briques logicielles existantes et savoir les utiliser',
  'AC22.01': 'Prendre conscience de la différence entre modélisation statistique et analyse exploratoire',
  'AC22.02': 'Saisir la spécificité de l’analyse des données temporelles',
  'AC23.01': 'Saisir l’intérêt de mobiliser de manière proactive des ressources métiers liées à l’environnement (y compris économique, international...)',
  'AC23.02': 'Savoir défendre ses choix d’analyses',
  'AC23.03': 'Saisir la nécessité de choisir des indicateurs pertinents pour communiquer sur les résultats',
  'AC23.04': 'Prendre conscience de la rigueur requise dans ses productions et dans la communication à leur propos',
  'AC23.05': 'Comprendre les enjeux des relations en milieu professionnel adaptées à l’interlocuteur et à sa culture',
  'AC24.01VCOD': 'Comprendre le rôle fondamental de l’analyse des besoins et de l’existant dans un projet décisionnel',
  'AC24.02VCOD': 'Percevoir les enjeux de l’automatisation et de l’interopérabilité d’un ensemble de tâches',
  'AC24.03VCOD': 'Prendre conscience des différences entre outils (logiciels, langages) pour choisir le plus adapté',
  'AC24.04VCOD': 'Comprendre le cycle de vie d’un projet informatique'
};
