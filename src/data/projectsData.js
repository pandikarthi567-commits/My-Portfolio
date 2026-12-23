import { Code2, ShieldCheck, Droplets, Bot, Activity, Pill } from "lucide-react";

const featured = [
  {
    id: "universal-chatbot",
    eyebrow: "AI CHATBOT · MULTI-APPLICATION PLATFORM",
    title: "Universal Chatbot API Studio",
    image: "/Images/universal-chatbot-overview.png",
    screenshots: [
      {
        src: "/Images/universal-chatbot-loading.png",
        alt: "Universal Chatbot loading screen with a 3D robot"
      }
    ],
    category: "web",
    summary: "A shared chat workspace for asking natural-language questions about registered business applications. It routes each question to the selected application's approved database, API, or knowledge documents.",
    details: {
      domain: "Multi-application data retrieval and conversational AI",
      description: [
        "Administrators register applications, configure approved data sources, test connections, and assign project access. Users sign in and select an assigned application before asking a question.",
        "A Python FastAPI service uses NLTK to interpret the question. Node.js routes the request to the configured SQL or MongoDB database, registered API, or project documents.",
        "The knowledge module uses keyword-based passage search. An optional local model service based on PyTorch and Transformers can explain retrieved evidence.",
        "The architecture includes source details and conversation history. Semantic vector retrieval and record-level isolation are listed as future work in the demo."
      ]
    },
    github: "https://github.com/pandikarthi567-commits/Universal_ChatBot_AI",
    live: "https://universal-chat-bot-ai.vercel.app/",
    stack: [
      "React",
      "Node.js",
      "Python",
      "FastAPI",
      "NLTK",
      "MongoDB",
      "SQL",
      "JWT"
    ]
  },
  {
    id: 1,
    title: "Job Portal With Intelligent Resume Screening",
    badge: "MERN + AI / NLP",
    period: "Dec 2025 – Apr 2026",
    summary: "Full-stack employment portal featuring automated resume screening, intelligent candidate ranking, and streamlined interview management.",
    image: "/Images/Job%20Portal.png",
    icon: Code2,
    webLanguages: [
      "React.js",
      "JavaScript (ES6+)",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Tailwind CSS",
      "REST APIs",
      "JWT"
    ],
    mlLanguages: [
      "Python 3",
      "NLP Semantic Matching",
      "Vector Cosine Similarity",
      "Automated Resume Screener"
    ],
    github: "https://github.com/pandikarthi567-commits/Jobportal-frontend",
    live: "https://jobportal-frontend-lac.vercel.app/",
    eyebrow: "MERN + PYTHON NLP",
    category: "web",
    problem: "Manual resume shortlisting wastes hours for recruiters when hundreds of applicants apply for a single role.",
    solution: "Built a full-stack MERN recruitment portal integrated with a Python NLP engine that computes cosine similarity vectors to rank candidate resumes automatically, complete with JWT RBAC and dynamic PDF resume export.",
    metrics: [
      {
        value: "-70%",
        label: "Screening time"
      },
      {
        value: "NLP",
        label: "Cosine vector ranking"
      }
    ],
    details: {
      domain: "Full-Stack Web & AI Development",
      description: [
        "Developed a full-stack MERN application automating end-to-end recruitment, applicant tracking, and scheduling.",
        "Integrated a Python NLP engine computing semantic similarity vectors to rank candidate resumes against job specifications.",
        "Implemented secure role-based access control (JWT), in-browser resume builder with dynamic PDF export, and real-time email alerts."
      ]
    },
    stack: [
      "MongoDB",
      "Python NLP"
    ]
  },
  {
    id: 2,
    title: "Medical Shop — Dual Client & Admin Platform",
    badge: "MERN Stack",
    period: "Jun 2026 – Sep 2026",
    summary: "Admin dashboard of the Medical Shop platform for managing medicines, inventory, and users.",
    image: "/Images/Medical%20Admin.png",
    icon: ShieldCheck,
    webLanguages: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Admin Authentication"
    ],
    mlLanguages: [],
    github: "https://github.com/pandikarthi567-commits/Medical-Shop",
    live: "https://medical-shop-admin-six.vercel.app/admin/login",
    eyebrow: "FULL-STACK HEALTHCARE",
    category: "web",
    problem: "Local pharmacies needed separate, role-isolated portals for customers browsing medicines and admins managing inventory and orders.",
    solution: "Engineered two decoupled React applications (Client & Admin) connected to a shared Node.js + MongoDB REST backend with dedicated admin authentication, real-time stock updates, and Vercel deployments.",
    metrics: [
      {
        value: "2x",
        label: "Isolated portals"
      },
      {
        value: "100%",
        label: "REST API driven"
      }
    ],
    details: {
      domain: "Full-Stack Web Development",
      description: [
        "Developed a separate Admin portal for medicine and user management in the medical shop platform.",
        "Implemented product management and inventory operations backed by database-driven workflows.",
        "Secured the admin area with a dedicated admin login and authentication, deployed on Vercel."
      ]
    },
    stack: [
      "Role Auth"
    ]
  },
  {
    id: 3,
    title: "Blood Bank Management & Compatibility System",
    badge: "React + PHP + MySQL",
    period: "Jul 2026 – Sep 2026",
    summary: "Role-based blood bank platform covering donors, blood testing, inventory, hospital requests, and blood issuance.",
    image: "/Images/Blood%20Management.png",
    icon: Droplets,
    webLanguages: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "PHP",
      "REST API",
      "MySQL"
    ],
    mlLanguages: [],
    github: "https://github.com/pandikarthi567-commits/Blood-Management",
    live: "https://bloodmanagement-123.vercel.app/login",
    eyebrow: "ROLE-BASED HEALTHCARE",
    category: "web",
    problem: "Blood banks require strict expiry tracking, compatibility verification, and audit trails across donors, testing labs, and hospital requests.",
    solution: "Developed a role-based Blood Bank platform with React, Vite, PHP, and MySQL featuring automated blood group compatibility checks, expiry alerts, issuance workflows, and critical action audit logs.",
    metrics: [
      {
        value: "0",
        label: "Expired unit leaks"
      },
      {
        value: "5+",
        label: "Role workflows"
      }
    ],
    details: {
      domain: "Full-Stack Web Development",
      description: [
        "Developed a role-based blood bank platform for donor management, blood testing, inventory, hospital requests, and blood issuance.",
        "Implemented blood compatibility checks and expiry tracking to keep stock safe and usable.",
        "Built dashboards, reporting, authentication, and audit logging for every critical action."
      ]
    },
    stack: []
  }
];

const side = [
  {
    id: "ml-predictor",
    title: "ML Prediction Studio",
    badge: "Python · Streamlit",
    period: "Oct 2025 – Dec 2025",
    summary: "Interactive data science dashboard with EDA pipelines, multi-model benchmarking, and live classification & regression inference.",
    image: "/Images/MAchine%20learning.png",
    icon: Bot,
    webLanguages: [
      "Streamlit UI",
      "Web Components",
      "Cloud Hosting"
    ],
    mlLanguages: [
      "Python 3",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Classification & Regression Models"
    ],
    github: "https://github.com/pandikarthi567-commits/Streamlit-app",
    live: "https://machine-learning-algorithms.streamlit.app/",
    category: "ml",
    terminalLines: [
      {
        prompt: "model.fit(X_train, y_train)",
        output: "RandomForestClassifier(n_estimators=200)"
      },
      {
        prompt: "evaluate(X_test)",
        output: "Accuracy: 94.2% · F1: 0.93 · ROC-AUC: 0.97"
      }
    ],
    details: {
      domain: "Machine Learning, Analytics & EDA",
      description: [
        "Built an intuitive web application providing interactive machine learning model inference and predictive analytics.",
        "Implemented comprehensive data preprocessing pipelines, exploratory data analysis (EDA), and data visualizations.",
        "Deployed multi-model benchmarking comparisons and parameter tuning directly within the Streamlit ecosystem."
      ]
    },
    stack: [
      "Streamlit"
    ]
  },
  {
    id: "biomechanical",
    title: "Real-Time Biomechanical Analysis",
    badge: "Computer Vision · Pose",
    period: "Aug 2026 – Sep 2026",
    summary: "Tracks human body landmarks from live video streams and estimates joint angles with real-time FPS & latency telemetry.",
    image: "/Images/Real.png",
    icon: Activity,
    webLanguages: [],
    mlLanguages: [
      "Python 3",
      "Computer Vision",
      "Pose Estimation",
      "Real-Time Video Processing",
      "Joint Angle Estimation"
    ],
    github: "https://github.com/pandikarthi567-commits/Real_time_biomechanical_analysis",
    live: "#",
    category: "ml",
    terminalLines: [
      {
        prompt: "pose_stream.detect(frame)",
        output: "33 landmarks locked · Knee angle: 142.4°"
      },
      {
        prompt: "telemetry.fps()",
        output: "30.4 FPS · Inference latency: 18.2ms"
      }
    ],
    details: {
      domain: "Computer Vision & Movement Analytics",
      description: [
        "Developed a real-time system to track human body landmarks and estimate joint angles from live video.",
        "Implemented biomechanical metrics for movement analysis using pose estimation.",
        "Added real-time FPS and inference-latency monitoring to measure and tune performance."
      ]
    },
    stack: [
      "Angle Math"
    ]
  },
  {
    id: "medical-client",
    title: "Medical Shop — Client Storefront",
    badge: "MERN · Customer UI",
    period: "Jun 2026 – Sep 2026",
    summary: "Customer-facing storefront for browsing medicines, checking availability, and placing authenticated orders.",
    image: "/Images/Medical%20Shop%20Client.png",
    icon: Pill,
    webLanguages: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Authentication"
    ],
    mlLanguages: [],
    github: "https://github.com/pandikarthi567-commits/Medical-Shop",
    live: "https://medical-shop-client.vercel.app/",
    category: "web",
    terminalLines: [
      {
        prompt: "GET /api/medicines?inStock=true",
        output: "200 OK · 48 items · 42ms"
      },
      {
        prompt: "POST /api/orders/checkout",
        output: "201 Created · Order #MS-2049"
      }
    ],
    details: {
      domain: "Full-Stack Web Development",
      description: [
        "Developed the user (client) portal of a medical shop platform, connected to a shared Node.js / MongoDB back end.",
        "Implemented secure user authentication and database-driven workflows through REST APIs.",
        "Built a responsive React interface, deployed on Vercel alongside a separate Admin portal."
      ]
    },
    stack: [
      "JWT Auth"
    ]
  }
];

export const projectFilters = [["all", "All"], ["web", "Web"], ["ml", "Machine learning"]];

const unique = values => [...new Set(values.filter(Boolean))];

function prepareProject(project) {
  const { webLanguages = [], mlLanguages = [], stack = [] } = project;
  return {
    ...project,
    categories: unique([project.category, project.categoryType,
      webLanguages.length && "web", mlLanguages.length && "ml"]),
    stack: unique([...stack, ...webLanguages, ...mlLanguages]),
  };
}

export const FEATURED_WORK = featured.map(prepareProject);
export const SIDE_PROJECTS = side.map(prepareProject);
export const portfolioProjects = [...FEATURED_WORK, ...SIDE_PROJECTS];

export const projectCategories = [
  { id: "all", name: "All Projects" },
  { id: "web", name: "Web Languages (MERN / JS)", icon: "Globe" },
  { id: "ml", name: "Machine Learning (Python & AI)", icon: "BrainCircuit" },
];

export const sideProjectFilters = [
  { id: "all", label: "All" },
  { id: "ml", label: "AI & ML" },
  { id: "web", label: "Web Apps" },
];

export const FeaturedWorkLabels = {
  workHeading: "THE WORK",
  threeProblemsIOwned: "Three problems I owned",
  endToEnd: "end to end.",
  text0: "0",
  problem: "Problem:",
  built: "Built:",
  viewFullDetails: "View full details ",
  liveDemo: "Live Demo ",
  source: " Source",
  closeProjectDetails: "Close project details",
  techStack: " Tech Stack",
  openLiveApp: "Open Live App ",
  gitHubRepo: " GitHub Repo"
};

export const ProjectsLabels = {
  clickOrDragToFlipForDetails: "Click or drag to flip for details →",
  webStack: " Web Stack",
  mlStack: " ML / AI Stack",
  sourceCode: " Source Code",
  liveDemo: "Live Demo ",
  adminPortal: " Admin Portal",
  fullScreenshot: "Full screenshot",
  portfolioHeading: "FULL-STACK & MACHINE LEARNING PORTFOLIO",
  featured: "Featured ",
  projects: "Projects",
  fullResolutionView: " • Full Resolution View",
  fullStackMachineLearningProject: "Full-Stack & Machine Learning Project",
  openLiveWebsite: "Open Live Website",
  close: "Close"
};

export const SideProjectsLabels = {
  sideProjectsHeading: "SIDE PROJECTS",
  thingsIBuild: "Things I build",
  afterHours: "after hours.",
  livePreview: "live-preview",
  gitHub: " GitHub",
  openApp: "Open App ",
  localCVStream: "Local / CV Stream"
};
