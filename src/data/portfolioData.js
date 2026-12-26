import { 
  SiCplusplus, SiPython, SiJavascript, 
  SiReact, SiDjango, SiSpringboot, SiLangchain,
  SiDocker, SiKubernetes, SiGit,
  SiMysql, SiMongodb, SiSqlite,
  SiLeetcode,
  SiNodedotjs, SiFastapi, SiApachekafka, SiApachesuperset, SiPostgresql
} from 'react-icons/si';
import { FaJava, FaLinkedin, FaGithub, FaSchool, FaUniversity } from 'react-icons/fa';
import { DiVisualstudio } from 'react-icons/di';

export const portfolioData = {
  hero: {
    quote: "Where Ideas Come to Life and Creativity Knows No Bounds",
    subQuote: "As Long As I Live, There Are Infinite Chances! - Monkey D. Luffy",
    description: "Full-stack software engineer at digital blanket, building Kafka + Debezium data pipelines, Node.js and Java microservices, and React/Angular frontends. Apache Superset open-source contributor, IEEE-published, and Google Agentic AI Hackathon finalist.",
    resumeUrl: "/assets/resume/OmkarSDEresume.pdf",
    socialLinks: [
      {
        icon: <FaLinkedin />,
        url: "https://www.linkedin.com/in/omkarsn/",
        label: "LinkedIn"
      },
      {
        icon: <SiLeetcode />,
        url: "https://leetcode.com/u/omsn529/",
        label: "LeetCode"
      },
      {
        icon: <FaGithub />,
        url: "https://github.com/omsn2",
        label: "GitHub"
      }
    ]
  },
  education: [
    {
      icon: <FaSchool />,
      institution: "Bapuji International School, Badagandi",
      degree: "10th Grade",
      year: "2018 - 2019",
      score: "Percentage: 88.4%"
    },
    {
      icon: <FaSchool />,
      institution: "Alva's PU College, Karnataka, India",
      degree: "Science Pre-University",
      year: "2019 - 2021",
      score: "Percentage: 95%"
    },
    {
      icon: <FaUniversity />,
      institution: "M S Ramaiah Institute of Technology",
      degree: "B.E. in Computer Science",
      year: "2021 - 2025",
      score: "CGPA: 8.22"
    }
  ],
  experience: [
    {
      role: "Software Engineer 1",
      company: "digital blanket",
      location: "Bengaluru, India · Remote",
      duration: "Oct 2025 - Present",
      description: [
        "Work on every module of digital blanket's IoT and AI platform for smart buildings and industrial facilities, frontend (React, AngularJS) and backend (Java, Node.js)",
        "Architected a configuration-driven API gateway in Node.js/Express using the adapter pattern, so new backend services plug in through JSON config, reducing integration time by 80%",
        "Developed a multi-step orchestration engine in Node.js with sequential API workflows, in-memory caching and dynamic payload construction, improving pipeline efficiency by 65%",
        "Delivered an enterprise reporting solution replacing legacy systems with an Apache Superset self-service BI platform, configured for 50+ concurrent users",
        "Implemented JWT authentication and SSO across the platform"
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "digital blanket",
      location: "Karnataka, India · Hybrid",
      duration: "Apr 2025 - Sep 2025",
      description: [
        "Built a containerized change-data-capture (CDC) pipeline with Debezium and Kafka on Docker, processing 100K+ events/hour for 500+ users with 99.5% uptime",
        "Orchestrated multi-database CDC infrastructure with Debezium connectors for MySQL, PostgreSQL and MongoDB, reducing data latency from 24 hours to 5 seconds",
        "Set up Kafka, Debezium Connect and Zookeeper with Docker Compose for rapid deployment, horizontal scaling and environment consistency",
        "Automated builds and deployments with Azure DevOps Server"
      ]
    }
  ],
  skills: {
    languages: [
      { name: "C++", icon: <SiCplusplus />, desc: "Object-oriented programming and DSA" },
      { name: "Java", icon: <FaJava />, desc: "Core Java, OOP concepts, Spring Boot" },
      { name: "Python", icon: <SiPython />, desc: "Data analysis, automation scripts" },
      { name: "JavaScript", icon: <SiJavascript />, desc: "ES6+, asynchronous programming" }
    ],
    frameworks: [
      { name: "React", icon: <SiReact />, desc: "Component-based UI, hooks, state management" },
      { name: "Node.js", icon: <SiNodedotjs />, desc: "Express APIs, API gateways, orchestration engines" },
      { name: "FastAPI", icon: <SiFastapi />, desc: "Python REST APIs, JWT auth" },
      { name: "Django", icon: <SiDjango />, desc: "Backend development, REST APIs" },
      { name: "Spring Boot", icon: <SiSpringboot />, desc: "Microservices, REST APIs, Spring Security" },
      { name: "Langchain", icon: <SiLangchain />, desc: "LLMs, Chatbots, Natural Language Processing" }
    ],
    tools: [
      { name: "Apache Kafka", icon: <SiApachekafka />, desc: "Event streaming, Debezium CDC pipelines" },
      { name: "Apache Superset", icon: <SiApachesuperset />, desc: "Self-service BI; open-source contributor" },
      { name: "Docker", icon: <SiDocker />, desc: "Containerization, CI/CD integration" },
      { name: "Kubernetes", icon: <SiKubernetes />, desc: "Orchestration, scaling, deployments" },
      { name: "VSCode", icon: <DiVisualstudio />, desc: "Efficient coding with extensions" },
      { name: "Git", icon: <SiGit />, desc: "Version control, branching, GitHub" }
    ],
    databases: [
      { name: "MySQL", icon: <SiMysql />, desc: "Relational databases, complex queries" },
      { name: "PostgreSQL", icon: <SiPostgresql />, desc: "Relational data, CDC source with Debezium" },
      { name: "MongoDB", icon: <SiMongodb />, desc: "NoSQL databases, document models" },
      { name: "SQLite", icon: <SiSqlite />, desc: "Lightweight databases, local storage" }
    ]
  },
  projects: [
    {
      title: "Open Source: Apache Superset",
      badge: "2 merged PRs",
      description: "Merged contributions to Apache Superset, the open-source data visualization platform. Persisted dashboard native-filter state across navigation, and added label truncation controls and smart legend tooltips for pie charts with long names.",
      links: [
        { label: "PR #43108", url: "https://github.com/apache/superset/pull/43108" },
        { label: "PR #44147", url: "https://github.com/apache/superset/pull/44147" }
      ],
      techStack: ["TypeScript", "React", "Apache ECharts", "Open Source"]
    },
    {
      title: "Arthacharya AI",
      badge: "Google Agentic AI Hackathon Finalist",
      description: "Agentic AI financial advisor that analyzes a user's finances in real time, detects emergency-fund shortfalls before they become a crisis, recommends actions with confidence scores and carries out the ones the user approves.",
      links: [
        { label: "GitHub", url: "https://github.com/yudh-is-sthir/Arthacharya-AI" },
        { label: "Live demo", url: "https://arthacharya-a1303.web.app" }
      ],
      techStack: ["Agentic AI", "n8n", "Go", "MCP", "Firebase"]
    },
    {
      title: "Deepfake and Phishing Detection using VLMs and Blockchain",
      description: "Multimodal detection system combining text, image and audio analysis using BERT, ViT and Wav2Vec2 models. FastAPI backend with MongoDB, JWT authentication and a real-time React dashboard.",
      links: [{ label: "GitHub", url: "https://github.com/omsn2/deepfake-and-phishing-detection-using-VLM-and-Blockchain" }],
      techStack: ["Python", "React", "VLMs", "FastAPI", "MongoDB", "Blockchain"]
    },
    {
      title: "LangChain Q&A Tool for PDFs and URLs",
      badge: "IEEE paper",
      description: "Answers questions over PDFs and web pages with LangChain, LLMs and FAISS vector search. Adds named-entity recognition, sentiment analysis, summarization, translation into 10 languages and text-to-speech.",
      links: [{ label: "GitHub", url: "https://github.com/omsn2/Langchain_Q-A_tool_using_PDF_URL" }],
      techStack: ["LangChain", "Python", "FAISS", "NLP"]
    },
    {
      title: "SeatFit",
      description: "Full-stack seat booking, shift planning and dynamic pricing for study centres, with an admin occupancy dashboard and seat heatmaps.",
      links: [{ label: "GitHub", url: "https://github.com/omsn2/SeatFit" }],
      techStack: ["TypeScript", "Full Stack", "Monorepo"]
    },
    {
      title: "Omnis Desktop Search",
      description: "Lightning-fast, privacy-first desktop file search for Windows.",
      links: [{ label: "GitHub", url: "https://github.com/omsn2/omnis--Desktop-Search-App" }],
      techStack: ["Python", "Windows", "Search"]
    }
  ],
  certifications: [
    {
      title: "Azure AI Fundamentals (AI-900) Course - KodeKloud",
      image: "/assets/certificates/Azure_page-0001.jpg"
    },
    {
      title: "Docker Training Course for the Absolute Beginner - KodeKloud",
      image: "/assets/certificates/Docker_page-0001.jpg"
    },
    {
      title: "Data Analytics Job Simulation - Deloitte",
      image: "/assets/certificates/deloiteeData_page-0001.jpg"
    }
  ],
  awards: [
    {
      title: "Google Agentic AI Hackathon Finalist",
      description: "Finalist with Arthacharya AI, an agentic AI financial advisor built with n8n workflows, a Go MCP server, LLMs and Firebase.",
      year: "2025",
      icon: "🏆"
    }
  ],
  contact: {
    email: "omusnagansur989@gmail.com",
    phone: "+91 8623072529",
    location: "Bangalore, India"
  }
};
