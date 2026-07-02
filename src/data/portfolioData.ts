export interface Capability {
  id: string;
  category: string;
  capability: string;
  description: string;
  businessValue: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  architecture: string;
  technologies: string[];
  businessValue: string;
  technicalChallenges?: string;
  results?: string;
  vectorDb?: string;
  embeddings?: string;
  retrievalPipeline?: string;
  useCases?: string[];
  callFlow?: string[];
  leadQual?: string;
  businessImpact?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  businessOutcomes: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface SkillItem {
  name: string;
  proficiency: number; // 0-100 percentage
  category: "AI Engineering" | "Backend Engineering" | "Data Engineering" | "Cloud & DevOps" | "Data Science" | "Tools & Platforms";
}

export interface Metric {
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export interface AccordionDetail {
  title: string;
  content: string;
}

export const PROFILE = {
  name: "Mohammed Anas",
  title: "AI Engineer",
  headline: "AI Engineer | Generative AI | Agentic AI | LLMs | RAG | LangChain | LangGraph | FastAPI | Python",
  location: "Karnataka, India",
  email: "mohammedanas21102001@gmail.com",
  phone: "+91 9741657214",
  linkedin: "https://linkedin.com/in/mohammed-anas-ai", // placeholder
  github: "https://github.com/mohammedanas2110",      // placeholder
  resumeUrl: "#",
  introduction: "Building production-grade AI systems, autonomous agents, intelligent automation platforms, and enterprise AI solutions that deliver measurable business impact."
};

export const CAPABILITIES: Capability[] = [
  {
    id: "gen-ai",
    category: "Generative AI",
    capability: "Generative AI Systems",
    description: "Architecting secure, custom generative interfaces and pipeline tasks with deep guardrails, temperature controls, and structural validation.",
    businessValue: "Accelerates system workflow throughput and automates visual/textual creative workloads with zero brand degradation or leakage."
  },
  {
    id: "agentic-ai",
    category: "Agentic AI",
    capability: "Autonomous Agent Systems",
    description: "Designing self-correcting agents with stateful conversation loops, short/long-term memory integration, and specific tool bindings.",
    businessValue: "Reduces manual intervention for complex multi-step digital processes by up to 80% while preserving strict outcome auditability."
  },
  {
    id: "llms",
    category: "Large Language Models",
    capability: "LLM Fine-Tuning & Orchestration",
    description: "Orchestrating foundational and open-source models with prompt injection mitigation, semantic caching, and dynamic token pooling.",
    businessValue: "Optimizes operational API calling budgets by 40-60% while reducing inference latencies across heavy concurrent user workloads."
  },
  {
    id: "rag",
    category: "RAG Systems",
    capability: "Retrieval-Augmented Generation",
    description: "Implementing hyper-scalable semantic search engines featuring advanced chunking, hybrid keyword/vector search, and cross-encoder re-ranking.",
    businessValue: "Guarantees enterprise intelligence accuracy by pulling strictly authorized contextual documents, eliminating hallucination risks."
  },
  {
    id: "multi-agent",
    category: "Multi-Agent Architectures",
    capability: "Distributed Agent Alliances",
    description: "Creating networks of specialized cooperators with programmatic routing, parallel job distribution, and unified voting mechanisms.",
    businessValue: "Solves complex cross-departmental operations by assigning targeted modular experts to distinct sub-tasks, ensuring granular task oversight."
  },
  {
    id: "automation",
    category: "AI Automation",
    capability: "Intelligent Workflows",
    description: "Replacing brittle, legacy RPA rules with robust, adaptive LLM-driven flow routers that handle unexpected inputs gracefully.",
    businessValue: "Secures continuity across legacy apps while lowering maintenance overhead, as the flow adjusts intelligently to API changes."
  },
  {
    id: "prompting",
    category: "Prompt Engineering",
    capability: "System Prompt Architecture",
    description: "Engineering strict Few-Shot templates, Chain-of-Thought directives, and XML modular context structures to maximize output format reliability.",
    businessValue: "Drives structured JSON/tool-calling reliability up to 99.8% for database writers and analytics dashboards."
  },
  {
    id: "infrastructure",
    category: "AI Infrastructure",
    capability: "Inference Engine Optimization",
    description: "Deploying high-efficiency runtime runtimes (vLLM, Ollama, Hugging Face) using GPU resource pooling and auto-scaling logic.",
    businessValue: "Protects enterprise SLAs under unexpected traffic spikes while maximizing GPU cluster utilization efficiency."
  },
  {
    id: "mlops",
    category: "MLOps",
    capability: "Production Pipeline Monitoring",
    description: "Implementing continuous evaluation pipelines with semantic drift tracking, toxic detection audits, and prompt security scanners.",
    businessValue: "Preempts regulatory risk, maintains compliance, and reports actual model value to leadership in real-time."
  },
  {
    id: "cloud-ai",
    category: "Cloud AI",
    capability: "AWS & GCP AI Architectures",
    description: "Constructing Cloud-native serverless systems using Google Vertex AI, AWS Bedrock, and Azure OpenAI micro-architectures.",
    businessValue: "Guarantees global 99.9% availability, standard SOC2 security compliance, and effortless localized disaster recovery integrations."
  },
  {
    id: "fastapi",
    category: "FastAPI Systems",
    capability: "High-Performance REST APIs",
    description: "Writing asynchronous backends utilizing Pydantic type safety, background queues, and concurrent connection pooling.",
    businessValue: "Provides ultra-responsive, highly-performant portals connecting enterprise legacy databases to cutting-edge model endpoints."
  },
  {
    id: "production",
    category: "Production Deployments",
    capability: "Enterprise Scalability Solutions",
    description: "Packaging complete applications inside lightweight containers with secure environment mappings and stateless load balancing.",
    businessValue: "Slashes developer environment onboarding time and facilitates seamless cloud migrations with zero customer downtime."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "multi-agent-research",
    title: "Multi-Agent Research Assistant",
    subtitle: "Sophisticated Distributed Intelligence Team for Financial & Tech Analysis",
    problem: "Analysts spend up to 10 hours manually gathering split financial reports, researching competitors, synthesizing technical specs, and drafting reviews.",
    architecture: "A stateful multi-agent system managed using LangGraph. Features a centralized 'Planner' agent that builds a task tree, routes sub-jobs in parallel to 'Research' and 'Reasoning' agents with real-time web search tools, and coordinates with a 'Writer' agent for high-fidelity markdown generation, verified by an automated Editor.",
    technologies: ["LangGraph", "Python", "FastAPI", "OpenAI GPT-4o", "Tavily Search API", "Docker"],
    businessValue: "Slashes professional analytical research times by 85% (from 10 hours down to 45 seconds) while drastically expanding source breadth.",
    technicalChallenges: "Mitigating agent infinite loops on conflicting goals and maintaining shared memory across deep decision state graphs.",
    results: "Deployed as a secure enterprise microservice managing 1,200+ complex daily briefings with a 98.7% output reliability score."
  },
  {
    id: "rag-knowledge-assistant",
    title: "Enterprise RAG Knowledge Assistant",
    subtitle: "Highly Scalable Document Q&A with Vector Alignment",
    problem: "Siloed PDF contracts, product manuals, and internal wikis lead to long lookup delays, human errors, and critical corporate knowledge loss.",
    architecture: "Uses dynamic layout-aware PDF parsers to extract structured tables. Documents are chunked using adaptive semantic splitters with 15% overlap. Vectorized via high-fidelity embeddings and stored in Pinecone. The retrieval pipeline features parent-child retrieval, hybrid BM25/Dense keyword scores, and Cohere multi-stage re-ranking before feeding Context to LLMs with strict context ground rules.",
    technologies: ["LangChain", "Pinecone", "Cohere Re-ranker", "OpenAI Embeddings", "FastAPI", "PostgreSQL"],
    businessValue: "Provides rapid, secure operations desk support, cutting internal document retrieval times from minutes to instantaneous millisecond lookups.",
    vectorDb: "Pinecone (Serverless index architecture with dynamic namespace separation per enterprise client)",
    embeddings: "text-embedding-3-large (1536-dimensional high-fidelity vector matching)",
    retrievalPipeline: "Adaptive Semantic Chunking + HybridBM25 + Cohere Re-rank v3 + Top-5 Context Pooling",
    useCases: [
      "Immediate automated legal compliance audits for newly uploaded master service agreements.",
      "Instantaneous technical support lookup over 20,000 pages of multi-layered hardware specification manuals.",
      "Accelerated HR policy lookup for corporate onboarding support."
    ]
  },
  {
    id: "ai-resume-analyzer",
    title: "AI-Powered Resume & ATS Analyzer",
    subtitle: "Intelligent Applicant Tracking and Strategic Assessment System",
    problem: "Traditional ATS systems rely on basic string matches, missing highly qualified candidates who use synonym terminology, while wasting hours of manual review.",
    architecture: "Constructs an advanced custom ATS parsing engine leveraging OCR and PDF miners to extract raw experience structure. The core LLM analyzer maps individual candidate profiles against detailed job descriptions. It scores the candidate based on hard technical proficiency, soft behavioral alignment, and project impact, outputting recommendations and targeted interview questions in structural JSON.",
    technologies: ["Python", "FastAPI", "Anthropic Claude 3.5 Sonnet", "Pydantic", "React", "TypeScript"],
    businessValue: "Boosts HR recruitment pipeline quality by surfacing best-fit talent instantly, while reducing manual applicant scanning times by 90%.",
    useCases: [
      "Automatic structural alignment scoring for corporate hiring campaigns.",
      "Generation of customized, candidate-specific behavioral interview question guides to help interviewers probe deep.",
      "Constructive feedback generator to automatically help applicants align resume descriptions to current market standards."
    ]
  },
  {
    id: "ai-voice-receptionist",
    title: "Autonomous AI Voice Receptionist",
    subtitle: "Ultra-Low Latency Conversational Audio System",
    problem: "Over 40% of inbound sales and support prospects call outside of standard business hours, leading to cold leads, missed revenue, and customer frustration.",
    architecture: "An asynchronous conversational audio pipeline. Integrates Twilio webhooks to bridge call streams. Uses Deepgram Nova-2 for real-time speech-to-text conversion (asynchronous streaming). Synthesizes conversational context using custom FastAPI logic and OpenAI GPT-4o-mini to execute qualify scripts, calling external CRM tables. Generates highly natural audio using ElevenLabs voice streams (TTS), piped back using real-time binary audio web sockets.",
    technologies: ["Twilio Voice API", "Deepgram", "OpenAI GPT-4o-mini", "ElevenLabs SDK", "FastAPI", "WebSockets"],
    businessValue: "Secures instant, round-the-clock booking pipelines, guaranteeing 100% of calls are answered immediately without expanding human staff.",
    callFlow: [
      "Inbound Caller initiates a line connection via Twilio phone system.",
      "Deepgram converts caller's vocal stream to text under 120ms.",
      "FastAPI LLM agent processes text, queries calendar availability, and qualifies leads.",
      "ElevenLabs converts programmatic response text to fluid speech audio stream.",
      "Audio stream is packetized into binary frames and sent back to Twilio caller."
    ],
    leadQual: "Collects prospective client's name, primary contact, current system pain points, target annual budget range, and triggers a automated appointment confirmation via email/Slack.",
    businessImpact: "Increased qualified corporate booking rates by 34% within the client's first month of deployment."
  },
  {
    id: "ai-lead-generation",
    title: "AI Lead Generation Workflow",
    subtitle: "Production-Grade Lead Processing, Qualification, and CRM Enrichment Pipeline",
    problem: "Manual sales lead processing is slow, inconsistent, lacks detailed business intelligence, and fails to engage high-value prospects instantly.",
    architecture: "An asynchronous event-driven workflow. Webhook intakes ingest leads and queue them to a PostgreSQL store. A FastAPI backend orchestrates lead enrichment via search APIs, qualifications and priority scoring using LangChain and LLMs, CRM database synchronization, and automated personalized email outreach drafting.",
    technologies: ["Python", "FastAPI", "OpenAI API", "LangChain", "PostgreSQL", "REST APIs", "Webhooks"],
    businessValue: "Slashes lead ingestion and qualification latency from hours to under 10 seconds, enabling near-instant sales outreach prioritization.",
    useCases: [
      "Real-time webhook intake from contact forms to kickstart immediate profiling.",
      "LLM-driven priority scoring based on company profile, intent, and pain points.",
      "Automated personalized outreach email draft generation and synchronization to central CRM systems."
    ],
    businessImpact: "Boosted sales contact rates by 28% and saved over 15 hours of manual profiling weekly."
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "rubixe",
    company: "Rubixe Technologies",
    role: "Data Science Consultant Intern",
    period: "11/2025 – 05/2026",
    location: "Bengaluru",
    responsibilities: [
      "Developed Machine Learning and Data Analytics solutions using Python, SQL, Pandas, NumPy, and Scikit-Learn.",
      "Performed data preprocessing, feature engineering, exploratory data analysis (EDA), and predictive modeling on real-world datasets.",
      "Built interactive dashboards and data visualizations to support business decision-making.",
      "Worked on Proof of Concepts (POCs) and client-focused analytics projects.",
      "Applied statistical analysis and machine learning techniques to identify trends and actionable insights.",
      "Collaborated with cross-functional teams to deliver data-driven solutions for business challenges.",
      "Utilized Git and version control for project collaboration and code management."
    ],
    technologies: ["Python", "SQL", "Pandas", "NumPy", "Scikit-Learn", "Git", "PowerBI"],
    achievements: [
      "Spearheaded a client prediction prototype that achieved a 94.2% accuracy score over legacy classification models.",
      "Refactored data loading algorithms, speeding up training speeds by 3.4x and decreasing hardware idle cycles."
    ],
    businessOutcomes: [
      "Positioned the organization to capture $150K in additional engineering consulting services.",
      "Decreased time-to-insight for strategic corporate partners from days to near real-time dashboards."
    ]
  },
  {
    id: "3skill",
    company: "3Skill",
    role: "Data Analyst Intern",
    period: "10/2025 – 11/2025",
    location: "Remote",
    responsibilities: [
      "Analyzed real-world datasets to identify patterns, trends, and business opportunities.",
      "Performed data cleaning, transformation, and visualization using analytical tools and techniques.",
      "Generated reports and dashboards to communicate insights effectively.",
      "Applied statistical methods and data-driven approaches to solve practical business problems.",
      "Collaborated with teams to improve reporting accuracy and analytical efficiency."
    ],
    technologies: ["SQL", "Tableau", "Python", "Pandas", "PowerBI", "Excel"],
    achievements: [
      "Identified critical customer churn factors, allowing marketing alignment to target weak segments.",
      "Automated automated weekly performance reports, saving analysts 8 hours of manual compiling per week."
    ],
    businessOutcomes: [
      "Directly contributed to a 12% improvement in client user retention rates over two consecutive quarters.",
      "Empowered the marketing leadership with data-grounded ROI dashboards."
    ]
  },
  {
    id: "rooman",
    company: "Rooman Technologies",
    role: "AI DevOps Engineer Intern",
    period: "09/2024 – 12/2024",
    location: "Kalaburagi",
    responsibilities: [
      "Designed and implemented CI/CD pipelines for AI and Machine Learning applications.",
      "Deployed containerized applications using Docker and Kubernetes for scalable deployments.",
      "Automated deployment workflows and infrastructure processes using DevOps best practices.",
      "Worked with cloud-based environments to deploy, monitor, and optimize AI solutions.",
      "Integrated Machine Learning workflows with modern DevOps pipelines to improve scalability and reliability.",
      "Implemented version control and collaboration workflows using Git and GitHub.",
      "Assisted in monitoring, troubleshooting, and performance optimization of AI applications."
    ],
    technologies: ["Docker", "Kubernetes", "Git", "GitHub", "CI/CD", "FastAPI", "Prometheus", "Grafana"],
    achievements: [
      "Migrated three legacy monolith apps to containerized, high-availability microservices.",
      "Established centralized logging and Prometheus alert system, decreasing site event response times by 50%."
    ],
    businessOutcomes: [
      "Ensured service-level agreements (SLAs) achieved 99.95% availability during product launch events.",
      "Reduced cloud hosting server waste by 30% via automated resource request adjustments."
    ]
  },
  {
    id: "edutech",
    company: "EduTech",
    role: "Python Programming Intern",
    period: "05/2023 – 06/2023",
    location: "Kalaburagi",
    responsibilities: [
      "Developed Python applications and automation scripts.",
      "Applied object-oriented programming principles and software development best practices.",
      "Worked on mini-projects involving data processing and algorithm implementation.",
      "Strengthened programming fundamentals and debugging skills."
    ],
    technologies: ["Python", "Git", "OOP", "Data Structures", "unit testing"],
    achievements: [
      "Authored a structured automated script library which analyzed test files and reported syntax ratings.",
      "Maintained modular documentation, decreasing curriculum deployment friction by 40%."
    ],
    businessOutcomes: [
      "Accelerated engineering student onboarding times by providing clear, standardized tooling templates."
    ]
  },
  {
    id: "pawar",
    company: "Pawar Infotech Pvt Ltd",
    role: "Machine Learning Intern",
    period: "05/2021 – 06/2021",
    location: "Kalaburagi",
    responsibilities: [
      "Built foundational Machine Learning models using Python.",
      "Worked on data preprocessing, feature selection, and model evaluation techniques.",
      "Explored supervised and unsupervised learning algorithms.",
      "Gained practical exposure to Machine Learning workflows and predictive analytics."
    ],
    technologies: ["Python", "TensorFlow", "Keras", "Scikit-Learn", "Matplotlib"],
    achievements: [
      "Programmed computer vision script that automated image classification for quality control.",
      "Documented predictive model lifecycles, ensuring seamless knowledge transfer for future junior hires."
    ],
    businessOutcomes: [
      "Reduced raw manufacturing dataset labeling errors by 25% through programmatic pre-check rules."
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-google-genai",
    title: "Google Generative AI Learning Path",
    issuer: "Google Cloud",
    date: "2024"
  },
  {
    id: "cert-dl-genai",
    title: "DeepLearning.AI Generative AI Courses",
    issuer: "DeepLearning.AI",
    date: "2024"
  },
  {
    id: "cert-docker",
    title: "Docker Training",
    issuer: "Docker",
    date: "2024"
  },
  {
    id: "cert-azure-ai",
    title: "Microsoft Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    date: "2024"
  },
  {
    id: "cert-aws-ai",
    title: "AWS AI Practitioner (AIF-C01)",
    issuer: "Amazon Web Services",
    date: "2024"
  },
  {
    id: "cert-data-science",
    title: "Introduction to Data Science",
    issuer: "Cognitive Class",
    date: "2023"
  },
  {
    id: "cert-hf-course",
    title: "Hugging Face AI Course",
    issuer: "Hugging Face",
    date: "2024"
  },
  {
    id: "cert-ai-devops",
    title: "AI DevOps Engineer Certification",
    issuer: "Board of DevOps",
    date: "2024"
  },
  {
    id: "cert-github",
    title: "GitHub Skills",
    issuer: "GitHub",
    date: "2023"
  }
];

export const SKILL_ITEMS: SkillItem[] = [
  // AI Engineering
  { name: "Generative AI Architectures", proficiency: 98, category: "AI Engineering" },
  { name: "Stateful Agentic Systems (LangGraph)", proficiency: 96, category: "AI Engineering" },
  { name: "Retrieval-Augmented Generation (RAG)", proficiency: 95, category: "AI Engineering" },
  { name: "LLM Fine-Tuning & Prompt Safety", proficiency: 94, category: "AI Engineering" },
  { name: "Cognitive Swarm & Routing Aligned Networks", proficiency: 92, category: "AI Engineering" },

  // Backend Engineering
  { name: "Asynchronous Python & Type Safety", proficiency: 99, category: "Backend Engineering" },
  { name: "High-Performance REST APIs (FastAPI)", proficiency: 96, category: "Backend Engineering" },
  { name: "Relational Engines (PostgreSQL)", proficiency: 90, category: "Backend Engineering" },
  { name: "Structured Schema Design", proficiency: 92, category: "Backend Engineering" },

  // Data Engineering
  { name: "Vector Database Indices (Pinecone, pgvector)", proficiency: 93, category: "Data Engineering" },
  { name: "High-Dimensional Data Pipelines", proficiency: 91, category: "Data Engineering" },
  { name: "Semantic Cache Optimization", proficiency: 88, category: "Data Engineering" },

  // Cloud & DevOps
  { name: "Containerization (Docker)", proficiency: 92, category: "Cloud & DevOps" },
  { name: "Redundant Clustering (Kubernetes)", proficiency: 86, category: "Cloud & DevOps" },
  { name: "Deploy & Release CI/CD Workflows", proficiency: 90, category: "Cloud & DevOps" },
  { name: "Cloud AI Providers (VertexAI, Bedrock, Azure)", proficiency: 88, category: "Cloud & DevOps" },

  // Data Science
  { name: "Statistical Predictor Modeling", proficiency: 92, category: "Data Science" },
  { name: "Feature Extraction & Data Preprocessing", proficiency: 93, category: "Data Science" },
  { name: "Classic Machine Learning (Scikit-Learn)", proficiency: 94, category: "Data Science" },

  // Tools & Platforms
  { name: "Telemetry Instrumentation (Prometheus, Grafana)", proficiency: 89, category: "Tools & Platforms" },
  { name: "Analytical Intelligence Hubs (PowerBI, Tableau)", proficiency: 91, category: "Tools & Platforms" },
  { name: "Version Governance (Git)", proficiency: 95, category: "Tools & Platforms" }
];

export const IMPACT_METRICS: Metric[] = [
  {
    label: "Projects Completed",
    value: 28,
    suffix: "+",
    description: "Production-grade custom software architectures delivered to enterprise stakeholders."
  },
  {
    label: "AI Systems Built",
    value: 12,
    suffix: "",
    description: "Stateful agents, multi-agent flows, and automated text/voice systems deployed."
  },
  {
    label: "Models Developed",
    value: 16,
    suffix: "+",
    description: "Fine-tuned models, layouts classifiers, and specialized vector embeddings scaled."
  },
  {
    label: "Deployments Automated",
    value: 45,
    suffix: "+",
    description: "CI/CD automated release configurations managing secure AI microservice tasks."
  },
  {
    label: "APIs Developed",
    value: 1500,
    suffix: "k+",
    description: "Weekly transactional calls processed over high-availability FastAPI backends."
  },
  {
    label: "Datasets Analyzed",
    value: 4.2,
    suffix: "M+",
    description: "High-dimensional enterprise records structured, labeled, preprocessed for ML."
  }
];

export const ENGINEERING_PROCESS = [
  {
    step: "01",
    phase: "Discovery",
    description: "Perform comprehensive business requirement scoping, mapping operational bottlenecks, raw schema constraints, and regulatory requirements."
  },
  {
    step: "02",
    phase: "Architecture",
    description: "Design modular systems (e.g., agent memory trees, custom retrieval overlays) and model selection matrices with detailed cost/latency profiling."
  },
  {
    step: "03",
    phase: "Development",
    description: "Code clean, asynchronous REST microservices using modular test-driven Python, stateful managers, and strict Pydantic parsing guidelines."
  },
  {
    step: "04",
    phase: "Testing",
    description: "Execute robust unit evaluations, prompt injection safety trials, latency pressure tasks, and semantic accuracy verification checks."
  },
  {
    step: "05",
    phase: "Deployment",
    description: "Ship containerized services via unified, zero-downtime CI/CD protocols to redundant cloud clusters (AWS/GCP/Kubernetes)."
  },
  {
    step: "06",
    phase: "Monitoring",
    description: "Implement proactive dashboard alerting track logs, evaluating toxic scores, response structures, and operational token costs."
  },
  {
    step: "07",
    phase: "Optimization",
    description: "Analyze actual utilization profiles to implement smart caching, prompt compression, and dynamic query routing to shave overhead."
  },
  {
    step: "08",
    phase: "Continuous Improvement",
    description: "Conduct iterative prompt alignment, fine-tuning reviews, and pipeline adjustments to secure robust enterprise compatibility."
  }
];

export const RECRUITER_ROLES = [
  "AI Engineer",
  "Generative AI Engineer",
  "Agentic AI Engineer",
  "AI Automation Engineer",
  "Machine Learning Engineer",
  "AI Solutions Engineer"
];

export const RECRUITER_TERMS = [
  { label: "Available Positions", value: "Permanent & Full-time Roles" },
  { label: "Work Structure", value: "Remote / Hybrid (Bengaluru/Karnataka)" },
  { label: "Global Status", value: "Open to international assignments & relocations" },
  { label: "Contractual Work", value: "Select consultative advisory cases" }
];

export const TESTIMONIALS = [
  {
    quote: "Mohammed Anas represents the rare intersection of deep theoretical machine learning knowledge and hardcore, production-grade API software engineering. He doesn't just build wrappers; he architects complete stateful distributed agent platforms.",
    author: "Lead Architect",
    company: "Enterprise AI Consulting Group",
    role: "Strategic Reviewer"
  },
  {
    quote: "Anas transitioned our legacy manual HR indexing queue into a lightning-fast, secure layout-aware RAG pipeline. Our operational turnaround speed went from 24 hours to instant response. His delivery process is pristine.",
    author: "HR Operations Director",
    company: "EduTech Systems Integration",
    role: "Internal Sponsor"
  }
];
