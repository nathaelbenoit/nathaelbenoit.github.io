/*
  Traduction anglaise des projets, utilisée par les pages du dossier en/.

  data/projets.js reste la source : dates de tri, outils, fichiers, images et codes
  ne sont pas répétés ici. Pour chaque projet, on traduit seulement les textes.

  Champs : titre, date, badge, resume, contexte, demarche, resultat, acquis, alt,
           documents (titres seuls, dans le même ordre que dans projets.js),
           noteDocuments (facultatif : remplace « Available in French only. »)
  Un projet absent d'ici s'affiche en français sur les pages anglaises.
*/

const TRADUCTIONS = {
  'montreal-1976': {
    titre: 'Montreal 1976: portrait of an Olympic city',
    date: 'November 2024',
    resume: 'A talk, partly in English, about the Montreal area and the effects of the 1976 Olympic Games.',
    contexte: 'Describe an economic and cultural area, then present it orally in English. We chose Montreal and its 1976 Olympic Games.',
    demarche: [
      'We studied the city’s geography, population and economy, and compared climate data from 1976 and 2023.',
      'We then presented its history, its architecture and the cultural and sporting effects of the Games.'
    ],
    acquis: 'Finding reliable data, keeping what matters and explaining it aloud in another language.',
    alt: 'Cover of the presentation: the Montreal Olympic Stadium and the logo of the 1976 Games',
    documents: ['Presentation'],
    noteDocuments: 'This presentation is partly in English.'
  },
  'economie-haute-vienne': {
    titre: 'Economic profile of Haute-Vienne',
    date: 'November 2024',
    resume: 'A demographic, economic and social study of a French department, based on Insee data.',
    contexte: 'In this case study, a political party wants to know more about the population of the Haute-Vienne department. The task was to understand its request and break it down into indicators.',
    demarche: [
      'I analysed 2021 data from Insee, the French statistics office: age distribution, economic dependency ratio and unemployment rate by municipality.',
      'I made the charts in Excel, then wrote a reasoned report to guide the client.'
    ],
    acquis: 'Turning a request into indicators and writing a summary that non-specialists can read.',
    alt: 'Histogram of the population of Haute-Vienne by age group in 2021',
    documents: ['Study']
  },
  'gestion-fichiers': {
    titre: 'From JSON to CSV: cleaning data with Python',
    date: 'December 2024',
    resume: 'A program that extracts data from a JSON file, cleans it and exports it to CSV.',
    contexte: 'Make the data supplied in a JSON file usable.',
    demarche: [
      'We loaded the data from the JSON file into a Python list, then removed the parts we did not need.',
      'We organised the result as a list of dictionaries and exported it to CSV.'
    ],
    acquis: 'Handling Python data structures, and starting from the client’s needs before writing code.',
    alt: 'Before and after: a Paris event in JSON format, then the same data arranged in a CSV table',
    documents: ['Project brief', 'Project files (.rar)']
  },
  'reporting-vba': {
    titre: 'First-year grade report',
    date: 'December 2024',
    resume: 'An Excel application that calculates averages by subject and by skill, with buttons and charts.',
    contexte: 'Let a student track their grades and anticipate their first-year averages.',
    demarche: [
      'We organised the weightings by subject and by skill, then wrote our own VBA functions to apply them.',
      'Buttons let the user add, edit and delete grades. The charts update automatically.'
    ],
    acquis: 'Automating a calculation, designing a simple interface and presenting the approach orally.',
    alt: 'Excel table of grades by skill, with averages and charts',
    documents: ['Dashboard and brief', 'Excel workbook (.xlsm)']
  },
  'enquete-sport': {
    titre: 'Sport among students in Niort',
    date: 'January 2025',
    resume: 'Analysis of a campus survey: a written summary and a dashboard.',
    contexte: 'Use a survey to describe how students on the Niort campus take part in sport.',
    demarche: [
      'The survey covered the students’ profile, their current and past sporting habits, their reasons for stopping and the influence of Covid-19.',
      'We collected and analysed the answers with Sphinx iQ3, then produced a summary and a dashboard.'
    ],
    acquis: 'Spotting bias in a survey and choosing the indicators that answer the question.',
    alt: 'Survey dashboard: profile of the respondents and sports they play',
    documents: ['Summary and dashboard']
  },
  'portfolio': {
    titre: 'First version of this portfolio',
    date: 'January to June 2025',
    resume: 'Design of a website to present my background, my projects and my degree review.',
    contexte: 'Bring my university projects together and present them in a clear and professional way.',
    demarche: [
      'I built the site over the course of the year: introduction, projects, skills, review and contact.',
      'You are now looking at a completely redesigned version. The document below shows the old one.'
    ],
    acquis: 'Summarising my work and looking at my skills with some distance.',
    alt: 'Home page of the previous version of the portfolio',
    documents: ['Screenshots of the old site']
  },
  'base-selmarin': {
    titre: 'Sea salt database and its interface',
    date: 'March 2025',
    resume: 'Design of a database, and of a Python application to load data into it and query it.',
    contexte: 'Case study on the salt workers of the Île de Ré: computerise the supplies and sales of a sea salt cooperative, with a tool that can be used without writing SQL.',
    demarche: [
      'We designed the logical model, created the tables and checked their relationships in phpMyAdmin.',
      'We then developed a Python interface to import CSV files, run ready-made queries and enter custom ones.'
    ],
    acquis: 'Following a database project from end to end, from design to testing.',
    alt: 'Application interface: importing a file, choosing a query, and buttons to display each table',
    documents: ['Report and brief', 'SQL and Python code (.zip)']
  },
  'regression-logements': {
    titre: 'Estimating house prices in Deux-Sèvres',
    date: 'April 2025',
    resume: 'Regression models that predict the value of homes sold in the department.',
    contexte: 'Predict the property value of homes in the Deux-Sèvres department from sales made in 2023.',
    demarche: [
      'We first looked for relationships between price, floor area, number of rooms and land, using scatter plots and the coefficient of determination.',
      'A single model for the whole department gave poor results, so we split the data by municipality and type of property.'
    ],
    resultat: 'A prediction in R based on four sub-models. Its explanatory power remains limited, and the report explains why.',
    acquis: 'Comparing models and recognising their limits.',
    alt: 'Scatter plot of property values in small towns, with its regression line',
    documents: ['Report', 'Project files (.rar)']
  },
  'estimation-bretagne': {
    titre: 'Estimating the population of Brittany',
    date: 'May 2025',
    resume: 'Comparison of two sampling methods used to estimate the population of a region.',
    contexte: 'Estimate a population from a sample of municipalities, then judge how accurate the result is.',
    demarche: [
      'We programmed simple random sampling in R, then stratified sampling based on the size of the municipalities.',
      'In a second part, we went back to the sport survey to look for significant links between the students’ sporting habits and their profile.'
    ],
    acquis: 'Seeing sampling variation, and the value of stratification, in practice.',
    alt: 'Results of ten simple random samples: estimated population, actual population and margin of error',
    documents: ['Report']
  },
  'concours-dataviz': {
    titre: 'Dataviz Challenge: young people in France’s “empty diagonal”',
    date: '22 May 2025',
    badge: '1st place nationally',
    resume: 'An infographic made in one day from Insee data, ranked first in France.',
    contexte: 'This one-day competition, organised with Insee, the French statistics office, brings together the BUT Data Science departments of France. The theme was young people aged 15 to 29.',
    demarche: [
      'We chose a precise question: does the low population density of the “empty diagonal”, a strip that crosses France, affect young people’s education?',
      'We prepared the census data, compared this area with the rest of France, then built an infographic that answers the question visually.'
    ],
    resultat: 'Best visualisation in the Niort department, then first place nationally, ahead of Grenoble and Dole. The results were published on 12 June 2025.',
    acquis: 'Working as a team of five against the clock, and defending one clear idea rather than a pile of figures.',
    alt: 'Extract from the infographic: map of France showing the share of 15 to 29-year-olds in the empty diagonal',
    documents: ['Infographic', 'Podium announcement', 'Team presentation for the national final']
  },
  'indicateurs-fleury-michon': {
    titre: 'Fleury Michon: performance indicators',
    date: 'May 2025',
    resume: 'Analysis of the group’s accounts and a dashboard for one of its subsidiaries.',
    contexte: 'Assess the performance of the company Fleury Michon from its accounting documents.',
    demarche: [
      'We calculated the group’s key indicators and wrote a summary.',
      'We then studied the subsidiary Fleury Michon LS and summed up how it changed from 2019 to 2022 in a dashboard.'
    ],
    acquis: 'Reading accounting documents and highlighting the figures that support a decision.',
    alt: 'Fleury Michon LS dashboard: activity, profit and productivity from 2019 to 2022',
    documents: ['Summary and dashboard']
  },
  'calyxis': {
    titre: 'Calyxis: understanding everyday accidents',
    date: 'June 2025',
    resume: 'A tool that cleans the data of the MAVIE observatory and feeds a dashboard automatically.',
    contexte: 'Calyxis monitors everyday accidents through the MAVIE observatory. The goal was to identify the people most at risk and the circumstances of accidents, in order to prevent them.',
    demarche: [
      'We used an agile approach, with shared roles, daily meetings and task tracking in Trello.',
      'A Python program cleans the files dropped into an interface. The data is then sent to BigQuery and displayed in Looker Studio.'
    ],
    resultat: 'A reusable tool: any new file with the same structure updates the processing and the dashboard. We presented it orally in English.',
    acquis: 'Running a complete project for a real partner, from raw data to presentation.',
    alt: 'MAVIE observatory dashboard: map, occupations, gender and age of the respondents',
    documents: ['Presentation and dashboards', 'Tutorial for the tool'],
    noteDocuments: 'The presentation is partly in English.'
  },
  'site-sncf': {
    titre: 'Tchoutchou: how punctual are French high-speed trains?',
    date: 'October 2025',
    resume: 'A dynamic website to explore TGV delays and traffic, with user accounts.',
    contexte: 'Make the open data of SNCF, the French national railway company, on monthly TGV punctuality easy to explore.',
    demarche: [
      'We modelled a MySQL database to store the SNCF data.',
      'We developed the site in PHP and JavaScript: charts on delays and stations, adding and editing data, sign-up, and access rights based on the user’s profile.'
    ],
    acquis: 'Connecting a database to a web interface and managing several types of users.',
    alt: 'Home page of the Tchoutchou SNCF site, with a chart of the average delay by station',
    documents: ['Screenshots of the site', 'Source code (.zip)']
  },
  'rgpd': {
    titre: 'Making a company GDPR compliant',
    date: 'October 2025',
    resume: 'Presentation of the GDPR obligations that apply to a company’s human resources data.',
    contexte: 'Advise a fictional industrial company with about a hundred employees, whose HR department must apply the GDPR.',
    demarche: [
      'We studied the regulation and good practice for processing personal data.',
      'We presented the five main principles of the GDPR, in order of priority and illustrated with concrete examples.'
    ],
    acquis: 'Knowing the legal limits to respect before analysing personal data.',
    alt: 'Cover of the presentation: a record of personal data processing activities',
    documents: ['Presentation']
  },
  'serie-uranium': {
    titre: 'Forecasting the price of uranium',
    date: 'November 2025',
    resume: 'Analysis of a fifteen-year time series and a forecast for the next fourteen months.',
    contexte: 'Play the role of forecasters for the International Monetary Fund, working from the price of uranium.',
    demarche: [
      'We described the series, studied its seasonality, then compared several trend models.',
      'We chose the quadratic trend, the closest to the data, and adjusted the forecast with the seasonal coefficients.'
    ],
    resultat: 'A monthly forecast from November 2025 to December 2026, presented in a four-page note.',
    acquis: 'Choosing a forecasting model on a measurable criterion and explaining it in a short note.',
    alt: 'Line chart of the uranium price since 2011, with the forecast for the next fourteen months in red',
    documents: ['Forecast note', 'Calculation workbook (.xlsx)']
  },
  'etl-talend': {
    titre: 'Loading a sales data warehouse with Talend',
    date: 'November 2025',
    resume: 'A complete ETL pipeline that turns source files into a star schema ready for analysis.',
    contexte: 'Case study: build the processing pipeline that loads a star schema for sales management.',
    demarche: [
      'Starting from CSV files, I developed one Talend job per dimension (time, product, customer, supplier), then the job for the fact table.',
      'Launcher jobs run the whole set in the right order.'
    ],
    acquis: 'Understanding in practice what a data warehouse is for and how jobs are scheduled, which I also find in my work-study position.',
    alt: 'Talend job: dimensions and sales are joined, then split into valid sales and rejects',
    documents: ['Case study brief', 'Talend project (.zip)']
  },
  'clinique-dentaire': {
    titre: 'Database for a dental clinic',
    date: 'December 2025',
    resume: 'Modelling and creation of a database to manage patients, treatments, payments and equipment.',
    contexte: 'Case study: the Dentissimo dental clinic wants to modernise its management and bring all its information together in an Oracle database.',
    demarche: [
      'We analysed the needs, then identified the entities and their relationships in a conceptual model.',
      'We created the Oracle database in SQL with its integrity constraints, a dataset and operational queries.'
    ],
    acquis: 'Going from a business need to a consistent data model.',
    alt: 'Extract from the conceptual model: patients, medical procedures, treatments and payments',
    documents: ['Project brief', 'Models and SQL scripts (.zip)']
  },
  'vba-apps-script': {
    titre: 'Measuring the satisfaction of future students',
    date: 'December 2025',
    resume: 'Automated collection of questionnaires, and a dashboard about the events that introduce the degree.',
    contexte: 'Automate the collection and analysis of feedback gathered at events that present the degree.',
    demarche: [
      'We created forms in HTML and VBA. Google Apps Script saves the answers in Google Sheets, then VBA analyses them in Excel.',
      'A dashboard shows where the participants come from, their profile and how satisfied they are.'
    ],
    acquis: 'Connecting two office environments and automating a complete process.',
    alt: 'Dashboard: map of the departments the students come from, and their profile',
    documents: ['Dashboard', 'Project files (.zip)']
  },
  'api-webscraping': {
    titre: 'Weather and degrees: collecting data from the web',
    date: 'January 2026',
    resume: 'Two applications: a weather dashboard fed by an API, and a collection of courses from the Onisep website.',
    contexte: 'Collect online data automatically with two techniques, an API and web scraping, then draw useful indicators from it.',
    demarche: [
      'The first application queries the API of French weather observations (SYNOP). It shows five indicators, including a temperature map, for the whole of France or for Poitiers.',
      'The second uses BeautifulSoup to retrieve computing courses from the website of Onisep, the French careers guidance agency, then generates a web page of results.'
    ],
    acquis: 'Choosing between an API and scraping, and making automated collection reliable.',
    alt: 'Map of weather stations in France, coloured by average temperature',
    documents: ['Project brief', 'Source code (.zip)']
  },
  'je-filme-ma-formation': {
    titre: 'Je filme ma formation: my degree on film',
    date: 'January 2026',
    resume: 'A video that introduces the BUT in Data Science, made for a national competition.',
    contexte: 'Enter the national competition “Je filme ma formation” (“I film my degree”) with a video about the BUT in Data Science.',
    demarche: [
      'We started from a simple idea: having no idea. We then wrote the script and planned the shoot.',
      'We filmed on a smartphone and edited the video in Canva.'
    ],
    acquis: 'Telling the story of a technical degree to people who know nothing about it.',
    alt: 'Still from the video: three students working together at a computer',
    documents: ['The competition video']
  },
  'sig-mcdonalds': {
    titre: 'Where to open a restaurant? A mapping study',
    date: 'March 2026',
    resume: 'Maps and analysis of where McDonald’s restaurants are located, from the whole of France down to Poitou-Charentes.',
    contexte: 'Fictional case: help the managers of a fast-food chain advise future franchisees.',
    demarche: [
      'We cleaned and combined data on restaurants, municipalities (Insee) and the rail network (SNCF).',
      'In QGIS, we mapped the density of restaurants by department, then the population living within 15 km of each restaurant.'
    ],
    acquis: 'Using geography to support a decision about location.',
    alt: 'Map of France showing the density of McDonald’s restaurants by department',
    documents: ['Report and maps']
  },
  'metapolis': {
    titre: 'MétaPolis: comparing French cities',
    date: 'March 2026',
    resume: 'An online application that compares two cities on population, employment, housing and weather.',
    contexte: 'Let anyone compare two French cities of more than 20,000 inhabitants on several themes.',
    demarche: [
      'The application combines Insee files (employment, housing) with the OpenDataSoft and Open-Meteo APIs. An AI API (Groq) writes a comparison text.',
      'We organised it into independent pages: home, city focus, employment, housing, weather and comparison. This way, the loading and calculation functions are reused.'
    ],
    resultat: 'A public application that runs directly in the browser.',
    acquis: 'Designing a maintainable application that combines local data and external services.',
    alt: 'MétaPolis home page: number of cities shown, total population and map',
    documents: ['Open the application (in French)', 'Screenshots of the application']
  }
};

/* Compétences et apprentissages critiques du BUT Science des données */
const COMPETENCES_EN = {
  1: 'Processing data for decision-making',
  2: 'Analysing data statistically',
  3: 'Making work count in a professional context',
  4: 'Developing a decision-support tool'
};

const APPRENTISSAGES_EN = {
  'AC11.01': 'Interpret correctly, and take into account, the needs of the sponsor or client',
  'AC11.02': 'Follow notation conventions',
  'AC11.03': 'Know the syntax of the languages and how to use it',
  'AC11.04': 'Recognise the importance of mastering the structure of the data to be used',
  'AC11.05': 'Understand basic algorithmic structures and when to use them',
  'AC11.06': 'Become aware of the value of programming',
  'AC12.01': 'Realise that data sources have their own characteristics to consider (variation, accuracy, updates...)',
  'AC12.02': 'Understand that a correct analysis can only come from clean, prepared data',
  'AC12.03': 'Understand the value of numerical and graphical summaries for describing a statistical variable',
  'AC12.04': 'Understand the value of numerical and graphical summaries for showing links between variables',
  'AC12.05': 'Understand the value of using a probabilistic model',
  'AC12.06': 'Grasp the idea of sampling variation, in particular through probabilistic simulations',
  'AC13.01': 'Learn about the biases that arise when setting up a survey',
  'AC13.02': 'Identify the importance of putting data into context',
  'AC13.03': 'Recognise the importance of highlighting key results through relevant indicators',
  'AC13.04': 'When presenting results, recognise the importance of also explaining the approach taken',
  'AC13.05': 'Understand the benefits of data visualisation and infographics',
  'AC13.06': 'Recognise the importance of precise, nuanced wording when communicating results in French and in a foreign language',
  'AC21.01': 'Understand how a company’s data is organised',
  'AC21.02': 'Realise the central and specific role of the data warehouse in the decision-support chain',
  'AC21.03': 'Identify and solve the problems of integrating complementary, heterogeneous sources',
  'AC21.04': 'Understand the need to test, correct and document a program',
  'AC21.05': 'Appreciate the value of existing software components and know how to use them',
  'AC22.01': 'Become aware of the difference between statistical modelling and exploratory analysis',
  'AC22.02': 'Grasp what is specific about analysing time-based data',
  'AC23.01': 'Grasp the value of proactively drawing on business resources related to the environment (including economic, international...)',
  'AC23.02': 'Know how to defend one’s choices of analysis',
  'AC23.03': 'Grasp the need to choose relevant indicators to communicate results',
  'AC23.04': 'Become aware of the rigour required in one’s work and in communicating about it',
  'AC23.05': 'Understand what is at stake in professional relationships adapted to the other person and their culture',
  'AC24.01VCOD': 'Understand the fundamental role of analysing needs and existing systems in a decision-support project',
  'AC24.02VCOD': 'See what is at stake in automating a set of tasks and making them interoperable',
  'AC24.03VCOD': 'Become aware of the differences between tools (software, languages) in order to choose the most suitable one',
  'AC24.04VCOD': 'Understand the life cycle of an IT project'
};

/* Remplace les textes français par leur traduction */
PROJETS.forEach(p => {
  const { documents = [], ...textes } = TRADUCTIONS[p.id] || {};
  Object.assign(p, textes);
  documents.forEach((titre, i) => { if (p.documents[i]) p.documents[i].titre = titre; });
});
Object.assign(COMPETENCES, COMPETENCES_EN);
Object.assign(APPRENTISSAGES, APPRENTISSAGES_EN);
