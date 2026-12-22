export const PRACTICE_AREAS = [
  {
    title: 'Frontend Engineering',
    desc: 'Creating responsive, accessible, and fast web UIs using React, modern JavaScript, Tailwind CSS, and Framer Motion.'
  },
  {
    title: 'Backend & REST APIs',
    desc: 'Building secure, scalable microservices and RESTful API endpoints with Node.js, Express.js, and JWT authentication.'
  },
  {
    title: 'Database Architecture',
    desc: 'Designing and managing relational and NoSQL databases with MongoDB, Mongoose ORM, MySQL, and structured schemas.'
  },
  {
    title: 'AI & Machine Learning',
    desc: 'Integrating Python NLP pipelines, candidate ranking algorithms, pandas data analytics, and Streamlit prediction apps.'
  }
];

export const WORK_HISTORY = [
  {
    role: 'Software Developer',
    company: 'NavaNala Technologies Private Limited',
    location: 'Erode, Tamil Nadu | On-site',
    period: 'Jul 2026 – Present',
    type: 'Full-time',
    badge: 'Present Role',
    points: [
      'Developing Windows applications using C# and .NET.',
      'Working with Oracle databases(SQL Database), queries, joins, and stored procedures.',
      'Implementing CRUD operations and database integration.',
      'Applying OOP, exception handling, asynchronous programming, and debugging.',
      'Using Visual Studio and Git for application development.'
    ],
    tech: [ 'C#', '.NET', 'Oracle and SQL', 'Stored Procedures', 'OOP', 'Visual Studio', 'Git' ]
  },
  {
    role: 'Full Stack Developer Intern — MERN Stack',
    company: 'DCE Technology',
    location: 'Virudhunagar, Tamil Nadu | On-site',
    period: 'Dec 2025 – Apr 2026',
    type: 'Internship',
    badge: 'Completed',
    points: [
      'Developed an intelligent job recruitment portal using MERN stack.',
      'Built frontend interfaces using React.js, Tailwind CSS, and Vite.',
      'Developed REST APIs using Node.js and Express.js.',
      'Worked with MongoDB and Mongoose for database operations.',
      'Implemented JWT authentication and role-based authorization.',
      'Integrated Python NLP/ML for resume screening and candidate matching.',
      'Implemented job search, filtering, notifications, and interview scheduling.',
      'Deployed applications using Vercel, Render, and MongoDB Atlas.'
    ],
    tech: [
      'React.js',   'Tailwind CSS',
      'Vite',       'Node.js',
      'Express.js', 'MongoDB',
      'Mongoose',   'JWT',
      'Python ML',  'Vercel'
    ]
  }
];

export const EDUCATION_HISTORY = [
  {
    period: '2023 - 2026',
    degree: 'Bachelor of Science in Computer Science (B.Sc Computer Science)',
    institution: 'V.H.N.S.N College',
    location: 'Virudhunagar, Tamil Nadu',
    score: '77.81%',
    status: 'Graduating 2026',
    points: [
      'Rigorous core curriculum in Data Structures, Algorithms, DBMS, OOP, and Software Engineering principles.',
      'Developed end-to-end academic applications utilizing React, Node.js, Python, PHP, and MySQL.',
      'Actively engaged in inter-college technical hackathons, symposiums, and coding competitions.',
      'Acquired strong analytical problem-solving skills and modern software engineering practices.'
    ]
  },
  {
    period: '2022 - 2023',
    degree: 'Higher Secondary Certificate (HSC - 12th)',
    institution: 'KVS Higher Secondary School',
    location: 'Virudhunagar, Tamil Nadu',
    score: '76.66%',
    status: 'Completed',
    points: [
      'Completed Higher Secondary Education under State Board with major in Computer Science and Mathematics.',
      'Developed strong foundational programming logic, computer science fundamentals, and mathematics skills.'
    ]
  },
  {
    period: '2020 - 2021',
    degree: 'Secondary School Leaving Certificate (SSLC - 10th)',
    institution: 'KVS Higher Secondary School',
    location: 'Virudhunagar, Tamil Nadu',
    score: 'Pass',
    status: 'Completed',
    points: [
      'Completed Secondary Education under State Board with solid fundamentals in science, algebra, and logical analysis.'
    ]
  }
];

export const SKILL_DETAILS = [
  {
    name: 'Frontend',
    items: [
      {
        name: 'React.js',
        level: 'Advanced',
        tag: 'Library',
        points: [
          'Hooks, routing, reusable components',
          'Job Portal & this portfolio',
          'Firebase / REST integration'
        ]
      },
      {
        name: 'JavaScript',
        level: 'Advanced',
        tag: 'Language',
        points: [ 'ES6+, async/await, fetch', 'Used in every web project' ]
      },
      {
        name: 'Tailwind CSS',
        level: 'Advanced',
        tag: 'CSS Framework',
        points: [ 'Responsive, dark/light themes', 'This portfolio uses Tailwind v4' ]
      },
      { name: 'HTML5', level: 'Expert', tag: 'Markup', points: [ 'Semantic, accessible markup' ] },
      { name: 'CSS3', level: 'Expert', tag: 'Styling', points: [ 'Flexbox, Grid, animations' ] },
      { name: 'Bootstrap', level: 'Proficient', tag: 'UI Framework', points: [] }
    ]
  },
  {
    name: 'Backend & DB',
    items: [
      {
        name: 'Oracle Database',
        level: 'Advanced',
        tag: 'SQL / RDBMS',
        points: [ 'Daily work at NavaNala', 'Queries, joins, reports' ]
      },
      {
        name: 'SQL (Joins & SPs)',
        level: 'Advanced',
        tag: 'Stored Procedures',
        points: [ 'Stored procedures', 'Joins feeding RDLC reports' ]
      },
      {
        name: 'Node.js',
        level: 'Advanced',
        tag: 'Runtime',
        points: [ 'REST backend for Job Portal' ]
      },
      {
        name: 'Express.js',
        level: 'Advanced',
        tag: 'Framework',
        points: [ 'Routing, middleware, JWT auth' ]
      },
      { name: 'MongoDB', level: 'Advanced', tag: 'NoSQL DB', points: [ 'Job Portal data (Atlas)' ] },
      { name: 'MySQL', level: 'Proficient', tag: 'RDBMS', points: [] },
      { name: 'PostgreSQL', level: 'Proficient', tag: 'RDBMS', points: [] },
      {
        name: 'RESTful APIs',
        level: 'Advanced',
        tag: 'Architecture',
        points: [ 'Design, testing, JWT-secured' ]
      },
      {
        name: 'Postman & Thunder APIs',
        level: 'Advanced',
        tag: 'Testing',
        points: [ 'API testing & debugging' ]
      }
    ]
  },
  {
    name: 'Languages',
    items: [
      {
        name: 'C# & .NET',
        level: 'Advanced',
        tag: 'Windows & .NET',
        points: [ 'WinForms desktop apps', 'Telerik grids, RDLC reports' ]
      },
      {
        name: 'Python',
        level: 'Advanced',
        tag: 'Language',
        points: [ 'ML app with Scikit-Learn', 'Pandas, NumPy, NLP matching' ]
      },
      { name: 'Java', level: 'Proficient', tag: 'Language', points: [] },
      { name: 'PHP', level: 'Intermediate', tag: 'Web Scripting', points: [] }
    ]
  },
  {
    name: 'Tools & Analytics',
    items: [
      {
        name: 'Visual Studio',
        level: 'Advanced',
        tag: 'IDE',
        points: [ 'Main IDE for C# / .NET work' ]
      },
      {
        name: 'GitHub',
        level: 'Advanced',
        tag: 'Version Control',
        points: [ 'Version control, repos, README' ]
      },
      { name: 'VS Code', level: 'Expert', tag: 'Editor', points: [] },
      { name: 'Apache Tomcat', level: 'Intermediate', tag: 'Server', points: [] },
      { name: 'XAMPP', level: 'Proficient', tag: 'Local Server', points: [] }
    ]
  }
];

import analyticsCertificate from '../assets/ml_certificate.jpg';
import pythonCertificate from '../assets/python_certificate.jpg';

export const CERTIFICATE_DETAILS = [
  {
    id: 'python-algorithms',
    title: 'Python Programming and Algorithms',
    issuer: 'Global Learning Center',
    date: 'January 2024',
    status: 'Completed',
    image: pythonCertificate,
    description: 'Coursework covered Python fundamentals, data structures, algorithm design and problem solving.',
    skills: ['Python', 'Data structures', 'Algorithms'],
  },
  {
    id: 'analytics-machine-learning',
    title: 'Data Analytics & Machine Learning',
    issuer: 'Aura Analytics',
    date: 'October 2023',
    status: 'Completed',
    image: analyticsCertificate,
    description: 'Coursework covered statistical analysis, data visualization, machine learning algorithms and big data.',
    skills: ['Statistics', 'Visualization', 'Machine learning'],
  },
  {
    id: 'network-simulation',
    title: 'Networking Simulation Workshop',
    issuer: 'UG Computer Science Association',
    organization: 'Department of Computer Science, VHNSN College',
    date: '25 February 2025',
    certId: 'VHNSN-CS-NET-2025',
    image: '/Images/NETWORK.jpg',
    status: 'Verified Participant',
    description: 'Hands-on participation in the intensive one-day workshop on Network Simulation, packet routing, and network topologies organized by the UG Computer Science Association.',
    skills: [ 'Network Simulation', 'Network Protocols', 'Packet Routing', 'Topology Design' ]
  },
  {
    id: 'data-zealot-2025',
    title: 'DATA ZEALOT 2025 Competition',
    issuer: 'Dept. of Data Science (PG)',
    organization: 'The American College, Madurai',
    date: '19 February 2025',
    certId: 'AMER-DZ-2025-0219',
    image: '/Images/AMERICAN.jpg',
    status: 'Event Participated',
    description: "Participated representing VHNSN College in the inter-collegiate competition DATA ZEALOT 2025 in the 'As You Like It' event organized by Department of Data Science (PG).",
    skills: [ 'Data Science', 'Inter-Collegiate', 'Problem Solving', 'Technical Showcase' ]
  },
  {
    id: 'ibm-data-analytics',
    title: 'IBM SkillsBuild: Data Analytics',
    issuer: 'IBM SkillsBuild & ICT Academy',
    organization: 'IBM SkillsBuild in Advanced IT Skills Program',
    date: '19 December 2025',
    certId: 'G-2026-G5125-0039',
    image: '/Images/IBM.jpg',
    status: 'Grade A+ (Excellence)',
    description: 'Successfully completed the specialized Certificate Course on Data Analytics with Grade A+ under the IBM SkillsBuild in Advanced IT Skills Program held at VHNSN College.',
    skills: [ 'Data Analytics', 'Grade A+', 'IBM SkillsBuild', 'ICT Academy', 'Data Insights' ]
  },
  {
    id: 'ml-mini-project',
    title: 'Machine Learning Mini-Project',
    issuer: 'Dept. of Computer Science',
    organization: 'VHNSN College (Resource Person: Arul Balasubramanian)',
    date: 'December 2025',
    certId: 'VHNSN-ML-PROJ-2025',
    image: '/Images/ML MINI PROJECT.jpg',
    status: 'Project Completed',
    description: 'Completed mini-project in Machine Learning as an extension activity of the AI and ML webinar conducted by Industry Expert & Eminent Alumni Mr. B. Arul Balasubramanian.',
    skills: [ 'Machine Learning', 'Mini-Project', 'AI Pipelines', 'Python Algorithms' ]
  },
  {
    id: 'ml-alumni-training',
    title: 'Machine Learning Alumni Training',
    issuer: 'Dept. of Computer Science',
    organization: 'VHNSN College (Eminent Alumni Training Activity)',
    date: 'December 2025',
    certId: 'VHNSN-ML-COURSE-2025',
    image: '/Images/ML3.jpg',
    status: 'Course Completed',
    description: 'Successfully participated in the comprehensive Machine Learning Course conducted by Industrial Expert & Department Eminent Alumni Arul Balasubramanian during Q4 2025.',
    skills: [ 'Machine Learning', 'Model Training', 'Data Preprocessing', 'AI Foundations' ]
  },
  {
    id: 'mushroom-culture-tech',
    title: 'Mushroom Culture Technology',
    issuer: 'VHNSN College (Autonomous)',
    organization: "Virudhunagar Hindu Nadars' Senthikumara Nadar College",
    date: '01 October 2024',
    certId: 'VAC2389',
    image: '/Images/COURSE.jpg',
    status: '80% Marks (Passed)',
    description: 'Awarded Value Added Course Certificate (V22BY2) for successfully completing the course during academic year 2023–2024 with 80% marks distinction.',
    skills: [ 'Value Added Course', '80% Marks', 'Bio-Technology', 'Academic Distinction' ]
  }
];

export const PROJECT_DETAILS = {
  '/Images/Job%20Portal.png': {
    domain: 'Full-Stack Web & AI Development',
    description: [
      'Developed a full-stack MERN application automating end-to-end recruitment, applicant tracking, and scheduling.',
      'Integrated a Python NLP engine computing semantic similarity vectors to rank candidate resumes against job specifications.',
      'Implemented secure role-based access control (JWT), in-browser resume builder with dynamic PDF export, and real-time email alerts.'
    ],
    technologies: [
      'React.js',
      'JavaScript (ES6+)',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Tailwind CSS',
      'REST APIs',
      'JWT',
      'Python 3',
      'NLP Semantic Matching',
      'Vector Cosine Similarity',
      'Automated Resume Screener'
    ]
  },
  '/Images/MAchine%20learning.png': {
    domain: 'Machine Learning, Analytics & EDA',
    description: [
      'Built an intuitive web application providing interactive machine learning model inference and predictive analytics.',
      'Implemented comprehensive data preprocessing pipelines, exploratory data analysis (EDA), and data visualizations.',
      'Deployed multi-model benchmarking comparisons and parameter tuning directly within the Streamlit ecosystem.'
    ],
    technologies: [
      'Streamlit UI',
      'Web Components',
      'Cloud Hosting',
      'Python 3',
      'Scikit-Learn',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Classification & Regression Models'
    ]
  },
  '/Images/Medical%20Shop%20Client.png': {
    domain: 'Full-Stack Web Development',
    description: [
      'Developed the user (client) portal of a medical shop platform, connected to a shared Node.js / MongoDB back end.',
      'Implemented secure user authentication and database-driven workflows through REST APIs.',
      'Built a responsive React interface, deployed on Vercel alongside a separate Admin portal.'
    ],
    technologies: [ 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Authentication' ]
  },
  '/Images/Medical%20Admin.png': {
    domain: 'Full-Stack Web Development',
    description: [
      'Developed a separate Admin portal for medicine and user management in the medical shop platform.',
      'Implemented product management and inventory operations backed by database-driven workflows.',
      'Secured the admin area with a dedicated admin login and authentication, deployed on Vercel.'
    ],
    technologies: [ 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Admin Authentication' ]
  },
  '/Images/Real.png': {
    domain: 'Computer Vision & Movement Analytics',
    description: [
      'Developed a real-time system to track human body landmarks and estimate joint angles from live video.',
      'Implemented biomechanical metrics for movement analysis using pose estimation.',
      'Added real-time FPS and inference-latency monitoring to measure and tune performance.'
    ],
    technologies: [
      'Python 3',
      'Computer Vision',
      'Pose Estimation',
      'Real-Time Video Processing',
      'Joint Angle Estimation'
    ]
  },
  '/Images/Blood%20Management.png': {
    domain: 'Full-Stack Web Development',
    description: [
      'Developed a role-based blood bank platform for donor management, blood testing, inventory, hospital requests, and blood issuance.',
      'Implemented blood compatibility checks and expiry tracking to keep stock safe and usable.',
      'Built dashboards, reporting, authentication, and audit logging for every critical action.'
    ],
    technologies: [ 'React.js', 'Vite', 'Tailwind CSS', 'PHP', 'REST API', 'MySQL' ]
  }
};
