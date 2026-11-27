export const profile = {
  name: 'Sumegar Radhakrishnan',
  github: 'https://github.com/Sumegar12',
  linkedin: 'https://www.linkedin.com/in/sumegar-radhakrishnan-9694bb43a/',
  email: 'sumegar0212@gmail.com',
  phone: '+917397552020',
  phoneDisplay: '+91 73975 52020',
  // Set to e.g. '/resume.pdf' after placing the real PDF in /public. While null, no Resume button is shown.
  resume: null as string | null,
}

export const nav = [
  ['about', 'About'], ['journey', 'Journey'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['experience', 'Experience'], ['education', 'Education'], ['certs', 'Certifications'],
  ['beyond', 'Beyond'], ['lab', 'Lab'], ['contact', 'Contact'],
] as const

export const skillGroups: Record<string, { items: string[]; note: string }> = {
  Programming: { items: ['Python', 'PHP', 'SQL'], note: 'Languages used across coursework, the internship and projects.' },
  'Data & Analytics': { items: ['Excel', 'Power BI', 'Data Analysis'], note: 'Turning raw data into something people can read.' },
  'Machine Learning': { items: ['Machine Learning', 'Predictive Modeling', 'Scikit-learn'], note: 'Used in the churn and predictive maintenance projects.' },
  Databases: { items: ['DBMS', 'Database Design', 'SQL Queries'], note: 'Applied in the Insurance Management System.' },
  Tools: { items: ['Git', 'GitHub', 'Streamlit'], note: 'Version control and quick interactive apps.' },
}

export const learning = ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Data Cleaning', 'Exploratory Data Analysis', 'Data Visualization', 'PostgreSQL', 'Advanced SQL', 'Statistics']

export type Project = {
  id: 'churn' | 'maintenance' | 'insurance'; no: string; category: string; title: string; tagline: string
  desc: string; tech: string[]; repo: string; hue: string; sections: [string, string][]
}

export const projects: Project[] = [
  {
    id: 'churn', no: '01', category: 'Machine Learning · Analytics', title: 'Customer Churn Prediction',
    tagline: 'Predicting which customers are likely to leave.',
    desc: 'A machine learning model that predicts customer churn using data analysis and predictive modeling, paired with an interactive Streamlit application.',
    tech: ['Python', 'Machine Learning', 'Scikit-learn', 'Streamlit', 'Data Analysis'],
    repo: 'https://github.com/Sumegar12/customer-churn-prediction', hue: '#7c5cff',
    sections: [
      ['Overview', 'A churn prediction project that combines data analysis, predictive modeling and a Streamlit interface.'],
      ['Problem', 'Customers leaving is costly, and spotting likely churners early gives teams a chance to respond.'],
      ['Objective', 'Predict customer churn from customer data using a machine learning model.'],
      ['Approach', 'Analyse the data, build a predictive model with Scikit-learn, and expose it through an interactive app.'],
      ['Technologies', 'Python, Scikit-learn, Streamlit, Machine Learning, Data Analysis.'],
      ['Application', 'A Streamlit application that lets a user interact with the model.'],
      ['Learning outcomes', 'Working through a full loop: data, model, and a usable interface.'],
      ['Future improvements', 'Ideas to explore: deeper model evaluation and richer visualisation as the data skills below mature.'],
    ],
  },
  {
    id: 'maintenance', no: '02', category: 'Machine Learning · Industrial', title: 'Predictive Maintenance using ML',
    tagline: 'Anticipating equipment failure before it happens.',
    desc: 'A machine learning model that predicts equipment failures using Python and Scikit-learn, enabling proactive maintenance through predictive analysis, with a Streamlit app for failure prediction and visualization.',
    tech: ['Python', 'Scikit-learn', 'Machine Learning', 'Streamlit'],
    repo: 'https://github.com/Sumegar12/predictive-maintenance-ml', hue: '#4ad8ff',
    sections: [
      ['Overview', 'A predictive maintenance project that forecasts equipment failures to support proactive upkeep.'],
      ['Problem', 'Unplanned equipment failure is disruptive; predicting it lets maintenance happen on purpose, not by surprise.'],
      ['Objective', 'Predict equipment failures using Python and Scikit-learn.'],
      ['Approach', 'Build a machine learning model on equipment data and use its predictions for proactive maintenance.'],
      ['Technologies', 'Python, Scikit-learn, Machine Learning, Streamlit.'],
      ['Application', 'An interactive Streamlit app for failure prediction and visualization.'],
      ['Learning outcomes', 'Applying predictive analysis to a practical, real-world style problem.'],
      ['Future improvements', 'Ideas to explore: stronger data exploration and visualisation as Pandas and Seaborn skills grow.'],
    ],
  },
  {
    id: 'insurance', no: '03', category: 'Databases · Systems', title: 'Insurance Management System',
    tagline: 'Customers, policies and transactions in one database.',
    desc: 'A database-driven system to manage customer records, insurance policies and transactions, implementing database operations and queries for efficient data management.',
    tech: ['SQL', 'DBMS', 'Database Design', 'SQL Queries'],
    repo: 'https://github.com/Sumegar12/insurance-management-system', hue: '#ff4fd8',
    sections: [
      ['Overview', 'A database-driven application for managing customers, policies and transactions.'],
      ['Objective', 'Store and manage insurance data efficiently using database operations and queries.'],
      ['Database design', 'Structured around three core areas: customer records, insurance policies and transactions.'],
      ['Features', 'Management of customer records, policies and transactions through SQL operations and queries.'],
      ['Technologies', 'SQL, DBMS, Database Design, SQL Queries.'],
      ['Learning outcomes', 'Designing a relational structure and querying it for real data-management tasks.'],
      ['Future improvements', 'Ideas to explore: moving to PostgreSQL and practising Advanced SQL, both on the current learning list.'],
    ],
  },
]

export const certs = [
  { title: 'Introduction to Cybersecurity Essentials', issuer: 'IBM', date: '16 February 2026' },
  { title: 'Introduction to Cybersecurity Tools & Cyberattacks', issuer: 'IBM', date: '17 April 2026' },
]

export const journey = [
  { when: 'Ongoing', title: 'Integrated M.Tech, Software Engineering', text: 'Studying at VIT Vellore.' },
  { when: '1–31 Dec 2021', title: 'Internship at Caption Software Solutions', text: 'Built an Internship Portal Management System using PHP.' },
  { when: 'Date not listed', title: 'Academic projects', text: 'Machine learning and database projects, all on GitHub.' },
  { when: '16 Feb 2026', title: 'IBM: Cybersecurity Essentials', text: 'Certification completed.' },
  { when: '17 Apr 2026', title: 'IBM: Cybersecurity Tools & Cyberattacks', text: 'Certification completed.' },
  { when: 'Now', title: 'Building the data stack', text: 'Pandas, NumPy, PostgreSQL, statistics and more.' },
]
