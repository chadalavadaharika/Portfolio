export const personalDetails = {
  name: "Chadalavada Harika",
  role: "AI/ML Engineer & Full-Stack Developer",
  tagline: "Building intelligent predictive models, IoT systems, and high-performance web applications.",
  location: "Hyderabad, Telangana - 502319",
  email: "chadalavadaharika39@gmail.com",
  phone: "+91 9652223362",
  github: "https://github.com/chadalavadaharika",
  linkedin: "https://www.linkedin.com/in/chadalavada-harika/",
  bioSummary: "Computer Science graduate with strong expertise in Artificial Intelligence, Machine Learning, and Full-Stack Web Development. Experienced in building predictive ML models, sentiment analysis platforms, and IoT voice-controlled systems with a track record of academic excellence (CGPA: 8.05).",
  fullBio: "I am a Computer Science graduate driven by a passion for creating impactful software at the intersection of AI, Data Science, and Modern Web Engineering. With hands-on experience in developing predictive machine learning algorithms, NLP sentiment engines, and full-stack React/Node.js applications, I love solving complex technical challenges and transforming raw data into actionable insights.",
};

export const education = {
  institution: "JNTUH College of Engineering, Manthani",
  degree: "B.Tech in Computer Science and Engineering",
  period: "2022 - 2026",
  cgpa: "8.05 / 10",
  highlights: [
    "Specialized in Artificial Intelligence, Machine Learning, and Data Structures.",
    "Active member of technical workshops and software development projects.",
    "Consistent high academic performance across core computer science disciplines."
  ]
};

export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    icon: "Layout",
    skills: [
      { name: "React", level: 90, icon: "Code" },
      { name: "JavaScript (ES6+)", level: 88, icon: "FileCode" },
      { name: "HTML5 / CSS3", level: 95, icon: "Globe" },
      { name: "Tailwind CSS", level: 88, icon: "Palette" },
      { name: "Responsive UI/UX", level: 92, icon: "Smartphone" },
    ]
  },
  {
    id: "backend",
    title: "Backend & Databases",
    icon: "Server",
    skills: [
      { name: "Node.js", level: 85, icon: "Cpu" },
      { name: "Express.js", level: 82, icon: "Zap" },
      { name: "SQLite", level: 85, icon: "Database" },
      { name: "MySQL", level: 85, icon: "Database" },
      { name: "C Programming", level: 80, icon: "Terminal" },
    ]
  },
  {
    id: "ml",
    title: "Machine Learning & Data",
    icon: "Brain",
    skills: [
      { name: "Python", level: 92, icon: "Code2" },
      { name: "Pandas & NumPy", level: 90, icon: "BarChart3" },
      { name: "Sentiment Analysis", level: 88, icon: "MessageSquare" },
      { name: "Predictive Modeling", level: 85, icon: "TrendingUp" },
      { name: "Data Visualization", level: 88, icon: "PieChart" },
      { name: "Deep Learning & Vision", level: 80, icon: "Eye" },
    ]
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub", level: 90, icon: "GitBranch" },
      { name: "Vercel / Deployment", level: 88, icon: "Cloud" },
      { name: "IoT & Microcontrollers", level: 85, icon: "Radio" },
      { name: "Google Assistant SDK", level: 82, icon: "Mic" },
      { name: "VS Code", level: 95, icon: "Monitor" },
    ]
  }
];

export const projects = [
  {
    id: "smart-feedback",
    title: "Full-Stack Smart Feedback System",
    category: "Full-Stack",
    featured: true,
    tags: ["Node.js", "React", "SQLite", "Sentiment Analysis", "Express"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    description: "Full-stack user feedback collection platform equipped with automated sentiment analysis algorithms, role-based login access, and visual analytics dashboards.",
    detailedInfo: {
      overview: "Designed and implemented a comprehensive feedback platform that converts unstructured user text into structured sentiment metrics (Positive, Neutral, Negative) in real-time.",
      keyFeatures: [
        "Automated Sentiment Analysis engine to classify raw user reviews.",
        "Role-based authentication & permissions for Admins and Standard Users.",
        "Interactive graphical analytics dashboard for tracking sentiment trends.",
        "Automated key insights extraction to assist organizational decision-making."
      ],
      architecture: "React SPA frontend communicating via RESTful APIs with an Express/Node.js backend and an SQLite persistent relational database."
    },
    demoUrl: "https://smart-feedback-system-demo.vercel.app",
    githubUrl: "https://github.com/chadalavadaharika/smart-feedback-system",
  },
  {
    id: "wildfire-ai",
    title: "AI-Based Wildfire Detection & Prediction",
    category: "AI/ML",
    featured: true,
    tags: ["Machine Learning", "Python", "Deep Learning", "Pandas", "NumPy"],
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    description: "An AI-powered environmental monitoring and predictive machine learning system for early wildfire risk estimation and computer vision smoke/fire detection.",
    detailedInfo: {
      overview: "Developed a hybrid machine learning and computer vision framework designed to analyze environmental parameters alongside camera imagery for early forest fire warnings.",
      keyFeatures: [
        "Predictive risk modeling based on temperature, humidity, wind, and historical meteorological data.",
        "Deep learning computer vision filters for smoke and flame identification in satellite/surveillance feeds.",
        "Automated alert dispatch to minimize response latency and protect forest ecosystems."
      ],
      architecture: "Python ML pipeline (Scikit-Learn, OpenCV, NumPy) integrated with environmental data processing streams."
    },
    demoUrl: "https://wildfire-ai-detection.vercel.app",
    githubUrl: "https://github.com/chadalavadaharika/wildfire-detection-ai",
  },
  {
    id: "iot-automation",
    title: "Home Automation using Google Assistant & IoT",
    category: "IoT",
    featured: true,
    tags: ["IoT", "Microcontrollers", "Google Assistant", "Python", "C/C++"],
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
    description: "IoT smart home ecosystem utilizing Wi-Fi microcontrollers and Google Assistant voice triggers to remotely manage household electrical appliances.",
    detailedInfo: {
      overview: "Built an end-to-end IoT home automation prototype enabling voice-activated remote control of appliances to enhance energy efficiency and accessibility.",
      keyFeatures: [
        "Wi-Fi microcontroller integration for real-time relay switching.",
        "Google Assistant voice command mapping for seamless hands-free control.",
        "Energy efficiency optimization with manual override fallbacks."
      ],
      architecture: "Embedded microcontrollers communicating over Wi-Fi with cloud MQTT brokers and Google Voice Assistant API."
    },
    demoUrl: "https://iot-home-automation.vercel.app",
    githubUrl: "https://github.com/chadalavadaharika/home-automation-iot",
  }
];

export const certifications = [
  {
    title: "TCS iON Job Achiever Program",
    issuer: "TCS iON",
    role: "Graduate Engineer Trainee (IT)",
    date: "2025",
    description: "Comprehensive industry readiness training covering enterprise IT software engineering, web application development, and problem solving."
  },
  {
    title: "TCS iON Industry Project",
    issuer: "TCS iON",
    role: "Software Developer Intern",
    date: "2025",
    description: "Hands-on real-world industry software project execution demonstrating software development lifecycle (SDLC) best practices."
  },
  {
    title: "Machine Learning Training & Internship",
    issuer: "LaunchED",
    role: "ML Trainee",
    date: "2024",
    description: "Practical internship focusing on data pre-processing, feature engineering, predictive model building, and machine learning evaluation."
  },
  {
    title: "Data Structures with Python",
    issuer: "Udemy",
    role: "Certificate of Completion",
    date: "2024",
    description: "In-depth course mastering arrays, linked lists, trees, graphs, sorting, and algorithmic complexity analysis in Python."
  }
];

export const interests = [
  "Artificial Intelligence & Machine Learning",
  "Algorithm Design & Complexity Analysis",
  "Data Analytics & Visual Dashboarding",
  "Data Science & Predictive Modeling"
];
