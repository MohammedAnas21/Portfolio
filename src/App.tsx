import React, { useState } from "react";
import { 
  ArrowUpRight, 
  Cpu, 
  Layers, 
  Code, 
  Database, 
  Terminal, 
  Server, 
  Globe, 
  TrendingUp, 
  CheckCircle, 
  HelpCircle, 
  UserCheck, 
  Phone, 
  Mail, 
  FileText, 
  Linkedin, 
  Github, 
  Send,
  Eye,
  Info
} from "lucide-react";

// Import modular sub-components
import Navigation from "./components/Navigation";
import ArchitectureExplorer from "./components/ArchitectureExplorer";
import SystemDesignInterview from "./components/SystemDesignInterview";
import EngineeringDecisionRecords from "./components/EngineeringDecisionRecords";
import TechnicalWritingHub from "./components/TechnicalWritingHub";
import SkillsGraph from "./components/SkillsGraph";
import CommandPalette from "./components/CommandPalette";
import RecruiterQuickView from "./components/RecruiterQuickView";
import ProjectDashboard from "./components/ProjectDashboard";
import ExperiencesSection from "./components/ExperiencesSection";
import SkillsMatrix from "./components/SkillsMatrix";
import ImpactMetrics from "./components/ImpactMetrics";
import ConsultingChatbot from "./components/ConsultingChatbot";

// New Enterprise Executive components imports
import ExecutiveDashboard from "./components/ExecutiveDashboard";
import EnterpriseSolutions from "./components/EnterpriseSolutions";
import SolutionsShowroom from "./components/SolutionsShowroom";
import ConsultingProposal from "./components/ConsultingProposal";
import CtoArchitectureReview from "./components/CtoArchitectureReview";
import SystemDesignLab from "./components/SystemDesignLab";
import CapabilityMapping from "./components/CapabilityMapping";
import BusinessImpactSimulator from "./components/BusinessImpactSimulator";
import PlaybookLibrary from "./components/PlaybookLibrary";
import TechnicalLeadership from "./components/TechnicalLeadership";

// Import core profile assets
import { 
  PROFILE, 
  CAPABILITIES, 
  PROJECTS, 
  ENGINEERING_PROCESS, 
  RECRUITER_ROLES, 
  RECRUITER_TERMS, 
  TESTIMONIALS,
  CERTIFICATIONS
} from "./data/portfolioData";

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("multi-agent-research");
  const [proposalSent, setProposalSent] = useState(false);
  const [proposalForm, setProposalForm] = useState({
    name: "",
    org: "",
    email: "",
    role: "Full-Time Role Recruitment",
    message: ""
  });

  // Collapsible drawers toggles
  const [isExecutiveDashboardExpanded, setIsExecutiveDashboardExpanded] = useState(false);
  const [isCoreModelingExpanded, setIsCoreModelingExpanded] = useState(false);
  const [isCtoAuditExpanded, setIsCtoAuditExpanded] = useState(false);
  const [isSolutionShowcaseExpanded, setIsSolutionShowcaseExpanded] = useState(false);
  const [isSkillsGraphExpanded, setIsSkillsGraphExpanded] = useState(false);

  const activeProject = PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProposalForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProposalSent(true);
    setTimeout(() => {
      console.log("Proposal simulated dispatch success for organization:", proposalForm.org);
    }, 500);
  };

  const handleDownloadResume = () => {
    try {
      const link = document.createElement("a");
      link.href = "/MOHAMMED_ANAS_.pdf";
      link.download = "MOHAMMED_ANAS_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.warn("Download failed.", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-slate-900 selection:text-white">
      {/* 1. Global Navigation Bar */}
      <Navigation />

      {/* --- SECTION 1: EXECUTIVE SUMMARY --- */}
      <section id="summary" className="bg-white py-20 sm:py-24 md:py-32 border-b border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: "radial-gradient(#0F172A 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Details */}
            <div className="lg:col-span-8 space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-800 text-xs font-mono font-bold mb-2">
                <Cpu className="w-3.5 h-3.5" /> SYSTEM INTEGRATION DOSSIER — MOHAMMED ANAS
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-7xl font-sans font-bold tracking-tight text-slate-900 uppercase">
                {PROFILE.name}
              </h1>
              <div className="text-lg sm:text-xl md:text-2xl font-mono text-slate-600 font-medium tracking-tight mt-1 pb-4 border-b border-slate-100 uppercase">
                {PROFILE.title}
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {["Generative AI", "Agentic AI", "LLMs", "RAG Systems", "Multi-Agent Systems", "AI Workflows"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-slate-50 border border-slate-200 rounded text-xs font-mono font-medium text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 font-sans leading-relaxed">
                “{PROFILE.introduction}”
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="px-5 py-3 rounded bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-medium tracking-tight transition-all flex items-center gap-1.5 border border-slate-700 shadow-md"
                >
                  View Works <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </a>

                <button
                  onClick={handleDownloadResume}
                  className="px-5 py-3 rounded bg-white hover:bg-slate-50 text-slate-900 font-mono text-xs font-medium tracking-tight transition-all flex items-center gap-1.5 border border-slate-200 shadow-sm"
                >
                  <FileText className="w-4 h-4 text-slate-500" /> Download Resume
                </button>

                <a
                  href="#contact"
                  className="px-5 py-3 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono text-xs font-medium tracking-tight transition-all flex items-center gap-1 border border-slate-200"
                >
                  Schedule Discussion
                </a>
              </div>
            </div>

            {/* Right Column: Profile Picture */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-xl bg-slate-200/50 opacity-75 blur-sm group-hover:opacity-100 group-hover:bg-slate-300/50 transition duration-500" />
                <div className="relative p-2.5 bg-white border border-slate-200 rounded-xl shadow-md">
                  <div className="relative aspect-square w-64 sm:w-72 lg:w-64 xl:w-72 overflow-hidden rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center">
                    <img 
                      src="/profile.png"
                      alt="Mohammed Anas - AI Engineer" 
                      className="object-cover w-full h-full"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-2 left-2 bg-slate-900/95 backdrop-blur-md px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-widest text-emerald-400 border border-slate-700/80">
                      SYS://ACTIVE_DEPLOY
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Collapsible Executive Dashboard Module */}
          <div className="border-t border-slate-200 pt-8 mt-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50 p-6 rounded-lg border border-slate-200">
            <div>
              <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase tracking-wider mb-1">INTERACTIVE SYSTEM CONSOLE</span>
              <h4 className="text-sm font-semibold font-sans text-slate-800 font-bold">Launch Boardroom Executive Metrics & Operations Console</h4>
            </div>
            <button 
              onClick={() => setIsExecutiveDashboardExpanded(!isExecutiveDashboardExpanded)}
              className="px-4 py-2 font-mono text-xs font-bold text-white bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded transition-all"
            >
              {isExecutiveDashboardExpanded ? "Minimize Console" : "Launch Console [V2.0]"}
            </button>
          </div>
          {isExecutiveDashboardExpanded && (
            <div className="mt-8 transition-all duration-300">
              <ExecutiveDashboard />
            </div>
          )}
        </div>
      </section>

      {/* --- SECTION 2: CORE CAPABILITIES --- */}
      <section id="expertise" className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-200 text-slate-800 text-xs font-mono font-bold mb-4">
              <Layers className="w-3.5 h-3.5" /> WHAT CAN THIS ENGINEER BUILD?
            </div>
            <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl text-left">
              Resilient AI Production Architectures
            </h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl font-sans text-left">
              Rigorous model designs, system engineering protocols, and infrastructure strategies built to maximize throughput and ensure deterministic execution bounds under heavy concurrent workloads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="p-6 bg-white border border-slate-200 rounded-lg shadow-sm hover:border-slate-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    {cap.category}
                  </span>
                  <h3 className="text-base font-sans font-bold text-slate-900 tracking-tight mb-2.5">
                    {cap.capability}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans mb-4">
                    {cap.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 bg-slate-50 p-3 rounded border border-slate-100">
                  <div className="text-[9px] font-mono font-bold tracking-widest uppercase text-emerald-800 mb-1">
                    ★ Key Business Value
                  </div>
                  <p className="text-[11px] text-slate-700 font-sans leading-relaxed font-medium">
                    {cap.businessValue}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Collapsible Advanced Modeling Toolkit */}
          <div className="mt-12 bg-white p-6 rounded-lg border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase tracking-wider mb-1">DECISION SUPPORT TOOLKIT</span>
              <h4 className="text-sm font-semibold font-sans text-slate-800 font-bold">Boardroom Financial Modeler & Capability Taxonomy Maps</h4>
            </div>
            <button 
              onClick={() => setIsCoreModelingExpanded(!isCoreModelingExpanded)}
              className="px-4 py-2 font-mono text-xs font-bold bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 rounded transition-all"
            >
              {isCoreModelingExpanded ? "Hide Toolkit" : "Expand Modeler & Maps"}
            </button>
          </div>
          {isCoreModelingExpanded && (
            <div className="mt-8 space-y-8 animate-fade-in">
              <BusinessImpactSimulator />
              <CapabilityMapping />
            </div>
          )}
        </div>
      </section>

      {/* --- SECTION 3: FEATURED PROJECTS --- */}
      <section id="projects">
        <ProjectDashboard />
        
        {/* Solutions Showcase embedded right behind the projects dashboard */}
        <div className="max-w-7xl mx-auto px-6 pb-24">
          <div className="bg-slate-900 p-6 rounded-lg border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-white">
            <div>
              <span className="text-[10px] font-mono text-emerald-400 block font-bold uppercase tracking-wider mb-1">ENTERPRISE BLUEPRINT CATALOG</span>
              <h4 className="text-sm font-semibold font-sans text-slate-200 font-bold">Inspect Pre-Architected Solutions Blueprint Directories</h4>
            </div>
            <button 
              onClick={() => setIsSolutionShowcaseExpanded(!isSolutionShowcaseExpanded)}
              className="px-4 py-2 font-mono text-xs font-bold bg-white text-slate-900 hover:bg-slate-150 rounded transition-all"
            >
              {isSolutionShowcaseExpanded ? "Hide Catalog" : "Inspect Blueprints"}
            </button>
          </div>
          {isSolutionShowcaseExpanded && (
            <div className="mt-8 space-y-8 p-4 bg-white border border-slate-200 rounded-lg animate-fade-in">
              <EnterpriseSolutions />
              <SolutionsShowroom />
            </div>
          )}
        </div>
      </section>

      {/* --- SECTION 4: ARCHITECTURE LIBRARY --- */}
      <section id="architecture" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-800 text-xs font-mono font-bold mb-4">
              <Cpu className="w-3.5 h-3.5" /> SYSTEM GRAPH EXPLORER
            </div>
            <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl text-left">
              Interactive Systems Architecture Topologies
            </h2>
            <p className="mt-3 text-slate-500 font-sans text-sm max-w-xl text-left">
              Deep dive into reactive pipelines, multi-agent frameworks, and vector-aligned Retrieval Augmented Generation (RAG) structures.
            </p>
          </div>

          <ArchitectureExplorer />

          {/* Advanced CTO audits and technical interviews */}
          <div className="mt-12 bg-slate-50 p-6 rounded-lg border border-slate-205 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase tracking-wider mb-1">CTO REVIEW WORKSPACE</span>
              <h4 className="text-sm font-semibold font-sans text-slate-805 font-bold">Launch CTO Architecture Audits & Mock Systems Reviews</h4>
            </div>
            <button 
              onClick={() => setIsCtoAuditExpanded(!isCtoAuditExpanded)}
              className="px-4 py-2 font-mono text-xs font-bold bg-slate-900 text-white border border-slate-800 hover:bg-slate-800 rounded transition-all"
            >
              {isCtoAuditExpanded ? "Close Workspace" : "Launch Architect Workspace"}
            </button>
          </div>
          {isCtoAuditExpanded && (
            <div className="mt-8 space-y-8 animate-fade-in">
              <CtoArchitectureReview />
              <SystemDesignInterview />
              <SystemDesignLab />
            </div>
          )}
        </div>
      </section>

      {/* --- SECTION 5: PROFESSIONAL EXPERIENCE --- */}
      <ExperiencesSection />

      {/* --- SECTION 6: TECHNICAL SKILLS --- */}
      <section id="skills" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <SkillsMatrix />

          {/* Interactive Skills Network Graph Drawer */}
          <div className="mt-12 bg-slate-50 p-6 rounded-lg border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase tracking-wider mb-1">COGNITIVE SCHEMA MAP</span>
              <h4 className="text-sm font-semibold font-sans text-slate-800 font-bold">Launch Interactive Visual Graph of Competence Networks</h4>
            </div>
            <button 
              onClick={() => setIsSkillsGraphExpanded(!isSkillsGraphExpanded)}
              className="px-4 py-2 font-mono text-xs font-bold bg-slate-950 text-white border border-slate-800 hover:bg-slate-800 rounded transition-all"
            >
              {isSkillsGraphExpanded ? "Hide Network Map" : "Load Visual Networks [GraphML]"}
            </button>
          </div>
          {isSkillsGraphExpanded && (
            <div className="mt-8 p-4 bg-slate-900 border border-slate-800 rounded-lg animate-fade-in">
              <SkillsGraph />
            </div>
          )}
        </div>
      </section>

      {/* --- SECTION 7: CERTIFICATIONS --- */}
      <section id="certifications" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-800 text-xs font-mono font-bold mb-4">
              <CheckCircle className="w-3.5 h-3.5" /> CERTIFIED EXPERTISE
            </div>
            <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl text-left">
              Verified Practitioner Credentials
            </h2>
            <p className="mt-3 text-slate-500 font-sans text-sm max-w-xl mb-12 text-left">
              Active and verified certifications from industry-leading platforms indicating expert alignment in machine learning engineering, deep learning networks, and modern REST protocols.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="p-5 bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-400 transition-colors flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-mono font-semibold text-slate-405 uppercase tracking-widest block mb-1">
                    VERIFIED DEPLOYMENT
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mb-2 font-sans text-left">
                    {cert.title}
                  </h4>
                </div>
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono mt-4">
                  <span className="text-slate-500">{cert.issuer}</span>
                  <span className="font-bold text-slate-700 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-xs">
                    {cert.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 8: ENGINEERING INSIGHTS --- */}
      <section id="insights" className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-12 animate-fade-in">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-200 text-slate-805 text-xs font-mono font-bold mb-4">
              <Layers className="w-3.5 h-3.5" /> SYSTEM BRIEFINGS
            </div>
            <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl text-left">
              Engineering Insights & Strategic Playbooks
            </h2>
            <p className="mt-3 text-slate-500 font-sans text-sm max-w-xl text-left">
              Scribblings on advanced orchestration patterns, self-correcting agent state graphs, and microservice topologies.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12">
            <TechnicalWritingHub />
            <EngineeringDecisionRecords />
            <PlaybookLibrary />
            <TechnicalLeadership />
          </div>
        </div>
      </section>

      {/* --- SECTION 9: RECRUITER INFORMATION --- */}
      <section id="recruiter" className="py-24 bg-slate-900 text-white border-b border-slate-850">
        <div className="max-w-7xl mx-auto px-6">
          <RecruiterQuickView />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-16 pt-16 border-t border-slate-800">
            {/* Left Content (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block mb-2">
                  ★ SHOULD I INTERVIEW THIS PERSON?
                </span>
                <h3 className="text-3xl font-sans font-medium tracking-tight text-white text-left">
                  Targeted System Engagement & Deployment Terms
                </h3>
                <p className="mt-3 text-sm text-slate-400 font-sans leading-relaxed text-left">
                  Evaluating strategically aligned permanent employment opportunities or premium consulting tasks in central organizations focused on engineering Generative AI software.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {RECRUITER_TERMS.map((term, i) => (
                  <div key={i} className="p-4 bg-slate-950 border border-slate-800 rounded">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-bold mb-1 text-left">
                      {term.label}
                    </span>
                    <span className="text-xs font-sans font-semibold text-slate-300 block text-left">
                      {term.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded font-mono text-[10px] text-slate-300">
                  ✔ Open to full-time opportunities
                </span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded font-mono text-[10px] text-slate-300">
                  ✔ Open to remote roles
                </span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded font-mono text-[10px] text-slate-300">
                  ✔ Open to global relocation
                </span>
              </div>
            </div>

            {/* Right Roles Panel (5 Cols) */}
            <div className="lg:col-span-5 bg-slate-950 p-6 rounded-lg border border-slate-800">
              <span className="text-[10px] font-mono text-emerald-400 font-bold block mb-4 uppercase tracking-widest text-left">
                Targeted AI Roles Matrix
              </span>
              <div className="space-y-2">
                {RECRUITER_ROLES.map((role) => (
                  <div key={role} className="flex items-center justify-between p-2.5 bg-slate-900 border border-slate-800/80 rounded hover:border-slate-700 transition-colors">
                    <span className="text-xs font-mono font-semibold text-slate-200">
                      /{role}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase bg-slate-950 border border-slate-800 px-1.5 py-0.5 rounded leading-none">
                      Active
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 text-center">
                <a 
                  href="#contact" 
                  className="w-full text-center py-2.5 rounded bg-white text-slate-900 font-mono text-xs font-medium hover:bg-slate-100 transition-all block"
                >
                  Initiate Career Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 10: CONTACT --- */}
      <section id="contact" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Details Left (5 Cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-800 text-xs font-mono font-medium mb-4">
                  <Mail className="w-3.5 h-3.5" /> SECURE CONSULTATION DIRECTIVE
                </div>
                <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl text-left">
                  Initiate Strategic Contact
                </h2>
                <p className="mt-4 text-sm text-slate-500 leading-relaxed font-sans text-left">
                  Recruiters and corporate partners can contact Mohammed Anas immediately via phone, email, or by scheduling a comprehensive 1:1 briefing slot below.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3 items-start p-4 bg-slate-50 border border-slate-200 rounded">
                  <Mail className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase mb-0.5 text-left">Secure Professional Email</span>
                    <a href={`mailto:${PROFILE.email}`} className="text-sm font-sans font-semibold text-slate-900 hover:underline">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-3 items-start p-4 bg-slate-50 border border-slate-200 rounded">
                  <Phone className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase mb-0.5 text-left">Direct Line / Cell / WhatsApp</span>
                    <a href={`tel:${PROFILE.phone}`} className="text-sm font-sans font-semibold text-slate-900 hover:underline">
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-3 items-start p-4 bg-slate-50 border border-slate-205 rounded">
                  <Globe className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase mb-0.5 text-left">Primary Office Coordinates</span>
                    <span className="text-sm font-sans font-semibold text-slate-900 block text-left">
                      Karnataka, Bengaluru Area, India [UTC+5:30]
                    </span>
                  </div>
                </div>
              </div>

              {/* Proposal tools */}
              <div className="mt-8 p-6 bg-slate-50 border border-slate-200 rounded-lg space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase tracking-wider mb-1">STRATEGIC SCHEDULING</span>
                  <h4 className="text-sm font-semibold font-sans text-slate-805 font-bold">NDA-Safe Advisory Scopes & Consulting Proposals</h4>
                </div>
                <ConsultingProposal />
              </div>
            </div>

            {/* Proposal Form Right (7 Cols) */}
            <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-lg border border-slate-200">
              <span className="text-[10px] font-mono text-slate-400 font-bold block mb-4 uppercase tracking-widest text-left">
                Inquiry & Proposal Compiler
              </span>
              
              {proposalSent ? (
                <div className="p-8 bg-white border border-slate-200 text-center rounded space-y-4 shadow-sm">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="text-lg font-sans font-bold text-slate-900">Simulated Dispatch Success</h3>
                  <p className="text-xs text-slate-500 font-sans max-w-sm mx-auto">
                    Your contract proposal metadata has been compiled in development memory registers. Reach Anas directly at **{PROFILE.email}** to lock down schedules immediately.
                  </p>
                  <button 
                    onClick={() => setProposalSent(false)}
                    className="px-4 py-2 border border-slate-200 rounded text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase font-bold text-slate-500 mb-1.5 text-left">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={proposalForm.name}
                        onChange={handleFormChange}
                        required
                        placeholder="e.g. Dr. Arthur Vance"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded text-xs focus:outline-none focus:border-slate-900 font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase font-bold text-slate-500 mb-1.5 text-left">
                        Organization / Venture
                      </label>
                      <input
                        type="text"
                        name="org"
                        value={proposalForm.org}
                        onChange={handleFormChange}
                        required
                        placeholder="e.g. Anthropic Enterprise"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded text-xs focus:outline-none focus:border-slate-900 font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase font-bold text-slate-500 mb-1.5 text-left">
                        Corporate Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={proposalForm.email}
                        onChange={handleFormChange}
                        required
                        placeholder="e.g. vance@anthropic.com"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded text-xs focus:outline-none focus:border-slate-900 font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase font-bold text-slate-500 mb-1.5 text-left">
                        Target Engagement Model
                      </label>
                      <select
                        name="role"
                        value={proposalForm.role}
                        onChange={handleFormChange}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded text-xs focus:outline-none focus:border-slate-900 font-sans"
                      >
                        <option>Full-Time Role Recruitment</option>
                        <option>Venture Partnership Advising</option>
                        <option>Targeted System Contract Integration</option>
                        <option>General Technical Discussion</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase font-bold text-slate-500 mb-1.5 text-left">
                      Proposal Brief & Technical Specifications
                    </label>
                    <textarea
                      name="message"
                      value={proposalForm.message}
                      onChange={handleFormChange}
                      required
                      rows={5}
                      placeholder="Discuss proposed system architecture parameters, deadlines or role budgets..."
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded text-xs focus:outline-none focus:border-slate-900 font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-medium tracking-tight rounded transition-all flex items-center justify-center gap-1.5 shadow-md border border-slate-700"
                  >
                    Compile & Transmit Proposal <Send className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 11: FOOTER --- */}
      <footer className="py-12 bg-slate-50 text-xs font-mono text-slate-400 border-t border-slate-200 text-center">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <div className="flex flex-wrap justify-center gap-6 text-slate-500">
            <a href="#summary" className="hover:text-slate-900 uppercase">Summary</a>
            <a href="#expertise" className="hover:text-slate-900 uppercase">Capabilities</a>
            <a href="#projects" className="hover:text-slate-900 uppercase">Projects</a>
            <a href="#architecture" className="hover:text-slate-900 uppercase">Blueprints</a>
            <a href="#experience" className="hover:text-slate-900 uppercase">Timeline</a>
            <a href="#contact" className="hover:text-slate-900 uppercase">Inquire</a>
          </div>
          <p className="leading-relaxed">
            © {new Date().getFullYear()} MOHAMMED ANAS. ALL RIGHTS SECURED.
          </p>
          <p className="text-[10px] text-slate-350 max-w-md mx-auto">
            Engineered using React, TypeScript, Tailwind CSS, custom REST state proxies, and secure server-side model nodes.
          </p>
        </div>
      </footer>

      {/* Interactive Chatbot & VM Assistant Overlays */}
      <ConsultingChatbot />
      <CommandPalette />
    </div>
  );
}
