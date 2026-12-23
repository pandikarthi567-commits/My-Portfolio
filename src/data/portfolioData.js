export const PROFILE = {
  name: "Karthik P",
  shortName: "Karthik",
  signature: "Karthik P.",
  role: "Full-Stack & Software Developer",
  tagline: "I build full-stack web apps, .NET systems & AI-powered tools.",
  summary:
    "Software & Full-Stack Developer specializing in C#, .NET, Oracle/SQL databases, and the MERN stack. I design clean APIs, data-driven desktop & web applications, and Python ML pipelines.",
  location: "Virudhunagar, Tamil Nadu, India",
  availability: "Open to work · India",
  email: "pandikarthi567@gmail.com",
  phone: "+91 9600509567",
  whatsapp: "https://wa.me/919600509567",
  github: "https://github.com/pandikarthi567-commits",
  linkedin: "https://www.linkedin.com/in/karthik-p-55986a385/",
  githubHandle: "pandikarthi567-commits",
  linkedinHandle: "karthik-p-55986a385",
  coreStack: ["React.js", "Node.js", "C# / .NET", "Python", "Oracle SQL", "MongoDB"],
};

export const ENGINEER_CODE_SNIPPET = `const karthik = {
  name: "Karthik P",
  role: "Software & Full-Stack Developer",
  stack: ["React", "Node.js", "C# / .NET", "Python", "SQL", "MongoDB"],
  currently: "Software Developer @ NavaNala Technologies",
  education: "B.Sc Computer Science (2023–2026)",
  approach: "Ship fast, write clean SQL, automate the boring stuff.",
};`;

export const SKILL_NOTEBOOK_PAGES = [
  {
    pageTitle: "Frontend & UI",
    subtitle: "Interactive, responsive interfaces",
    items: [
      { name: "React.js", level: 88, tag: "Hooks, Context, SPA" },
      { name: "JavaScript (ES6+)", level: 86, tag: "Async, DOM, Fetch" },
      { name: "Tailwind CSS", level: 90, tag: "Design Systems, v4" },
      { name: "HTML5 & CSS3", level: 94, tag: "Semantic, Grid/Flex" },
      { name: "Framer Motion", level: 82, tag: "Spring & 3D UI" },
    ],
  },
  {
    pageTitle: "Backend & Databases",
    subtitle: "APIs, queries & enterprise systems",
    items: [
      { name: "C# & .NET", level: 85, tag: "WinForms, OOP, RDLC" },
      { name: "Oracle & SQL", level: 86, tag: "Joins, Stored Procs" },
      { name: "Node.js & Express", level: 84, tag: "REST APIs, JWT" },
      { name: "MongoDB & MySQL", level: 82, tag: "Mongoose, Schemas" },
      { name: "PHP & PostgreSQL", level: 70, tag: "Web Scripting" },
    ],
  },
  {
    pageTitle: "AI, ML & Analytics",
    subtitle: "Intelligent pipelines & vision",
    items: [
      { name: "Python 3", level: 85, tag: "Automation & ML" },
      { name: "Scikit-Learn & NLP", level: 80, tag: "Cosine Similarity" },
      { name: "Pandas & NumPy", level: 82, tag: "EDA & Cleaning" },
      { name: "Streamlit", level: 84, tag: "Live ML Apps" },
      { name: "Computer Vision", level: 76, tag: "Pose Estimation" },
    ],
  },
  {
    pageTitle: "Tools & Workflow",
    subtitle: "Shipping & debugging daily",
    items: [
      { name: "Visual Studio & VS Code", level: 92, tag: "Primary IDEs" },
      { name: "Git & GitHub", level: 86, tag: "Version Control" },
      { name: "Postman & Thunder", level: 85, tag: "API Testing" },
      { name: "Vercel & Render", level: 84, tag: "Cloud Deploy" },
      { name: "XAMPP & Tomcat", level: 74, tag: "Local Servers" },
    ],
  },
];

export const FEATURED_WORK = [
  {
    id: "universal-chatbot",
    eyebrow: "AI CHATBOT · MULTI-APPLICATION PLATFORM",
    title: "Universal Chatbot API Studio",
    image: "/Images/universal-chatbot-overview.png",
    screenshots: [
      { src: "/Images/universal-chatbot-loading.png", alt: "Universal Chatbot loading screen with a 3D robot" },
    ],
    category: "web",
    summary: "A shared chat workspace for asking natural-language questions about registered business applications. It routes each question to the selected application's approved database, API, or knowledge documents.",
    stack: ["React", "Node.js", "Python", "FastAPI", "NLTK", "MongoDB", "SQL", "JWT"],
    details: {
      domain: "Multi-application data retrieval and conversational AI",
      description: [
        "Administrators register applications, configure approved data sources, test connections, and assign project access. Users sign in and select an assigned application before asking a question.",
        "A Python FastAPI service uses NLTK to interpret the question. Node.js routes the request to the configured SQL or MongoDB database, registered API, or project documents.",
        "The knowledge module uses keyword-based passage search. An optional local model service based on PyTorch and Transformers can explain retrieved evidence.",
        "The architecture includes source details and conversation history. Semantic vector retrieval and record-level isolation are listed as future work in the demo.",
      ],
    },
    github: "https://github.com/pandikarthi567-commits/Universal_ChatBot_AI",
    live: "https://universal-chat-bot-ai.vercel.app/",
  },
  {
    id: 1,
    eyebrow: "MERN + PYTHON NLP",
    title: "Job Portal With Intelligent Resume Screening",
    period: "Dec 2025 – Apr 2026",
    category: "web",
    problem:
      "Manual resume shortlisting wastes hours for recruiters when hundreds of applicants apply for a single role.",
    solution:
      "Built a full-stack MERN recruitment portal integrated with a Python NLP engine that computes cosine similarity vectors to rank candidate resumes automatically, complete with JWT RBAC and dynamic PDF resume export.",
    image: "/Images/Job%20Portal.png",
    metrics: [
      { value: "-70%", label: "Screening time" },
      { value: "NLP", label: "Cosine vector ranking" },
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Python NLP", "JWT", "Tailwind CSS"],
    github: "https://github.com/pandikarthi567-commits/Jobportal-frontend",
    live: "https://jobportal-frontend-lac.vercel.app/",
  },
  {
    id: 2,
    eyebrow: "FULL-STACK HEALTHCARE",
    title: "Medical Shop — Dual Client & Admin Platform",
    period: "Jun 2026 – Sep 2026",
    category: "web",
    problem:
      "Local pharmacies needed separate, role-isolated portals for customers browsing medicines and admins managing inventory and orders.",
    solution:
      "Engineered two decoupled React applications (Client & Admin) connected to a shared Node.js + MongoDB REST backend with dedicated admin authentication, real-time stock updates, and Vercel deployments.",
    image: "/Images/Medical%20Admin.png",
    metrics: [
      { value: "2x", label: "Isolated portals" },
      { value: "100%", label: "REST API driven" },
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "Role Auth"],
    github: "https://github.com/pandikarthi567-commits/Medical-Shop",
    live: "https://medical-shop-admin-six.vercel.app/admin/login",
  },
  {
    id: 3,
    eyebrow: "ROLE-BASED HEALTHCARE",
    title: "Blood Bank Management & Compatibility System",
    period: "Jul 2026 – Sep 2026",
    category: "web",
    problem:
      "Blood banks require strict expiry tracking, compatibility verification, and audit trails across donors, testing labs, and hospital requests.",
    solution:
      "Developed a role-based Blood Bank platform with React, Vite, PHP, and MySQL featuring automated blood group compatibility checks, expiry alerts, issuance workflows, and critical action audit logs.",
    image: "/Images/Blood%20Management.png",
    metrics: [
      { value: "0", label: "Expired unit leaks" },
      { value: "5+", label: "Role workflows" },
    ],
    stack: ["React.js", "Vite", "Tailwind CSS", "PHP", "MySQL", "REST API"],
    github: "https://github.com/pandikarthi567-commits/Blood-Management",
    live: "https://bloodmanagement-123.vercel.app/login",
  },
];

export const SIDE_PROJECTS = [
  {
    id: "ml-predictor",
    name: "ML Prediction Studio",
    badge: "Python · Streamlit",
    period: "Oct 2025 – Dec 2025",
    category: "ml",
    summary:
      "Interactive data science dashboard with EDA pipelines, multi-model benchmarking, and live classification & regression inference.",
    image: "/Images/MAchine%20learning.png",
    terminalLines: [
      { prompt: "model.fit(X_train, y_train)", output: "RandomForestClassifier(n_estimators=200)" },
      { prompt: "evaluate(X_test)", output: "Accuracy: 94.2% · F1: 0.93 · ROC-AUC: 0.97" },
    ],
    stack: ["Python 3", "Scikit-Learn", "Pandas", "NumPy", "Streamlit"],
    github: "https://github.com/pandikarthi567-commits/Streamlit-app",
    live: "https://machine-learning-algorithms.streamlit.app/",
  },
  {
    id: "biomechanical",
    name: "Real-Time Biomechanical Analysis",
    badge: "Computer Vision · Pose",
    period: "Aug 2026 – Sep 2026",
    category: "ml",
    summary:
      "Tracks human body landmarks from live video streams and estimates joint angles with real-time FPS & latency telemetry.",
    image: "/Images/Real.png",
    terminalLines: [
      { prompt: "pose_stream.detect(frame)", output: "33 landmarks locked · Knee angle: 142.4°" },
      { prompt: "telemetry.fps()", output: "30.4 FPS · Inference latency: 18.2ms" },
    ],
    stack: ["Python 3", "Computer Vision", "Pose Estimation", "Angle Math"],
    github: "https://github.com/pandikarthi567-commits/Real_time_biomechanical_analysis",
    live: "#",
  },
  {
    id: "medical-client",
    name: "Medical Shop — Client Storefront",
    badge: "MERN · Customer UI",
    period: "Jun 2026 – Sep 2026",
    category: "web",
    summary:
      "Customer-facing storefront for browsing medicines, checking availability, and placing authenticated orders.",
    image: "/Images/Medical%20Shop%20Client.png",
    terminalLines: [
      { prompt: "GET /api/medicines?inStock=true", output: "200 OK · 48 items · 42ms" },
      { prompt: "POST /api/orders/checkout", output: "201 Created · Order #MS-2049" },
    ],
    stack: ["React.js", "Node.js", "MongoDB", "JWT Auth"],
    github: "https://github.com/pandikarthi567-commits/Medical-Shop",
    live: "https://medical-shop-client.vercel.app/",
  },
];

export const JOURNEY_MILESTONES = [
  {
    year: "2021",
    role: "SSLC Foundation",
    place: "KVS Higher Secondary School, Virudhunagar",
    type: "Education",
    summary:
      "Completed Secondary School Leaving Certificate with strong fundamentals in science, algebra, and logical reasoning.",
    highlights: ["Mathematics & Science core", "Early interest in computers & problem solving"],
    curveY: 78,
  },
  {
    year: "2023",
    role: "HSC (CS & Math) → B.Sc Computer Science",
    place: "KVS HSS (76.66%) → V.H.N.S.N College",
    type: "Education",
    summary:
      "Completed Higher Secondary in Computer Science & Mathematics, then entered B.Sc Computer Science at V.H.N.S.N College.",
    highlights: ["Data Structures, DBMS & OOP", "77.81% academic aggregate", "Inter-collegiate hackathons"],
    curveY: 62,
  },
  {
    year: "2025",
    role: "Full-Stack Intern & IBM Data Analytics (A+)",
    place: "DCE Technology & IBM SkillsBuild",
    type: "Internship & Certs",
    summary:
      "Built the MERN + Python NLP Job Portal during my internship at DCE Technology and earned Grade A+ in IBM SkillsBuild Data Analytics.",
    highlights: [
      "MERN Stack + Python NLP Resume Screener",
      "IBM SkillsBuild Data Analytics (Grade A+)",
      "ML Prediction Studio & Network Simulation",
    ],
    curveY: 38,
  },
  {
    year: "2026",
    role: "Software Developer",
    place: "NavaNala Technologies Private Limited, Erode",
    type: "Full-Time",
    summary:
      "Developing enterprise Windows applications in C# & .NET backed by Oracle & SQL databases, stored procedures, and RDLC reporting.",
    highlights: [
      "C#, .NET WinForms & OOP architecture",
      "Oracle SQL queries, joins & stored procedures",
      "Shipped Medical Shop, Blood Bank & CV Biomechanics",
    ],
    curveY: 18,
  },
];

export const CERTIFICATIONS = [
  {
    id: "ibm-data-analytics",
    title: "IBM SkillsBuild: Data Analytics",
    issuer: "IBM SkillsBuild & ICT Academy",
    date: "19 Dec 2025",
    status: "Grade A+ (Excellence)",
    image: "/Images/IBM.jpg",
    certId: "G-2026-G5125-0039",
  },
  {
    id: "ml-mini-project",
    title: "Machine Learning Mini-Project",
    issuer: "Dept. of Computer Science, VHNSN",
    date: "Dec 2025",
    status: "Completed",
    image: "/Images/ML%20MINI%20PROJECT.jpg",
    certId: "VHNSN-ML-PROJ-2025",
  },
  {
    id: "network-simulation",
    title: "Networking Simulation Workshop",
    issuer: "UG Computer Science Association",
    date: "25 Feb 2025",
    status: "Verified",
    image: "/Images/NETWORK.jpg",
    certId: "VHNSN-CS-NET-2025",
  },
  {
    id: "data-zealot-2025",
    title: "DATA ZEALOT 2025 Competition",
    issuer: "The American College, Madurai",
    date: "19 Feb 2025",
    status: "Participant",
    image: "/Images/AMERICAN.jpg",
    certId: "AMER-DZ-2025-0219",
  },
];
