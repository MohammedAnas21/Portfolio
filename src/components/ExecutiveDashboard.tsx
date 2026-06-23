import React from "react";
import { 
  Award, 
  Cpu, 
  Database, 
  Layers, 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  Briefcase, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Zap,
  TrendingUp,
  Boxes
} from "lucide-react";

interface StatItem {
  label: string;
  value: string | number;
  sub: string;
}

const STATS: StatItem[] = [
  { label: "AI Core Engines Built", value: "4 Major OS", sub: "Production-grade microservices" },
  { label: "SLA Stream Latency", value: "< 780ms", sub: "E2E cellular audio round-trip" },
  { label: "Token Overhead Reduced", value: "-45%", sub: "Through deep semantic caching" },
  { label: "System Uptime SLA", value: "99.95%", sub: "Kubernetes orchestrated runs" }
];

const FOCUS_AREAS = [
  { name: "Deterministic Multi-Agent State-Chains", level: 98, tech: "LangGraph / Stateful Agents" },
  { name: "Multi-modal RAG & Semantic Alignment", level: 95, tech: "Parent-child chunks / Cross-encoders" },
  { name: "Low-Latency Conversation Pipelines", level: 92, tech: "Websocket / Deepgram STT / ElevenLabs" },
  { name: "Production MLOps & High-Availability Service", level: 88, tech: "Docker / Kubernetes / CI/CD" }
];

export default function ExecutiveDashboard() {
  return (
    <section id="executive-dashboard" className="pt-28 pb-16 bg-slate-900 border-b border-slate-800 text-white relative overflow-hidden">
      {/* Absolute grid decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Breadcrumb row & Active Availability Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-widest text-slate-500 font-bold">SYSTEM CONTROL</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-[10px] font-mono tracking-widest text-[#10B981] font-bold">ACTIVE EXECUTIVE BRIEFING</span>
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#064E3B] border border-[#047857]/50 text-[#34D399] font-mono text-[10px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
              STATUS: OPEN FOR TECHNICAL CO-FOUNDING / Principal AI ENG ROLES
            </span>
          </div>
        </div>

        {/* Profile Card & Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-8">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#10B981] uppercase block mb-1">
              CHIEF TECHNICAL EXECUTIVE SUMMARY
            </span>
            <h1 className="text-4xl sm:text-5xl font-sans font-medium tracking-tight mt-1 text-slate-100">
              Mohammed Anas
            </h1>
            <p className="text-sm font-mono text-[#A7F3D0] mt-1 tracking-wide font-semibold">
              Principal AI Systems Developer
            </p>
            <p className="mt-4 text-slate-350 font-sans text-base leading-relaxed max-w-3xl">
              An Elite AI Systems Engineer specializing in high-throughput multi-agent orchestration, resilient multi-modal RAG patterns, and sub-second binary audio websocket gateways. Approaching Generative AI as a deterministic software engineering discipline with absolute focus on business ROI, SLAs, and robust fallback-governed state systems.
            </p>
          </div>

          <div className="lg:col-span-4 bg-slate-950/60 p-5 rounded-lg border border-slate-800 space-y-4 shadow-xl">
            <div className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest border-b border-slate-800 pb-1.5">
              TARGET ENGAGEMENT PROFILE
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs font-mono text-slate-400">
              <div>
                <span className="block text-[9px] font-bold text-slate-500 uppercase">Focus Industries</span>
                <span className="text-slate-200 font-bold">FinTech, SaaS, Enterprise Operations</span>
              </div>
              <div>
                <span className="block text-[9px] font-bold text-slate-500 uppercase">Core Certifications</span>
                <span className="text-slate-200 font-bold">AWS Certified Cloud, DevOps Eng Practitioner</span>
              </div>
              <div>
                <span className="block text-[9px] font-bold text-slate-500 uppercase">Current Study</span>
                <span className="text-slate-200 font-bold">vLLM Inference Sliced GPU Memory</span>
              </div>
              <div>
                <span className="block text-[9px] font-bold text-slate-500 uppercase">Availability</span>
                <span className="text-[#34D399] font-bold">Immediate (Sponsorship Secured)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Boardroom Stat Grid (4 columns) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {STATS.map((stat, idx) => (
            <div key={idx} id={`exec-stat-${idx}`} className="p-4 bg-slate-950 border border-slate-850 rounded-xl relative overflow-hidden group hover:border-slate-700 transition-all">
              <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-1">
                {stat.label}
              </span>
              <div className="text-xl sm:text-2xl font-sans font-bold text-slate-100 mb-0.5 tracking-tight">
                {stat.value}
              </div>
              <p className="text-[10px] text-slate-400 font-sans italic">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Control deck section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Column 1: Core Focus Metrics */}
          <div className="p-5 bg-slate-950 rounded-xl border border-slate-850 space-y-4">
            <h3 className="text-xs font-mono font-bold tracking-wider text-[#A7F3D0] uppercase flex items-center gap-1.5 border-b border-slate-850 pb-2.5">
              <Cpu className="w-4 h-4 text-[#10B981]" /> Engineering Focus Areas
            </h3>
            <div className="space-y-3.5">
              {FOCUS_AREAS.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-200 text-[11px] truncate">{item.name}</span>
                    <span className="text-[#10B981] font-bold font-mono">{item.level}%</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400" style={{ width: `${item.level}%` }} />
                  </div>
                  <span className="text-[9px] font-mono text-slate-500">{item.tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Architecture Patterns Deployed */}
          <div className="p-5 bg-slate-950 rounded-xl border border-slate-850 space-y-4">
            <h3 className="text-xs font-mono font-bold tracking-wider text-[#A7F3D0] uppercase flex items-center gap-1.5 border-b border-slate-850 pb-2.5">
              <Layers className="w-4 h-4 text-[#10B981]" /> Architecture Patterns Used
            </h3>
            <div className="grid grid-cols-2 gap-3 text-[11px] font-mono">
              <div className="p-2.5 rounded bg-slate-900 border border-slate-800 hover:bg-slate-850 transition-colors">
                <span className="text-slate-400 block text-[9px] font-bold">STATE ROUTER</span>
                <span className="text-slate-200 font-bold block mt-0.5">Cyclic State Machine</span>
              </div>
              <div className="p-2.5 rounded bg-slate-900 border border-slate-800 hover:bg-slate-850 transition-colors">
                <span className="text-slate-400 block text-[9px] font-bold">RETRIEVAL FLUID</span>
                <span className="text-slate-200 font-bold block mt-0.5">Parent-Child Chunking</span>
              </div>
              <div className="p-2.5 rounded bg-slate-900 border border-slate-800 hover:bg-slate-850 transition-colors">
                <span className="text-slate-400 block text-[9px] font-bold">BI-DIRECTIONAL SSE</span>
                <span className="text-slate-200 font-bold block mt-0.5">Live Token Flow Stream</span>
              </div>
              <div className="p-2.5 rounded bg-slate-900 border border-slate-800 hover:bg-slate-850 transition-colors">
                <span className="text-slate-400 block text-[9px] font-bold">MLOPS AUDITOR</span>
                <span className="text-slate-200 font-bold block mt-0.5">Semantic Drift Alerts</span>
              </div>
            </div>
            <div className="bg-[#022C22] p-2.5 rounded border border-[#047857]/50 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#34D399] shrink-0" />
              <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
                All production deployments are mapped onto SOC2 Type-II secure frameworks with sandboxed credentials masking.
              </p>
            </div>
          </div>

          {/* Column 3: Opportunities & Learning Track */}
          <div className="p-5 bg-slate-950 rounded-xl border border-slate-850 space-y-4">
            <h3 className="text-xs font-mono font-bold tracking-wider text-[#A7F3D0] uppercase flex items-center gap-1.5 border-b border-slate-850 pb-2.5">
              <Boxes className="w-4 h-4 text-[#10B981]" /> Enterprise Stack Ecosystem
            </h3>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between items-center py-1 border-b border-slate-850">
                <span className="text-slate-400">Frameworks:</span>
                <span className="text-slate-200 font-bold">LangGraph, LangChain, Pydantic</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-850">
                <span className="text-slate-400">Languages:</span>
                <span className="text-slate-200 font-bold">Python, SQL, TypeScript</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-850">
                <span className="text-slate-400">Databases:</span>
                <span className="text-slate-200 font-bold">Pinecone, ChromaDB, pgvector</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">Orchestration:</span>
                <span className="text-[#34D399] font-bold">Docker, Kubernetes</span>
              </div>
            </div>
            <div className="pt-2">
              <a
                href="#recruiter-hub"
                className="w-full text-center py-2.5 rounded bg-[#10B981] hover:bg-[#059669] text-slate-950 font-mono text-[11px] font-bold tracking-tight transition-all flex items-center justify-center gap-1 shadow-md"
              >
                Access Recruiter Assessment Hub <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
