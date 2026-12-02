export const SITE = {
  name: "Sonu Prajapati",
  shortName: "SonuPrajapati",
  role: "Aspiring AI & ML Engineer",
  tagline:
    "Building AI-powered solutions using Python, Machine Learning, Data Analysis & Data Visualization.",
  description:
    "Portfolio of Sonu Prajapati, a final-year Computer Science Engineering student and aspiring AI & Machine Learning Engineer specializing in Python, data analysis, and applied machine learning.",
  url: "https://sonuprajapati.dev",
  email: "sonuprajapati83497@gmail.com",
  phone: "+91 8349737671",
  location: "Gwalior, Madhya Pradesh, India",
  resumeUrl: "/resume/Sonu_Prajapati_Resume.pdf",
  github: "https://github.com/Sonu83497",
  linkedin: "https://www.linkedin.com/in/sonu-prajapati-a75306301",
  keywords: [
    "Sonu Prajapati",
    "AI Engineer",
    "Machine Learning Engineer",
    "Data Analyst Portfolio",
    "Python Developer",
    "Data Science Portfolio",
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_STATS = [
  { label: "Projects", value: "5+" },
  { label: "Technologies", value: "15+" },
  { label: "Commits", value: "300+" },
  { label: "Contributions", value: "100+" },
] as const;

export const HERO_FOCUS_AREAS = [
  "Machine Learning",
  "Deep Learning",
  "Data Science",
  "Generative AI",
] as const;

export const HERO_BADGES = [
  "Python",
  "TensorFlow",
  "PyTorch",
  "Pandas",
  "Scikit-learn",
] as const;

export type SkillItem = { name: string; level: "core" | "working" | "learning" };
export type SkillCategory = {
  id: string;
  title: string;
  icon: "code" | "database" | "brain" | "layout" | "server" | "wrench" | "chart";
  items: SkillItem[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    icon: "code",
    items: [
      { name: "Python", level: "core" },
      { name: "SQL", level: "core" },
      { name: "JavaScript", level: "working" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "layout",
    items: [
      { name: "HTML5", level: "working" },
      { name: "CSS3", level: "working" },
      { name: "React", level: "working" },
      { name: "Next.js", level: "working" },
      { name: "Tailwind CSS", level: "working" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "server",
    items: [
      { name: "Node.js", level: "working" },
      { name: "FastAPI", level: "working" },
      { name: "Django", level: "working" },
    ],
  },
  {
    id: "database",
    title: "Database",
    icon: "database",
    items: [
      { name: "MySQL", level: "core" },
      { name: "MongoDB", level: "working" },
    ],
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: "chart",
    items: [
      { name: "Pandas", level: "core" },
      { name: "NumPy", level: "core" },
      { name: "Seaborn", level: "core" },
      { name: "Matplotlib", level: "core" },
      { name: "Power BI", level: "working" },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    icon: "brain",
    items: [
      { name: "Scikit-Learn", level: "core" },
      { name: "TensorFlow", level: "working" },
      { name: "PyTorch", level: "working" },
      { name: "OpenCV", level: "working" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    icon: "wrench",
    items: [
      { name: "Git", level: "core" },
      { name: "GitHub", level: "core" },
      { name: "VS Code", level: "core" },
      { name: "Jupyter Notebook", level: "core" },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  thumbnail: string;
  category: "Data Analysis" | "Web Development" | "AI / Deep Learning" | "Machine Learning";
  description: string;
  features: string[];
  stack: string[];
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
  accent: "blue" | "violet" | "emerald" | "amber";
};

export const FEATURED_PROJECT: Project = {
  slug: "ipl-2022-data-analysis",
  title: "IPL 2022 Data Analysis",
  thumbnail: "/projects/ipl-2022-data-analysis.png",
  category: "Data Analysis",
  description:
    "An end-to-end exploratory analysis of the IPL 2022 dataset, uncovering insights into team performance, player form, match trends, and toss decisions using clean, reproducible Python workflows.",
  features: [
    "Data cleaning & preprocessing pipeline",
    "Exploratory data analysis across 70+ matches",
    "Visualization using Python (Matplotlib & Seaborn)",
    "Insights & conclusions on team and player performance",
  ],
  stack: ["Python", "Pandas", "Matplotlib", "Seaborn"],
  githubUrl: "https://github.com/Sonu83497/IPL-2022-EDA-Capstone-Project.git",
  liveUrl: "https://github.com/Sonu83497/IPL-2022-EDA-Capstone-Project.git",
  featured: true,
  accent: "blue",
};

export const PROJECTS: Project[] = [
  FEATURED_PROJECT,
  {
    slug: "smarthire-ai-recruitment-management-system",
    title: "SmartHire AI — AI-Powered Recruitment Management System",
    thumbnail: "/projects/smarthire-ai.png",
    category: "Web Development",
    description:
      "A full-stack AI-powered Recruitment Management System built to streamline the hiring lifecycle with role-based authentication, job management, candidate applications, resume parsing, AI-powered candidate assessment, interview scheduling, analytics, and activity tracking.",
    features: [
      "Role-based authentication for Admin, Recruiter, and Candidate",
      "Dedicated dashboards and workspaces for each user role",
      "Recruiter and user account management",
      "Job creation and management",
      "Candidate registration and profile management",
      "Resume upload and management (PDF and DOCX)",
      "AI-powered resume parsing and candidate assessment",
      "Job application management and status tracking",
      "Application history tracking",
      "Interview scheduling and management",
      "Interview feedback and candidate evaluation",
      "Recruitment analytics and dashboard statistics",
      "Activity logs and recruitment action tracking",
      "Protected APIs and role-based access control",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Zustand",
      "TanStack Query",
      "Axios",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "MySQL",
      "TiDB Cloud",
    ],
    githubUrl:
      "https://github.com/Sonu83497/SmartHire-Ai",
    liveUrl:
      "https://smarthire-workspace.vercel.app/login",
    accent: "blue",
  },
  {
    slug: "athenaeum-library-management-system",
    title: "Athenaeum — AI-Powered Library Management System",
    thumbnail: "/projects/library-management.png",
    category: "Web Development",
    description:
      "A full-stack Library Management System with role-based authentication, cloud MySQL, book lending, fines, notifications, audit logs, and an AI-powered library assistant.",
    features: [
      "Role-based authentication for Admin, Librarian, and Member",
      "Complete library management workflow",
      "Book, author, category, and copy management",
      "Member registration and account management",
      "Issue and return book management",
      "Due-date, overdue, and fine management",
      "Notifications and audit logging",
      "AI-powered library assistant",
    ],
    stack: [
      "React",
      "Vite",
      "JavaScript",
      "CSS3",
      "Python",
      "FastAPI",
      "MySQL",
    ],
    githubUrl:
      "https://github.com/Sonu83497/Athenaeum-Library-System",
    liveUrl:
      "https://athenaeum-library-system-woad.vercel.app/login",
    accent: "violet",
  },
  {
    slug: "vision-ml",
    title: "VisionML - AI House Price Predictor",
    thumbnail: "/projects/vision-ml.png",
    category: "Machine Learning",
    description:
      "AI-powered house price prediction platform using XGBoost, FastAPI, and Next.js for accurate real-time property price estimation.",

    features: [
      "AI-powered house price prediction",
      "XGBoost Regression model integration",
      "89.97% model accuracy",
      "FastAPI REST API backend",
    ],
    stack: [
      "Python",
      "FastAPI",
      "XGBoost",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
      "Joblib",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],

    githubUrl:
      "https://github.com/Sonu83497/VisionML",

    liveUrl:
      "https://vision-ml-ochre.vercel.app/",

    accent: "blue",
  },
  {
    slug: "mental-health-signal",
    title: "Mental Health Signal",
    thumbnail: "/projects/mental-health-signal.png",
    category: "Machine Learning",
    description:
      "An AI-powered mental health prediction web application that analyzes user inputs using a trained Machine Learning model and delivers real-time mental health risk assessment through a FastAPI backend and responsive frontend.",
    features: [
      "AI-powered mental health risk prediction",
      "FastAPI REST API integration",
      "Machine Learning model deployment",
      "Real-time prediction results",
      "Responsive HTML, CSS & JavaScript interface",
      "Scikit-Learn model with Joblib serialization",
      "User-friendly and lightweight design",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
      "Joblib",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    githubUrl:
      "https://github.com/Sonu83497/Mental-Health-Signal",
    liveUrl:
      "https://mental-health-signal-2-0p0s.onrender.com/",
    accent: "emerald",
  },
  {
    slug: "sales-dashboard",
    title: "Sales Dashboard",
    thumbnail: "/projects/sales-dashboard.png",
    category: "Data Analysis",
    description:
      "An interactive dashboard for visualizing sales performance across regions, products, and time periods, built to help stakeholders spot trends at a glance.",
    features: [
      "Dynamic filtering by region and product line",
      "Revenue & growth trend visualizations",
      "Exportable summary reports",
    ],
    stack: ["Python", "Pandas", "Plotly", "Dash"],
    githubUrl: "https://github.com/Sonu83497/Superstore-Data-Analytics-Business-Insights.git",
    liveUrl: "https://github.com/Sonu83497/Superstore-Data-Analytics-Business-Insights.git",
    accent: "violet",
  },
  {
    slug: "ai-chatbot",
    title: "AI Chatbot",
    thumbnail: "/projects/ai-chatbot.png",
    category: "AI / Deep Learning",
    description:
      "An NLP-based conversational assistant that understands user intent and answers questions intelligently, built with a transformer-based language pipeline.",
    features: [
      "Intent recognition & entity extraction",
      "Context-aware multi-turn conversation",
      "Deployed with a lightweight chat interface",
    ],
    stack: ["Python", "NLTK", "Transformers", "Gradio"],
    githubUrl: "https://github.com/sonuprajapati/ai-chatbot",
    liveUrl: "https://github.com/sonuprajapati/ai-chatbot",
    accent: "amber",
  },

];

export const PROJECT_FILTERS = [
  "All Projects",
  "Data Analysis",
  "Machine Learning",
  "Web Development",
  "AI / Deep Learning",
] as const;

export const GITHUB_STATS = {
  username: "sonuprajapati",
  totalRepos: "15+",
  contributions: "10+",
  streak: "20 Days",
  topLanguage: "Python",
} as const;

export type TimelineStage = {
  title: string;
  status: "completed" | "in-progress" | "upcoming";
  description: string;
};

export const LEARNING_JOURNEY: TimelineStage[] = [
  {
    title: "Frontend Development",
    status: "completed",
    description:
      "Responsive and modern web interfaces using HTML, CSS, JavaScript, React, Next.js, and Tailwind CSS, with a focus on clean UI, usability, and mobile responsiveness.",
  },
  {
    title: "Python Programming",
    status: "completed",
    description: "Core syntax, data structures, OOP, and scripting fundamentals.",
  },
  {
    title: "Operating System",
    status: "completed",
    description: "Processes, Threads, Memory Management, Scheduling, Synchronization, and file system.",
  },
  {
    title: "Database Management System { DBMS }",
    status: "completed",
    description: "Database design, SQL, Normalization, Transactions, indexing, and Query Optimization.",
  },
  {
    title: "Git",
    status: "completed",
    description:
      "Version control with Git, including repositories, branching, commits, merging, conflict resolution, and maintaining clean project history.",
  },

  {
    title: "GitHub",
    status: "completed",
    description:
      "Collaborative software development using GitHub for repository management, pull requests, issues, project collaboration, and deployment workflows.",
  },
  {
    title: "Data Analysis with Pandas",
    status: "completed",
    description: "Data wrangling, cleaning, and exploratory analysis workflows.",
  },
  {
    title: "Data Visualization",
    status: "completed",
    description: "Storytelling with Matplotlib, Seaborn, and Power BI dashboards.",
  },
  {
    title: "SQL Language",
    status: "completed",
    description: "Structured Query Language is the standard programming language used to access, manage and manipulate data in relation database.",
  },
  {
    title: "Machine Learning",
    status: "in-progress",
    description: "Supervised & unsupervised learning with Scikit-learn.",
  },
  {
    title: "Data Structures & Algorithms { DSA }",
    status: "in-progress",
    description: "Array, Linked-list, Tree, Graphs, Dynamic Programming and Problem Solving.",
  },
  {
    title: "Deep Learning",
    status: "upcoming",
    description: "Neural networks with TensorFlow and PyTorch.",
  },
  {
    title: "Generative AI",
    status: "upcoming",
    description: "LLMs, prompt engineering, and applied generative systems.",
  },
  {
    title: "Agentic AI",
    status: "upcoming",
    description: "Autonomous AI agent, tool calling, planning, memory, RAG and multi-agent system.",
  },
  {
    title: "Computer Network",
    status: "upcoming",
    description: "OSI/TCP-IP models, Routing, Switching, HTTP, DNS, and Network Security.",
  },
  {
    title: "System Design",
    status: "upcoming",
    description: "Scalable Architectures, Load balancing, Caching, Databases, Microservices and Distributed Systems.",
  },
];

export type Certificate = {
  title: string;
  provider: string;
  date: string;
  url: string;
};

export const CERTIFICATES: Certificate[] = [
  {
    title: "Foundations of Artificial Intelligence",
    provider: "IBM SkillsBuild",
    date: "2026",
    url: "/certificates/IBM_Foundations_of_Artificial_Intelligence.png",
  },
  {
    title: "MERN Stack Developer Intern",
    provider: "Codec Technologies Pvt. Ltd.",
    date: "2025",
    url: "/certificates/MERN_Stack.png",
  },
  {
    title: "INSPIRE Award – District Level Science Exhibition",
    provider: "Department of Science & Technology, Government of India",
    date: "2018–19",
    url: "/certificates/INSPIRE_Award.png",
  },
  {
    title: "Certificate of Completion – Swachh Bharat Mission",
    provider: "Tulip Infratech / Gwalior Municipal Corporation",
    date: "06/09/2023",
    url: "/certificates/TULIP_Certificate.png",
  },
  {
    title: "MP Tourism Quiz – 2019",
    provider: "Madhya Pradesh Tourism Department",
    date: "2019",
    url: "/certificates/MP_TOURISM_QUIZ_2019.png",
  },
];

export const QUICK_FACTS = [
  { label: "Degree", value: "B.Tech, Computer Science Engineering" },
  { label: "Focus", value: "Artificial Intelligence & Machine Learning" },
  { label: "Based in", value: "Gwalior, Madhya Pradesh, India" },
  { label: "Open to", value: "AI/ML internships & entry-level roles" },
] as const;

export const SOCIAL_LINKS = [
  { label: "GitHub", href: SITE.github, icon: "github" as const },
  { label: "LinkedIn", href: SITE.linkedin, icon: "linkedin" as const },
  { label: "Email", href: `mailto:${SITE.email}`, icon: "mail" as const },
] as const;
