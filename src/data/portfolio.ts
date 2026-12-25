// ─────────────────────────────────────────────────────────────
//  SEMUA ISI WEBSITE ADA DI SINI.
//  Ganti teks di antara tanda kutip, simpan, dan halaman ikut berubah.
// ─────────────────────────────────────────────────────────────

export const profile = {
  first: 'Wilda',
  last: 'Nurjannah',
  role: 'System Integrator & AI Engineer',
  tagline: 'Developer with taste & personality',
  city: 'Jakarta, Indonesia',
  intro:
    'I connect applied AI and large language models to the enterprise systems that have to keep running.',
  about:
    'Tech-focused System Integrator and AI Engineer bridging the gap between advanced artificial intelligence and scalable enterprise operations. Proven track record in designing end-to-end API integrations, prototyping Large Language Model (LLM) solutions, and streamlining data workflows. Adept at translating complex business processes into technical user stories, and at collaborating cross-functionally to rapidly build, test, and deploy digital initiatives that enhance user experience and system efficiency.',
  email: 'wildanurjh@gmail.com',
  resume: '/Wilda-Nurjannah-Resume.pdf',
  links: [
    { label: 'GitHub', url: 'https://github.com/whannajrun' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/wildanurj/' },
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=3Sb-cDcAAAAJ&hl=id' },
  ],
};

export const proof = [
  { figure: '2nd', label: 'place, Build with Gemma Hackathon Jakarta 2026' },
  { figure: '7', label: 'publications in journals and international conferences' },
  { figure: '80%+', label: 'precision and recall in real-time object detection' },
  { figure: '3.85', label: 'GPA in Informatics Engineering, UIN Jakarta' },
];

// Urutan: terbaru dulu. "scene" memilih animasi di dalam gelembung.
export const experience = [
  {
    scene: 'routes',
    tab: 'Pelindo Solusi Digital',
    role: 'System Integrator',
    company: 'Pelindo Solusi Digital (PT Integrasi Logistik Cipta Solusi)',
    place: 'Jakarta, Indonesia',
    period: 'October 2026 – present',
    leads: ['Middleware', 'Databases', 'Collaboration'],
    points: [
      'Developed and maintained enterprise middleware message flows using IBM App Connect Enterprise (ACE) and ESQL to transform JSON payloads and synchronize multi-terminal port operational data.',
      'Implemented database integration logic against Oracle databases and conducted root-cause troubleshooting using DBeaver and ACE Flow Exerciser to resolve staging and production issues.',
      'Collaborated with cross-functional engineering and business stakeholders to translate operational requirements into integration workflows, support UI design tasks in Figma, and streamline multi-terminal operational reporting.',
    ],
    tools: ['IBM ACE', 'ESQL', 'JSON', 'Oracle DB', 'DBeaver', 'Figma'],
  },
  {
    scene: 'containers',
    tab: 'Pelabuhan Indonesia',
    role: 'Enterprise Architect Intern',
    company: 'PT Pelabuhan Indonesia (Persero)',
    place: 'Jakarta, Indonesia',
    period: 'July – September 2026',
    leads: ['Data analysis', 'REST APIs', 'Requirements'],
    points: [
      'Processed and analyzed operational container data using Python (Pandas) to support data-driven decision-making within the Enterprise Architecture team.',
      'Developed and deployed REST API services using IBM App Connect Enterprise to facilitate data integration across port operation systems.',
      'Participated in alignment meetings with stakeholders to document system requirements and map business processes.',
    ],
    tools: ['Python', 'Pandas', 'IBM ACE', 'REST API'],
  },
  {
    scene: 'assets',
    tab: 'XLSMART',
    role: 'AI Product Development Intern',
    company: 'PT XLSMART Telecom Sejahtera Tbk',
    place: 'Jakarta, Indonesia',
    period: 'August – September 2024',
    leads: ['Dataset', 'Detection model'],
    points: [
      'Spearheaded the end-to-end curation, scraping, and annotation of a high-quality dataset containing 10,000+ assets, supporting the rapid development of computer vision initiatives.',
      'Optimized and deployed a real-time object detection model, driving precision and recall to 80% through iterative testing and fine-tuning to automate operational monitoring.',
    ],
    tools: ['Computer vision', 'Object detection', 'Dataset curation', 'Fine-tuning'],
  },
  {
    scene: 'lecture',
    tab: 'UIN Jakarta',
    role: 'Artificial Intelligence Assistant Lecturer',
    company: 'UIN Syarif Hidayatullah Jakarta',
    place: 'Jakarta, Indonesia',
    period: 'September 2023 – January 2024',
    leads: ['Curriculum', 'Data science', 'Models'],
    points: [
      'Developed a new curriculum for the Artificial Intelligence course, built on current machine learning and deep learning fundamentals.',
      'Taught data science from preprocessing to modelling and evaluation, for handling many kinds of datasets.',
      'Taught regression, clustering, classification, basic neural networks (CNN, RNN-LSTM), and an introduction to ensemble learning.',
    ],
    tools: ['Machine learning', 'Deep learning', 'Data science'],
  },
];

// Satu blok = satu kartu yang bisa digeser. Tambah penghargaan baru dengan menyalin
// blok terakhir. "scene" boleh 'letter' (isi "sheet"), 'pii', 'story', atau 'medal'.
// Program dan kegiatan sukarela, tampil di bawah pendidikan.
export const programs = [
  {
    title: 'Machine Learning Path Cohort', org: 'Bangkit, led by Google, GoTo, and Traveloka', period: 'February – July 2022',
    points: ['Mastered core Python programming and deep learning architectures using the TensorFlow framework.', 'Developed and deployed machine learning models to solve real-world problems in a collaborative capstone project.', 'Strengthened English communication, time management, and cross-functional teamwork.'],
  },
  {
    title: 'Secretary, HIMTI TIME 2021', org: 'HIMTI UIN Syarif Hidayatullah Jakarta', period: 'August – October 2021',
    points: ['Volunteered for the event where all HIMTI staff evaluate their progress after half a year of work.', 'Managed its documents, including the event proposal, budget plan, and accountability report.'],
  },
];

export const awards = [
  {
    scene: 'letter',
    sheet: { big: '2nd place', sub: 'Google Office Jakarta', rows: [['Sprint', '3 hours'], ['Model', 'Gemma 4'], ['Context', '256K']], flower: 'lily-cluster' },
    title: 'Build with Gemma Hackathon Jakarta',
    rank: '2nd Place Winner',
    context: 'GDG Cloud Jakarta, Google Office Jakarta. August 2026',
    points: [
      'Architected and rapidly prototyped a multimodal comparative legal analysis and audit platform leveraging Generative AI within a highly constrained 3-hour agile sprint.',
      'Implemented advanced prompt engineering and utilized the Gemma 4 LLM (256K context window) to automate complex document analysis, demonstrating hands-on capability in deploying AI solutions for critical use cases.',
    ],
    tools: ['Gemma 4', 'Prompt engineering', 'Multimodal AI', 'Generative AI'],
    link: { label: 'See the announcement', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7489936701511856128/' },
  },
  {
    scene: 'pii',
    title: 'Data Science National Tournament',
    rank: 'Top 4 Finalist',
    context: 'Cybertrend Academy. December 2023',
    points: [
      'Architected a PII (Personally Identifiable Information) detection system for document images, leveraging OCR and Levenshtein distance algorithms to automate sensitive data redaction.',
      'Mitigated data leakage risks by engineering a robust pipeline to identify and protect personal information within unstructured image data.',
    ],
    tools: ['Python', 'OCR', 'Levenshtein distance'],
    link: { label: 'View certificate', url: 'https://drive.google.com/file/d/1z6gL1c7WesEMlHhMtINw5uS9p4xOwbue/view?usp=sharing' },
  },
  {
    scene: 'medal',
    medal: 'Scholar',
    title: 'Fast Track Data Analytics',
    rank: 'Scholarship Graduate',
    context: 'Digital Skola. December 2023',
    points: ['Graduated from the Fast Track Data Analytics scholarship program issued by Digital Skola.'],
    tools: ['Data analytics'],
    link: { label: 'View certificate', url: 'https://drive.google.com/file/d/1ySkPlr_ezdngTXCOqAFwWvBlwI5HPVYI/view' },
  },
  {
    scene: 'story',
    title: 'Eksplorasi RTBnya Jakarta Writing Competition',
    rank: '2nd Winner',
    context: 'Dinas Sumber Daya Air Jakarta and Komunitas Jejak Warna. July 2023',
    points: ['Won 2nd place in the short story category with \u201cHarta yang Paling Berharga\u201d, a story that tells people they are precious as they are.', 'A first competition entry, 13 years after writing a first story, \u201cKitty\u2019s New Guitar\u201d.'],
    tools: ['Creative writing', 'Short story'],
  },
  {
    scene: 'letter',
    sheet: { big: 'Top 10', sub: 'National level', rows: [['Rank', '8th'], ['Track', 'AI'], ['Year', '2022']], flower: 'bloom-lilac' },
    title: 'Huawei ICT Competition, National Level',
    rank: 'Top 10, AI Track Student',
    context: 'Huawei. December 2022',
    points: ['Ranked 8th in Artificial Intelligence Development, student track, at the national level of the Huawei ICT Competition 2022.'],
    tools: ['Artificial intelligence'],
  },
  {
    scene: 'letter',
    sheet: { big: '3rd place', sub: 'KSEI AkSES LIPIA', rows: [['App', 'Mima'], ['Field', 'Fintech'], ['Year', '2022']], flower: 'bloom-blush' },
    title: 'Sharia Economics Hackathon',
    rank: '3rd Winner',
    context: 'KSEI AkSES LIPIA Jakarta. October 2022',
    points: ['Developed \u201cMima\u201d, a Sharia-compliant fintech application for strategic asset management, helping students and the younger generation with personal budgeting and long-term finances.'],
    tools: ['Fintech', 'Personal finance'],
  },
];

export const projects = {
  helomet: {
    title: 'Helomet V2',
    rank: 'AI Engineer, Computer Vision',
    context: 'X-CAMP Rumah IoT Indonesia. August 2024',
    points: [
      'Developed a real-time multi-class object detection system using the YOLO (You Only Look Once) architecture to enhance safety monitoring in IoT environments.',
      'Achieved a robust performance with precision and recall scores exceeding 80%, ensuring reliable detection and classification of safety equipment in dynamic settings.',
    ],
    tools: ['YOLO', 'Computer vision', 'IoT'],
  },
  rfid: {
    title: 'RFID System Administration & Data Management',
    rank: 'Data Operations',
    context: 'Bintaro Jaya. April 2026 – now',
    points: [
      'Managed the end-to-end data synchronization for an RFID-based identification system in Bintaro Jaya, ensuring 100% accuracy in mapping user profiles to unique hardware identifiers.',
      'Maintained database integrity to support real-time authentication and logging, ensuring the system functioned reliably for daily operations.',
    ],
    tools: ['SQL', 'RFID', 'Data operations'],
  },
  indqner: {
    title: 'IndQNER',
    rank: 'Data Annotator',
    context: 'Indonesian benchmark dataset from the Indonesian translation of the Quran. June 2022',
    points: [
      'Collaborated in developing a specialized NER benchmark dataset for the Indonesian translation of the Quran, contributing to the NusaCrowd global initiative for Indonesian NLP resources.',
      'Executed manual annotation of 3,117 sentences and 62,027 tokens across 20 entity categories using Tagtog and the BIO tagging format.',
    ],
    tools: ['NLP', 'NER', 'Tagtog', 'BIO format'],
  },
  evolvia: {
    title: 'Evolvia',
    rank: 'Team Leader',
    context: 'Garuda Hacks 4.0. July \u2013 August 2023',
    points: [
      'Led a team of three to build an application that helps people through a quarter-life crisis by improving their routines, one small step at a time.',
      'The team\u2019s Lifestyle Detection asks six questions about sleep, phone use, and breakfast, then finds your group with PCA and K-Means clustering.',
    ],
    tools: ['K-Means', 'Python', 'Flask', 'Bootstrap', 'Figma'],
    link: { label: 'See the code', url: 'https://github.com/Evolvia-Garuda-Hacks' },
  },
};

export const publications = [
  { year: '2024', topic: 'Computer vision', short: 'Food detection', summary: 'Combining transfer-learned models into an ensemble to detect Indonesian traditional food.', title: 'Ensemble Learning Development Based on Transfer Learning for Indonesian Traditional Food Detection', venue: 'Jurnal Teknik Informatika, Vol. 17 No. 2, October 2024', url: 'https://journal.uinjkt.ac.id/ti/article/view/35034' },
  { year: '2023', topic: 'Time series', short: 'LSTM forecasting', summary: 'Comparing LSTM variants on the IDR/USD exchange rate, validated with a rolling window.', title: 'LSTM Variants Comparison for Exchange Rate IDR/USD Forecasting with Rolling Window Cross Validation', venue: '8th International Conference on Informatics and Computing (ICIC), December 2023', url: 'https://ieeexplore.ieee.org/abstract/document/10382094' },
  { year: '2023', topic: 'Bioinformatics', short: 'Virus classification', summary: 'Telling SARS-CoV-2, Zika, Ebola, and MERS apart from their DNA sequences with a bidirectional GRU.', title: 'A Deep Learning Approach to Outbreak Virus Classification: Utilizing Bidirectional GRU on DNA Sequence of SARS-CoV-2, Zika, Ebola, and MERS', venue: '11th International Conference on Cyber and IT Service Management, November 2023', url: 'https://ieeexplore.ieee.org/abstract/document/10455546' },
  { year: '2023', topic: 'Computer vision', short: 'Small datasets', summary: 'Using augmentation and transfer learning to classify Indonesian traditional foods from a small dataset.', title: 'Enhancing Small Dataset Performance: Data Augmentation and Transfer Learning in Indonesian Traditional Foods Classification', venue: '11th International Conference on Cyber and IT Service Management, November 2023', url: 'https://ieeexplore.ieee.org/abstract/document/10455369/' },
  { year: '2022', topic: 'Bioinformatics', short: 'Literature review', summary: 'A systematic review of machine and deep learning methods that predict viruses from DNA sequences.', title: 'Systematic Literature Review: Virus Prediction Based on DNA Sequences using Machine Learning and Deep Learning Method', venue: '10th International Conference on Cyber and IT Service Management, November 2022', url: 'https://ieeexplore.ieee.org/abstract/document/9935921' },
  { year: '2022', topic: 'Chatbots', short: 'Telegram bot', summary: 'A Telegram Bot API project for spreading Islamic knowledge.', title: 'The Development of Telegram Bot API to Maximize the Dissemination Process of Islamic Knowledge in 4.0 Era', venue: 'Jurnal Teknik Informatika, Vol. 15 No. 1, June 2022', url: 'https://journal.uinjkt.ac.id/ti/article/view/24915' },
  { year: '2022', topic: 'Chatbots', short: 'WhatsApp chatbot', summary: "A Node.js WhatsApp chatbot for digital da'wah media.", title: "WhatsApp Chatbot Using Node.js for a Da'wah Media Digitalization", venue: '9th International Conference on Cyber and IT Service Management, September 2022', url: 'https://ieeexplore.ieee.org/abstract/document/9588846' },
];

// "Label: isi" menjadi satu baris di kartu Skills.
export const skills = [
  { title: 'Artificial intelligence', items: ['Generative AI: Prompt engineering, Ollama', 'Language: NLP and LLMs (Transformers, T5, BERT)', 'Vision: Object detection (YOLO, OCR) and image processing (CNN, transfer learning, ensemble learning)', 'Agentic AI: Google AI Studio, Claude'] },
  { title: 'System integration and cloud', items: ['Middleware: IBM App Connect, IBM MQ', 'APIs: REST API configuration, FastAPI, JSON, Postman', 'Data flow: Data flow management', 'Cloud: Google Cloud Platform (Vertex AI, Cloud Run)'] },
  { title: 'Data and workflow automation', items: ['Python: Pandas, NumPy, TensorFlow', 'SQL: PostgreSQL, SQL Server, Oracle', 'Pipelines: Data wrangling, pipeline automation', 'Insight: Data visualization'] },
  { title: 'Delivery and collaboration', items: ['Method: Agile/Scrum fundamentals', 'Planning: Requirement gathering, stakeholder alignment', 'Teamwork: Cross-functional team coordination', 'Tools: GitLab, GitHub, Figma'] },
];

export const education = {
  school: 'Islamic State University (UIN) Syarif Hidayatullah Jakarta',
  degree: 'Informatics Engineering',
  period: 'Sep 2019 – Feb 2026',
  gpa: '3.85',
  certificate: { title: 'Fast Track Data Analytics Scholarship Graduate', issuer: 'Digital Skola', year: 'December 2023', url: 'https://drive.google.com/file/d/1ySkPlr_ezdngTXCOqAFwWvBlwI5HPVYI/view' },
  languages: [
    { name: 'Indonesian', level: 'Native' },
    { name: 'English', level: 'Professional working proficiency' },
  ],
};
