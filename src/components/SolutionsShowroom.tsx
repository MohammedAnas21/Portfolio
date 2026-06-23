import React, { useState } from "react";
import { 
  ShoppingBag, 
  Layers, 
  Workflow, 
  CheckCircle, 
  TrendingUp, 
  Briefcase, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Server,
  Code
} from "lucide-react";

interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  desc: string;
  architecture: string;
  useCases: string[];
  benefits: string[];
  techStack: string[];
  deploymentOptions: string[];
}

const PRODUCTS: ProductItem[] = [
  {
    id: "voice-agent",
    name: "Enterprise Voice Receptionist",
    tagline: "Sub-second conversational telco booking gateway",
    desc: "An intelligent telephone reception system designed to handle inbound bookings and customer qualifications concurrently with natural human voice responsiveness, scaling support 24/7.",
    architecture: "Low-overhead Twilio SIP trunk media stream piping RAW G.711 packets over real-time async websockets, transcoding speech using Deepgram Nova-2, and generating voice streaming replies via ElevenLabs.",
    useCases: [
      "After-hours client appointment bookings and qualifications",
      "Dynamic customer routing and tier-1 question resolutions",
      "Automated SMS post-call confirmation dispatches"
    ],
    benefits: [
      "Secures 100% of incoming prospective leads outside office hours",
      "Bypasses traditional rigid and frustrating IVR menu structures",
      "Holds customer wait times flat at 0 seconds"
    ],
    techStack: ["Twilio SIP", "Deepgram Nov-2", "GPT-4o-mini", "ElevenLabs SDK", "FastAPI Python"],
    deploymentOptions: ["Fully custom AWS ECS Containers", "Redundant GCP Cloud Run clusters"]
  },
  {
    id: "research-agent",
    name: "Multi-Agent Analyst Platform",
    tagline: "Asynchronous competitive intelligence and drafting boards",
    desc: "A coordinated platform of specialist agent nodes running parallel competitive web crawls, factuality reviews, and compile detailed briefing logs.",
    architecture: "Stateful agent alliance structures engineered on LangGraph. An initial Planner node partitions requirements, loading specialized sub-agents concurrently, verified by Critic loops.",
    useCases: [
      "Automated financial competitor earnings evaluations",
      "Daily regulatory compliance legal track updates",
      "Drafting detailed structural briefing articles"
    ],
    benefits: [
      "Slashes competitor data research times from 10 hours to 45 seconds",
      "Guarantees factual statements are backed by footnoted URLs",
      "Improves research volume depth by over 10x"
    ],
    techStack: ["LangGraph State Machines", "Tavily Crawl API", "Claude 3.5 Sonnet", "Postgres State Store"],
    deploymentOptions: ["VPC Sandboxed Docker Microservices", "On-Premise Private LLM integrations"]
  },
  {
    id: "document-agent",
    name: "Document Intelligence Auditor",
    tagline: "Layout-aware invoice, claim, and contract analytics",
    desc: "A high-performance pipeline extracting complex tables and spatial text clauses from lengthy files, auditing compliance guidelines instantly.",
    architecture: "Computer Vision OCR parsing pipelines evaluating bounding coordinate locations, mapping rows onto databases datasets without table merging mistakes.",
    useCases: [
      "Continuous billing invoices accounts mapping",
      "Automated insurance claims compliance auditing",
      "Isolating liability risk clauses inside corporate agreements"
    ],
    benefits: [
      "Cuts claims verification timescales from 7 days down to 10 seconds",
      "Minimizes human typing and manual transcription errors",
      "Integrates with legacy ERP and database tables out-of-the-box"
    ],
    techStack: ["Azure Form Recognizer", "Claude 3.5 Sonnet", "Python Pandas", "FastAPI Core Router"],
    deploymentOptions: ["Container Pods on Kubernetes (GKE)", "Local isolated server setups"]
  },
  {
    id: "support-agent",
    name: "AI Customer Support Engine",
    tagline: "Smarter automated helpdesk with semantic buffers",
    desc: "A multi-tier automated chat support desk designed to instantly resolve help requests by checking semantic histories before invoking LLM calls.",
    architecture: "An initial Redis semantic cache layer evaluates similarity scores of prompt vectors. Offloads misses to intent classifiers and multi-tenant RAG pipelines.",
    useCases: [
      "Instantaneous tier-1 customer helpdesk ticket resolutions",
      "SOP manual context inquiries and troubleshooting",
      "Automated help ticket categorization and escalations"
    ],
    benefits: [
      "Resolves up to 75% of customer chat queries autonomously",
      "Saves up to $120k annually in support staff hiring budgets",
      "Maintains direct footnoted verification links to company SOP guides"
    ],
    techStack: ["FastAPI REST", "Redis Semantic Cache", "Pinecone Clusters", "Pgvector Database"],
    deploymentOptions: ["AWS App Runner instances", "Google Cloud Run serverless pipelines"]
  }
];

export default function SolutionsShowroom() {
  const [activeProductId, setActiveProductId] = useState<string>("voice-agent");
  const product = PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0];

  return (
    <section id="solutions-showroom" className="py-24 bg-slate-900 border-b border-slate-800 text-white relative overflow-hidden">
      {/* Absolute grid background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Header */}
        <div className="mb-14 border-b border-slate-800 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 text-slate-300 text-xs font-mono font-bold">
              <ShoppingBag className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> PRODUCT SHOWROOM
            </div>
            <h2 className="text-3xl font-sans font-medium tracking-tight sm:text-4xl">
              AI Solutions Catalogue
            </h2>
            <p className="text-slate-400 max-w-2xl text-sm font-sans">
              Browse Mohammed Anas's pre-packaged enterprise AI products. Select a service card to inspect architectures, use cases, and deployment configurations.
            </p>
          </div>

          <span className="text-xs font-mono text-emerald-400 bg-emerald-950/50 px-3 py-1.5 rounded-lg border border-emerald-800/55 self-start md:self-auto font-bold animate-pulse">
            ✓ ALL SYSTEMS ARE SOC2 COMPLIANT
          </span>
        </div>

        {/* Catalog Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Products List Grid (4 Cols) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">
              Select Product Profile
            </span>
            {PRODUCTS.map((prod) => (
              <button
                key={prod.id}
                id={`prod-btn-${prod.id}`}
                onClick={() => setActiveProductId(prod.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                  activeProductId === prod.id
                    ? "bg-slate-950 border-slate-850 text-white shadow-xl scale-102"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="space-y-1 truncate">
                  <span className={`text-[9px] font-mono font-bold uppercase ${
                    activeProductId === prod.id ? "text-emerald-400" : "text-slate-500"
                  }`}>
                    {prod.techStack[prod.techStack.length - 1]} System
                  </span>
                  <span className="font-sans text-[13px] font-bold block tracking-tight">
                    {prod.name}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#10B981] shrink-0" />
              </button>
            ))}
          </div>

          {/* Product Specifications Sheet Panel (8 Cols) */}
          <div className="lg:col-span-8 bg-slate-955 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl relative select-text">
            
            {/* Header stamps */}
            <div className="border-b border-slate-800 pb-4">
              <span className="text-[9px] font-mono font-bold text-[#10B981] uppercase tracking-widest block">
                PACKAGED SOLUTION PORTFOLIO // {product.id.toUpperCase()}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-100 mt-1 font-sans">
                {product.name}
              </h3>
              <p className="text-xs text-slate-400 font-sans mt-1.5 font-semibold">
                {product.tagline}
              </p>
            </div>

            {/* Core Description & Architecture column split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 leading-relaxed">
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider block">// Function overview</span>
                <p className="text-xs text-slate-300 font-sans font-medium">
                  {product.desc}
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider block">// Pipeline Architecture</span>
                <p className="text-xs text-slate-350 font-sans font-medium">
                  {product.architecture}
                </p>
              </div>
            </div>

            {/* Use cases vs Benefits column split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-800 pt-5 leading-normal">
              
              <div className="space-y-2.5">
                <span className="block text-[9px] font-bold text-[#10B981] uppercase font-mono tracking-wider">// Concrete Use-Cases</span>
                <ul className="space-y-2 text-xs text-slate-300 font-sans">
                  {product.useCases.map((useCase, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="text-slate-500 font-bold">•</span>
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <span className="block text-[9px] font-bold text-[#10B981] uppercase font-mono tracking-wider">// Declared Business Benefits</span>
                <ul className="space-y-2 text-xs text-slate-300 font-sans">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Tech Stack vs Deployment Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-800 pt-5 text-xs font-mono">
              <div>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Deployed Tech Stack</span>
                <div className="flex flex-wrap gap-1.5">
                  {product.techStack.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-slate-300 text-[10px] font-bold rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Container Deployment Configurations</span>
                <div className="flex flex-wrap gap-1.5">
                  {product.deploymentOptions.map((opt) => (
                    <span key={opt} className="px-2.5 py-1 bg-[#022C22] border border-[#047857]/45 text-[#34D399] text-[10px] font-bold rounded">
                      {opt}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
