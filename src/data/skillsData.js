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

export const skillAliases = {
  "JavaScript (ES6+)": "JavaScript", "HTML5 & CSS3": "HTML5",
  "Oracle & SQL": "Oracle Database", "Node.js & Express": "Node.js",
  "MongoDB & MySQL": "MongoDB", "PHP & PostgreSQL": "PHP",
  "Python 3": "Python", "Visual Studio & VS Code": "VS Code",
  "Git & GitHub": "GitHub", "Postman & Thunder": "Postman & Thunder APIs",
  "XAMPP & Tomcat": "XAMPP",
};

export const skillIconNames = {
  "Framer Motion": "SiFramer", "Scikit-Learn & NLP": "SiScikitlearn",
  "Pandas & NumPy": "SiPandas", Streamlit: "SiStreamlit",
  "Computer Vision": "ScanEye", "Vercel & Render": "SiVercel",
};

export const SkillsLabels = {
  proficiency: level => `${level} proficiency`,
  skillsHeading: "TECHNICAL PROFICIENCY",
  skills: "Skills & ",
  techStack: "Tech Stack"
};

export const SkillsNotebookModalLabels = {
  closeNotebook: "Close notebook",
  close: " Close",
  engineeringFieldbook: "Engineering Fieldbook",
  technicalSkills: "Technical Skills",
  edition: "2023 – 2026 Edition",
  clickToOpenNotebook: " Click to open notebook",
  p: "p. ",
  skillsIndex: " · Skills Index",
  coreStack: "Core Stack",
  aiTooling: "AI & Tooling",
  prevSpread: " Prev Spread",
  spread: "Spread ",
  of: " of ",
  nextSpread: "Next Spread "
};

export const skillCategories = [
  {
    id: "all",
    name: "All Skills",
  },
  {
    id: "frontend",
    name: "Frontend",
  },
  {
    id: "backend",
    name: "Backend & DB",
  },
  {
    id: "languages",
    name: "Languages",
  },
  {
    id: "tools",
    name: "Tools & Analytics",
  },
];

// Add practical skills here. Optional points are shown on the back.
export const skills = [
  {
    name: "React.js",
    category: "frontend",
    icon: "FaReact",
    color: "text-[#61DAFB]",
    level: "Advanced",
    tag: "Library",
    points: [
      "Hooks, routing, reusable components",
      "Job Portal & this portfolio",
      "Firebase / REST integration"
    ]
  },
  {
    name: "JavaScript",
    category: "frontend",
    icon: "FaJs",
    color: "text-[#F7DF1E]",
    level: "Advanced",
    tag: "Language",
    points: [
      "ES6+, async/await, fetch",
      "Used in every web project"
    ]
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    icon: "SiTailwindcss",
    color: "text-[#06B6D4]",
    level: "Advanced",
    tag: "CSS Framework",
    points: [
      "Responsive, dark/light themes",
      "This portfolio uses Tailwind v4"
    ]
  },
  {
    name: "HTML5",
    category: "frontend",
    icon: "FaHtml5",
    color: "text-[#E34F26]",
    level: "Expert",
    tag: "Markup",
    points: [
      "Semantic, accessible markup"
    ]
  },
  {
    name: "CSS3",
    category: "frontend",
    icon: "FaCss3Alt",
    color: "text-[#1572B6]",
    level: "Expert",
    tag: "Styling",
    points: [
      "Flexbox, Grid, animations"
    ]
  },
  {
    name: "Bootstrap",
    category: "frontend",
    icon: "SiBootstrap",
    color: "text-[#7952B3]",
    level: "Proficient",
    tag: "UI Framework",
    points: []
  },
  {
    name: "Oracle Database",
    category: "backend",
    icon: "Database",
    color: "text-[#F80000]",
    level: "Advanced",
    tag: "SQL / RDBMS",
    points: [
      "Daily work at NavaNala",
      "Queries, joins, reports"
    ]
  },
  {
    name: "SQL (Joins & SPs)",
    category: "backend",
    icon: "Database",
    color: "text-[#00758F]",
    level: "Advanced",
    tag: "Stored Procedures",
    points: [
      "Stored procedures",
      "Joins feeding RDLC reports"
    ]
  },
  {
    name: "Node.js",
    category: "backend",
    icon: "FaNodeJs",
    color: "text-[#339933]",
    level: "Advanced",
    tag: "Runtime",
    points: [
      "REST backend for Job Portal"
    ]
  },
  {
    name: "Express.js",
    category: "backend",
    icon: "SiExpress",
    level: "Advanced",
    tag: "Framework",
    points: [
      "Routing, middleware, JWT auth"
    ]
  },
  {
    name: "MongoDB",
    category: "backend",
    icon: "SiMongodb",
    color: "text-[#47A248]",
    level: "Advanced",
    tag: "NoSQL DB",
    points: [
      "Job Portal data (Atlas)"
    ]
  },
  {
    name: "MySQL",
    category: "backend",
    icon: "SiMysql",
    color: "text-[#4479A1]",
    level: "Proficient",
    tag: "RDBMS",
    points: []
  },
  {
    name: "PostgreSQL",
    category: "backend",
    icon: "SiPostgresql",
    color: "text-[#336791]",
    level: "Proficient",
    tag: "RDBMS",
    points: []
  },
  {
    name: "RESTful APIs",
    category: "backend",
    icon: "Server",
    color: "text-cyan-500",
    level: "Advanced",
    tag: "Architecture",
    points: [
      "Design, testing, JWT-secured"
    ]
  },
  {
    name: "Postman & Thunder APIs",
    category: "backend",
    icon: "SiPostman",
    color: "text-[#FF6C37]",
    level: "Advanced",
    tag: "Testing",
    points: [
      "API testing & debugging"
    ]
  },
  {
    name: "C# & .NET",
    category: "languages",
    icon: "Terminal",
    color: "text-purple-500",
    level: "Advanced",
    tag: "Windows & .NET",
    points: [
      "WinForms desktop apps",
      "Telerik grids, RDLC reports"
    ]
  },
  {
    name: "Python",
    category: "languages",
    icon: "FaPython",
    color: "text-[#3776AB]",
    level: "Advanced",
    tag: "Language",
    points: [
      "ML app with Scikit-Learn",
      "Pandas, NumPy, NLP matching"
    ]
  },
  {
    name: "Java",
    category: "languages",
    icon: "FaJava",
    color: "text-[#ED8B00]",
    level: "Proficient",
    tag: "Language",
    points: []
  },
  {
    name: "PHP",
    category: "languages",
    icon: "FaPhp",
    color: "text-[#777BB4]",
    level: "Intermediate",
    tag: "Web Scripting",
    points: []
  },
  {
    name: "Visual Studio",
    category: "tools",
    icon: "Code2",
    color: "text-[#5C2D91]",
    level: "Advanced",
    tag: "IDE",
    points: [
      "Main IDE for C# / .NET work"
    ]
  },
  {
    name: "GitHub",
    category: "tools",
    icon: "FaGithub",
    level: "Advanced",
    tag: "Version Control",
    points: [
      "Version control, repos, README"
    ]
  },
  {
    name: "VS Code",
    category: "tools",
    icon: "Code2",
    color: "text-[#007ACC]",
    level: "Expert",
    tag: "Editor",
    points: []
  },
  {
    name: "Apache Tomcat",
    category: "tools",
    icon: "Server",
    color: "text-yellow-500",
    level: "Intermediate",
    tag: "Server",
    points: []
  },
  {
    name: "XAMPP",
    category: "tools",
    icon: "Server",
    color: "text-orange-500",
    level: "Proficient",
    tag: "Local Server",
    points: []
  }
];

export const LEVEL_PCT = { Expert: 95, Advanced: 80, Proficient: 65, Intermediate: 50 };

export const skillGroups = skillCategories.filter(group => group.id !== "all").map(group => [
  group.name, skills.filter(item => item.category === group.id),
]);
