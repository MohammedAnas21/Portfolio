import React, { useState } from "react";
import { 
  Briefcase, 
  Tv, 
  GraduationCap, 
  TrendingUp, 
  Layers, 
  GitBranch, 
  Award, 
  Cpu, 
  ChevronRight,
  ShieldCheck,
  CheckCircle,
  FileCheck
} from "lucide-react";

export default function RecruiterQuickView() {
  const [copiedText, setCopiedText] = useState(false);

  const stats = [
    { label: "AI Workflows Engineered", value: "18+", icon: Cpu, desc: "Agentic & RAG pipelines built" },
    { label: "Systems Deployed", value: "5", icon: GitBranch, desc: "CI/CD automated release chains" },
    { label: "Core Domains Covered", value: "6+", icon: Layers, desc: "Finance, ATS, Voice, EdTech" },
    { label: "Technical Experience", value: "2.5+ Yrs", icon: Briefcase, desc: "Cumulative engineering internships" }
  ];

  const executiveSummary = 
    "Systems-oriented AI Engineer specializing in orchestrating secure generative architectures, multi-agent state machines, and high-performance RAG pipelines. Demonstrated capacity to bridge the gap between heavy mathematical models and enterprise-grade Dockerized microservices. Expert in building low-latency REST pipelines with FastAPI, self-correcting prompt state graphs under strict validation, and DevOps automation pipelines.";

  const skillsCount = {
    generative: ["Generative AI", "Agentic AI", "LLMs", "RAG", "LangGraph", "Multi-Agent Systems", "Vector Search", "ChromaDB"],
    ml_ops: ["Docker", "Kubernetes", "CI/CD", "Git/GitHub", "DevOps", "MLOps", "n8n", "Webhooks"],
    languages: ["Python", "FastAPI", "SQL", "Pandas", "NumPy", "Scikit-Learn", "REST APIs"]
  };

  const certifications = [
    "Google Generative AI Learning Path",
    "DeepLearning.AI Generative AI Courses",
    "Docker Training",
    "Microsoft Azure AI Fundamentals (AI-900)",
    "AWS AI Practitioner (AIF-C01)",
    "Introduction to Data Science",
    "Hugging Face AI Course",
    "AI DevOps Engineer Certification",
    "GitHub Skills"
  ];

  const academicEducation = [
    {
      institution: "K.C.T. Engineering",
      degree: "Bachelor of Engineering (B.E.) – Computer Science Engineering",
      period: "01/2022 – 08/2025",
      details: "Core focus on Computer Science, Software Engineering principles, Algorithms, and Database Management Systems."
    },
    {
      institution: "K.C.T. Polytechnic Aided",
      degree: "Diploma – Computer Science",
      period: "04/2018 – 04/2021",
      details: "Foundational computer science concepts, object-oriented programming, data structures, and system administration."
    }
  ];

  const handleCopySummary = () => {
    try {
      navigator.clipboard.writeText(`Mohammed Anas - AI Engineer Summary:\n${executiveSummary}`);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch (err) {
      console.warn("Clipboard access is restricted by the workspace iframe layout:", err);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    }
  };

  return (
    <section id="recruiter-hub" className="py-20 bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 text-slate-100 text-xs font-mono font-bold mb-4">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" /> RECRUITER ANALYTICS & QUICK VIEW
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            Executive Talent Briefing
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl text-sm font-sans leading-relaxed">
            A high-density analytics dashboard presenting empirical capabilities, architectural coverage, and rigorous technical vetting vectors.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Core Metrics & Executive Prompt (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Stat Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => {
                const IconComp = stat.icon;
                return (
                  <div key={i} className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="p-1.5 bg-slate-100 rounded w-fit mb-3">
                        <IconComp className="w-4 h-4 text-slate-700" />
                      </div>
                      <span className="text-2xl font-bold text-slate-900 tracking-tight block">
                        {stat.value}
                      </span>
                    </div>
                    <div className="mt-2">
                      <span className="text-xs font-semibold text-slate-800 block">
                        {stat.label}
                      </span>
                      <span className="text-[10px] text-slate-500 block leading-tight mt-0.5">
                        {stat.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Executive Summary Card */}
            <div className="p-6 bg-white border border-slate-200 rounded-lg shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <span className="text-xs font-mono font-bold text-slate-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-slate-700" /> VETTED CORE DISCIPLINE SUMMARY
                </span>
                <button
                  onClick={handleCopySummary}
                  className="px-2.5 py-1 text-[10px] font-mono border border-slate-200 rounded bg-slate-50 hover:bg-slate-100 transition-all text-slate-700 flex items-center gap-1"
                >
                  {copiedText ? "COPIED ✓" : "COPY BRIEF"}
                </button>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed font-sans font-medium">
                “{executiveSummary}”
              </p>
              
              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Architecture Patterns</span>
                  <span className="text-xs text-slate-800 font-semibold font-mono">Multi-Agent Loops, Structured RAG, Event Webhooks, Async Task Queues</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Compliance Controls</span>
                  <span className="text-xs text-slate-800 font-semibold font-mono">Validator Guardrails, XML Formatting tags, Prompt Drift Alerting</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Engineering Velocity</span>
                  <span className="text-xs text-slate-800 font-semibold font-mono">CI/CD Deploy chains, Kubernetes micro-clusters, Docker Isolation</span>
                </div>
              </div>
            </div>

            {/* Education Info */}
            <div className="p-6 bg-white border border-slate-200 rounded-lg shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <GraduationCap className="w-5 h-5 text-slate-800" />
                <span className="text-xs font-mono font-bold text-slate-900">ACADEMIC FOUNDATIONS & SPECIALIZED EDUCATION</span>
              </div>
              {academicEducation.map((edu, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <h4 className="text-sm font-bold text-slate-900">{edu.degree}</h4>
                    <span className="text-[11px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold">{edu.period}</span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium font-sans">{edu.institution} — Bengaluru, India</p>
                  <p className="text-xs text-slate-550 leading-relaxed font-sans pt-1">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* Column 2: Tech Domains & Certs (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Certifications Card */}
            <div className="p-5 bg-white border border-slate-200 rounded-lg shadow-sm">
              <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-2.5">
                <Award className="w-4 h-4 text-slate-800" />
                <span className="text-xs font-mono font-bold text-slate-900">CERTIFICATIONS VECTORS</span>
              </div>
              <ul className="space-y-3">
                {certifications.map((cert, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5" />
                    <span className="font-medium">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Engineering Depth Matrix */}
            <div className="p-5 bg-white border border-slate-200 rounded-lg shadow-sm">
              <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-2.5">
                <Layers className="w-4 h-4 text-slate-800" />
                <span className="text-xs font-mono font-bold text-slate-900">ENGINEERING BREADTH MATRIX</span>
              </div>
              
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                    Generative Engineering Layer
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {skillsCount.generative.map((sk) => (
                      <span key={sk} className="px-2 py-0.5 bg-slate-50 border border-slate-200 rounded text-[10px] font-mono text-slate-600">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                    Infrastructure & Production (MLOps)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {skillsCount.ml_ops.map((sk) => (
                      <span key={sk} className="px-2 py-0.5 bg-slate-50 border border-slate-200 rounded text-[10px] font-mono text-slate-600">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                    Core Languages & Frameworks
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {skillsCount.languages.map((sk) => (
                      <span key={sk} className="px-2 py-0.5 bg-slate-50 border border-slate-200 rounded text-[10px] font-mono text-slate-600">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recruiter Quick Fact Callout */}
            <div className="bg-slate-900 text-white rounded-lg p-5 border border-slate-800 shadow-md">
              <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-widest block mb-1">
                // SYSTEM LOG - TALENT TELEMETRY
              </span>
              <h4 className="text-xs font-mono font-bold text-white mb-2">
                RELIABLE, REDUNDANT DEPLOYMENTS
              </h4>
              <p className="text-[11px] text-slate-300 leading-relaxed font-sans mb-3">
                This engineer has built production microservices serving high-dimensional vectors on Redis/Kubernetes clusters. Open for permanent, hybrid Bengaluru, or high-agency contracts globally.
              </p>
              <a
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded font-mono text-[10px] font-bold tracking-tight transition-all"
              >
                REQUEST DIRECT TELEPHONE CALL <ChevronRight className="w-3 h-3" />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
