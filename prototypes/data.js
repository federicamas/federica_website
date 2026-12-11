// Shared data for all prototypes. It comes from the CV, Google Scholar and the owner's own answers.
// Dates are decimal years: m(2020, 4) means April 2020.
// Fields marked "estimate" or "guess" are approximate, and the page must say so where they are shown.

const m = (y, mo) => y + (mo - 1) / 12;
const range = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);

window.CAREER = {
  person: {
    name: 'Federica Mascolo',
    roleNow: 'Data scientist at SWISS (Lufthansa Group), from January 2027',
    background: 'PhD economist (University of St. Gallen): causal inference, causal machine learning, microeconometrics',
    contactEmail: 'federica.mascolo@unisg.ch', // the ONLY personal detail allowed on the site
    links: { scholar: 'https://scholar.google.com/citations?user=HNkJbvAAAAAJ' },
    interests: ['hiking', 'traveling', 'cooking', 'gardening'],
  },

  // The main activity at each moment, contiguous in time.
  // dsShare = share of working time spent on data science / ML, from 0 to 1.
  // These are the owner's own rough estimates (confirmed by her), except the SWISS value, which is a guess.
  periods: [
    {a: m(2014, 9),  b: m(2017, 9),  dsShare: 0.00, kind: 'study', title: 'BSc Economics', org: 'University of Bologna', when: 'Sep 2014 – Jul 2017', city: 'Bologna', note: 'Final grade 109/110'},
    {a: m(2017, 9),  b: m(2019, 5),  dsShare: 0.15, kind: 'study', title: 'MSc Economics', org: 'University of Bologna', when: 'Sep 2017 – Dec 2019', city: 'Bologna', note: '110/110 cum laude; exchange at VU Amsterdam, Sep–Dec 2018'},
    {a: m(2019, 5),  b: m(2019, 10), dsShare: 0.70, kind: 'work',  title: 'Research assistant', org: 'University of Bologna', when: 'May – Sep 2019', city: 'Bologna', note: 'Built end-to-end machine-learning pipelines on student administrative data to predict and reduce dropout'},
    {a: m(2019, 10), b: m(2020, 1),  dsShare: 0.15, kind: 'study', title: 'MSc Economics (final term)', org: 'University of Bologna', when: 'Sep 2017 – Dec 2019', city: 'Bologna', note: '110/110 cum laude'},
    {a: m(2020, 1),  b: m(2020, 4),  dsShare: 0.10, kind: 'work',  title: 'Teaching: Intermediate Macroeconomics (Master)', org: 'Johns Hopkins SAIS', when: 'Jan – Mar 2020', city: 'Bologna'},
    {a: m(2020, 4),  b: m(2021, 4),  dsShare: 0.80, kind: 'work',  title: 'Trainee, Monetary Policy Data Center', org: 'European Central Bank', when: 'Apr 2020 – Mar 2021', city: 'Frankfurt', note: 'Automated validation and update pipelines for loan-level data (PySpark, SQL); cleaned and maintained firm-level data (Orbis)'},
    {a: m(2021, 4),  b: m(2022, 1),  dsShare: 0.60, kind: 'work',  title: 'Research analyst, Monetary Policy Data Center', org: 'European Central Bank', when: 'Apr – Dec 2021', city: 'Frankfurt', note: 'Quality of ECB microdata on banks, firms and loans; analysis and charts for Governing Council reports and press conferences; research on loan guarantees'},
    {a: m(2022, 1),  b: m(2022, 3),  dsShare: 0.85, kind: 'work',  title: 'External consultant, Economics Department', org: 'OECD', when: 'Jan – Feb 2022', note: 'Text-analysis tool that classifies OECD macro-policy abstracts into policy categories'},
    {a: m(2022, 3),  b: m(2024, 6),  dsShare: 0.50, kind: 'both',  title: 'PhD in Economics and Econometrics', org: 'University of St. Gallen (Swiss Institute for Empirical Economic Research)', when: 'Feb 2022 – Dec 2026', city: 'Zürich', note: 'Causal machine learning on Swiss unemployment microdata (SECO, BFS): heterogeneous effects of labour-market programmes, turned into targeting rules'},
    {a: m(2024, 6),  b: m(2024, 10), dsShare: 0.50, kind: 'work',  title: 'PhD internship', org: 'European Bank for Reconstruction and Development', when: 'Jun – Sep 2024', city: 'London', note: 'Firm-level data on 1.8 million firms (Orbis); contributed to the Transition Report on industrial policies and firms'},
    {a: m(2024, 10), b: m(2027, 1),  dsShare: 0.50, kind: 'both',  title: 'PhD in Economics and Econometrics', org: 'University of St. Gallen (Swiss Institute for Empirical Economic Research)', when: 'Feb 2022 – Dec 2026', city: 'Zürich', note: 'Causal machine learning on Swiss unemployment microdata (SECO, BFS): heterogeneous effects of labour-market programmes, turned into targeting rules'},
    {a: m(2027, 1),  b: 2028,        dsShare: 0.80, kind: 'work',  future: true, dsShareIsGuess: true, title: 'Data scientist', org: 'SWISS (Lufthansa Group)', when: 'from January 2027', city: 'Zürich', note: 'The next chapter'},
  ],

  // Lanes for an overview: what she studied, and where she worked.
  studies: [
    {a: m(2014, 9), b: m(2017, 8), label: 'BSc Economics', short: 'BSc', place: 'Bologna'},
    {a: m(2017, 9), b: m(2020, 1), label: 'MSc Economics', short: 'MSc', place: 'Bologna'},
    {a: m(2018, 9), b: m(2019, 1), label: 'Exchange semester', short: 'exchange', place: 'Amsterdam'},
    {a: m(2022, 2), b: m(2027, 1), label: 'PhD Economics & Econometrics', short: 'PhD', place: 'St. Gallen'},
  ],
  jobs: [
    {a: m(2019, 5), b: m(2019, 10), label: 'Research assistant', short: 'RA', org: 'University of Bologna'},
    {a: m(2020, 1), b: m(2020, 4),  label: 'Teaching macro', short: 'SAIS', org: 'Johns Hopkins SAIS'},
    {a: m(2020, 4), b: m(2022, 1),  label: 'Monetary Policy Data Center', short: 'ECB', org: 'European Central Bank'},
    {a: m(2022, 1), b: m(2022, 3),  label: 'External consultant', short: 'OECD', org: 'OECD'},
    {a: m(2024, 6), b: m(2024, 10), label: 'PhD internship', short: 'EBRD', org: 'EBRD'},
    {a: m(2027, 1), b: 2028,        label: 'Data scientist', short: 'SWISS', org: 'SWISS (Lufthansa Group)', future: true},
  ],

  // Cities where she lived. Amsterdam and London were temporary.
  moves: [
    {t: m(2014, 9),  city: 'Bologna'},
    {t: m(2018, 9),  city: 'Amsterdam', temporary: true},
    {t: m(2019, 1),  city: 'Bologna'},
    {t: m(2020, 4),  city: 'Frankfurt'},
    {t: m(2022, 2),  city: 'Zürich'},
    {t: m(2024, 6),  city: 'London', temporary: true},
    {t: m(2024, 10), city: 'Zürich'},
  ],

  // Research outputs. Only the published and preprint entries are on Google Scholar.
  // More papers in progress will be added later; leave room in the design for them.
  papers: [
    {t: m(2021, 11), status: 'working paper', title: 'Loan guarantees and credit-risk reallocation', titleIsPlaceholder: true, venue: 'ECB working paper', authors: 'F. Mascolo et al.', field: 'econ'},
    {t: m(2024, 7),  status: 'published', title: 'Enabling decision making with the modified causal forest: Policy trees for treatment assignment', authors: 'H. Bodory, F. Mascolo, M. Lechner', venue: 'Algorithms 17 (7), 318, 2024', field: 'mix'},
    {t: m(2024, 10), status: 'preprint', title: 'From average effects to targeted assignment: a causal machine learning analysis of Swiss active labor market policies', authors: 'F. Mascolo, N. Bearth, F. Muny, M. Lechner, J. Mareckova', venue: 'arXiv:2410.23322', url: 'https://arxiv.org/abs/2410.23322', field: 'mix'},
    {t: m(2024, 11), status: 'report', title: 'Transition Report: industrial policies and firms (contribution)', authors: 'EBRD', venue: 'EBRD Transition Report 2024', field: 'econ'},
  ],
  // Things she built (data-science side).
  projects: [
    {t: m(2019, 8),  title: 'ML pipeline predicting student dropout', org: 'University of Bologna'},
    {t: m(2020, 9),  title: 'Automated validation pipelines for loan-level data (PySpark, SQL)', org: 'ECB'},
    {t: m(2021, 7),  title: 'Analysis and charts for ECB Governing Council reports and press conferences', org: 'ECB'},
    {t: m(2022, 2),  title: 'Text classifier for OECD macro-policy documents', org: 'OECD'},
  ],

  teaching: [
    {course: 'Intermediate Macroeconomics (Master)', org: 'Johns Hopkins SAIS', years: [2020], field: 'econ'},
    {course: 'Predictive Econometrics (MSc): machine-learning methods and model evaluation', org: 'University of St. Gallen', years: [2023, 2024, 2025, 2026], field: 'ds'},
    {course: 'Data Handling (BSc): APIs, data cleaning, data manipulation', org: 'University of St. Gallen', years: [2024, 2025, 2026], field: 'ds'},
    {course: 'Microeconomics (BSc)', org: 'University of St. Gallen', years: [2024], field: 'econ'},
    {course: 'Econometrics (BSc): linear regression, causal inference, empirical methods', org: 'University of St. Gallen', years: [2026], field: 'econ'},
  ],

  volunteering: [
    {years: range(2019, 2022), title: 'Poliferie', note: 'Higher-education outreach to students across Italy; designed and analysed pre/post surveys'},
    {years: [2026, 2027], title: 'Women in Data Science, Zurich', note: 'Vice President; curates speakers for conferences and workshops on data science and AI'},
  ],

  // Tools and methods by year. field: econ | ds | mix (causal ML is where the two meet).
  // She confirmed that programming tools started in 2020. The exact end years are my guesses.
  tools: [
    {id: 'theory',  label: 'economic theory',  field: 'econ', years: [...range(2014, 2020), 2024]},
    {id: 'metrics', label: 'econometrics',     field: 'econ', years: range(2015, 2026)},
    {id: 'policy',  label: 'policy analysis',  field: 'econ', years: range(2021, 2026)},
    {id: 'stata',   label: 'Stata',            field: 'econ', years: range(2020, 2026)},
    {id: 'cml',     label: 'causal ML',        field: 'mix',  years: range(2022, 2026)},
    {id: 'ml',      label: 'machine learning', field: 'ds',   years: [2019, ...range(2022, 2027)]},
    {id: 'python',  label: 'Python',           field: 'ds',   years: range(2020, 2027)},
    {id: 'r',       label: 'R',                field: 'ds',   years: range(2020, 2026)},
    {id: 'sql',     label: 'SQL',              field: 'ds',   years: [2020, 2021, 2027]},
    {id: 'pyspark', label: 'PySpark',          field: 'ds',   years: [2020, 2021]},
    {id: 'text',    label: 'text analysis',    field: 'ds',   years: [2022]},
  ],

  languages: ['Italian (native)', 'English (proficient)', 'German (basic)'],
};
