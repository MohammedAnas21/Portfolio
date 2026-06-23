import React, { useState } from "react";
import { 
  FileCheck, 
  HelpCircle, 
  Layers, 
  ArrowRight, 
  TrendingUp, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  Settings, 
  ListOrdered
} from "lucide-react";

interface ADRDef {
  id: string;
  title: string;
  status: string;
  date: string;
  context: string;
  problem: string;
  options: { name: string; assessment: string }[];
  decision: string;
  consequences: string;
  benefits: string[];
  tradeoffs: string[];
}

const ADRS: ADRDef[] = [
  {
    id: "fastapi",
    title: "ADR-001: FastAPI vs Django for AI System APIs",
    status: "APPROVED / DEPLOYED",
    date: "2025-11-20",
    context: "We needed a backend web framework to serve multi-agent prompt loops, receive websockets, and map high-dimensional vector searches quickly.",
    problem: "Traditional monolithic frameworks like Django introduce blocking synchronous event processing loops, excessive middleware fatigue, and poor support for Python asyncio. This results in threads queuing and timing out heavily under concurrent lookups.",
    options: [
      { name: "Django / DRF", assessment: "Heavy overhead, lack of native asynchronous streaming support makes real-time LLM token streams highly difficult to write securely." },
      { name: "FastAPI", assessment: "Strict native asyncio compliance, built-in Pydantic schema validation, and automatic OpenAPI schema extraction." },
      { name: "Flask", assessment: "Lightweight but lacks modern type hinting, async scheduling primitives, and native validation." }
    ],
    decision: "FastAPI was selected as the standard enterprise interface layer due to native async routing, standard ASGI compliance, and high throughput coefficients.",
    consequences: "Eliminated client timeout thresholds. Shaved 35ms off raw gateway latency, supporting real-time base64 voice websocket channels.",
    benefits: [
      "Ultra-fast JSON deserialization using Pydantic V2 engine.",
      "Outbound LLM token streaming handled natively via ASGI StreamingResponses.",
      "Self-documenting interactive Swagger interfaces updated dynamically in real-time."
    ],
    tradeoffs: [
      "FastAPI does not supply an administration panel; must build custom database admin panels manually.",
      "Requires manual SQLAlchemy/Drizzle connection pool management."
    ]
  },
  {
    id: "chromadb",
    title: "ADR-002: ChromaDB vs Pinecone for Client Vector Searching",
    status: "APPROVED / INDEPENDENT",
    date: "2025-12-05",
    context: "Client wanted a high-efficiency vector database to store and retrieve unstructured contextual chunks without massive overhead costs.",
    problem: "Traditional indexing databases lack multi-dimensional similarity operations. Hosted vector options like Pinecone require active external internet socket calls and charge massive monthly fees regardless of search volumes, presenting data privacy conflicts.",
    options: [
      { name: "Pinecone (Hosted)", assessment: "Sub-10ms lookup speeds but raises clearance issues, security concerns, and high billing maintenance." },
      { name: "ChromaDB (Embedded/Self-Hosted)", assessment: "Runs fully in-memory or inside container namespaces. High-speed local indices, zero hosting monthly bills, and easy Docker deployment." },
      { name: "ElasticSearch Vector Search", assessment: "Extremely heavy RAM footprint, slow index build phases under parallel bulk updates." }
    ],
    decision: "ChromaDB selected for localized, low-overhead RAG deployments, keeping data pipelines inside secure container namespaces.",
    consequences: "Reduced cloud vector hosting fees to $0. Guaranteed 100% database privacy compliance as zero text data exits the internal container cluster.",
    benefits: [
      "No external API dependencies or security audit friction.",
      "Direct Docker compose mount integration with zero-latency localhost endpoints.",
      "Rich hybrid metadata querying matching multi-tenant permissions."
    ],
    tradeoffs: [
      "In-memory storage is limited by the Docker node RAM sizing; we must implement sharded volumes on heavy datasets.",
      "Does not support automatic multi-region cluster scaling."
    ]
  },
  {
    id: "langgraph",
    title: "ADR-003: LangGraph vs Autogen for Agentic Workflows",
    status: "APPROVED / INTEGRATED",
    date: "2025-12-18",
    context: "We needed an orchestration library of agents to handle state updates, branch decisions, and complex error rollback steps.",
    problem: "Conventional multi-agent frameworks like Autogen are completely stateless and rely on chaotic dialogue conversations; models talk recursively without boundaries, burning through massive token counts and getting stuck in loops.",
    options: [
      { name: "Microsoft AutoGen", assessment: "High creativity but prone to loops; poor deterministic trace paths under standard enterprise testing rules." },
      { name: "LangGraph", assessment: "Direct state graphs with cyclic transitions. Forces strict state-machine controls and supports human-in-the-loop pauses." },
      { name: "Vanilla Loops", assessment: "Simple to write initially but quickly turns into sprawling, unmanageable spaghetti code as agent count increases." }
    ],
    decision: "Adoption of LangGraph for complex task topologies, ensuring structured, deterministic execution paths with defined state parameters.",
    consequences: "Decreased model infinite execution loops to 0%. Enabled exact system replays and state rollbacks.",
    benefits: [
      "Strict control over agent transitions using clear edge rules.",
      "Step-by-step state checkpointing saved automatically to database archives.",
      "Easy human intervention insertion at high-risk step nodes."
    ],
    tradeoffs: [
      "High design overhead; every state variable must be declared inside Pydantic structures."
    ]
  },
  {
    id: "openai-api",
    title: "ADR-004: Gemini API vs GPT-4o for Enterprise Scaling",
    status: "APPROVED / INTEGRATED",
    date: "2026-01-10",
    context: "We needed a powerful language model to analyze heavy unstructured documentation and drive real-time agent dialogue.",
    problem: "Proprietary models differ heavily regarding context performance boundaries, token licensing fees, and rate-limit boundaries. Utilizing expensive models for basic text manipulations creates high financial overhead.",
    options: [
      { name: "GPT-4o (OpenAI)", assessment: "Top-tier logical precision but high per-token pricing and restrictive rate limits for high-volume batches." },
      { name: "Gemini 2.5 Flash / 1.5 Pro", assessment: "Massive 2-million token context boundaries, low pricing structures, and excellent native JSON structured outputs." },
      { name: "Local Llama 3 (Self-Hosted)", assessment: "Zero per-token fees but demands expensive GPU hardware, which creates scaling bottleneck and high initial capital costs." }
    ],
    decision: "Selected Gemini models as the core LLM execution engine due to high cost-efficiency, deep text layout understanding, and massive context windows.",
    consequences: "Reduced monthly API costs by 55% while increasing processing capacity to handle 100+ page files in a single pass.",
    benefits: [
      "Native support for complex document structures without chunking limits.",
      "Direct, schema-compliant JSON extraction without formatting errors.",
      "Up to 2M tokens context capacity, ideal for processing entire codebase repositories."
    ],
    tradeoffs: [
      "Slightly differing prompt layout templates compared to standard OpenAI models."
    ]
  },
  {
    id: "docker",
    title: "ADR-005: Docker Isolation Containerization",
    status: "APPROVED / MANDATORY",
    date: "2025-10-15",
    context: "We needed to package complex Python libraries and ML models to guarantee consistent running states across cloud servers.",
    problem: "Inconsistent host operating systems, package naming errors, and missing C-level system libraries break AI applications during deployments.",
    options: [
      { name: "Native Host Run", assessment: "Extremely fragile; local machine packages conflict with remote server configurations." },
      { name: "Docker Containerization", assessment: "Aggregates python wheels, CUDA files, and OS utilities into isolated, immutable system image layers." }
    ],
    decision: "Strict packaging utilizing Alpine and Debian Slim multi-stage base Docker files to enforce secure runtime isolation.",
    consequences: "Achieved 'build once, run anywhere' consistency; lowered deployment setup errors to 0%.",
    benefits: [
      "Guaranteed consistent package versions across local and staging clusters.",
      "Isolated environments prevent untrusted scripts from harming host systems.",
      "Saves disk storage space using robust multi-stage build layers."
    ],
    tradeoffs: [
      "Image sizing can swell rapidly if deep learning assets like PyTorch are packaged incorrectly; demands rigorous image reduction pruning."
    ]
  },
  {
    id: "kubernetes",
    title: "ADR-006: Kubernetes Orchestration for High Throughputs",
    status: "APPROVED / ORCHESTRATED",
    date: "2026-02-01",
    context: "Managing massive multi-agent pipelines and real-time streaming sockets under highly varying visitor rates.",
    problem: "Single-node setups crash under intense traffic spikes, while manual monitoring wastes engineering hours and creates scaling delays.",
    options: [
      { name: "Single VM Node", assessment: "Lacks failover capability; complete system outage if the virtual machine faces hardware issues." },
      { name: "Kubernetes (EKS/GKE Cluster)", assessment: "Automated scaling based on custom queue sizes, self-healing pod restarts, and declarative configuration models." }
    ],
    decision: "Deployment of GKE clusters to orchestrate container pools and scale microservices dynamically in response to workload demands.",
    consequences: "System scales automatically, maintaining consistent response rates even during 5x traffic surges.",
    benefits: [
      "Self-healing cluster pods automatically restart on crashes.",
      "Zero-downtime rolling updates update live code with no connection interruptions."
    ],
    tradeoffs: [
      "Substantial DevOps tooling configuration overhead; requires dedicated Helm templates."
    ]
  },
  {
    id: "postgresql",
    title: "ADR-007: PostgreSQL vs MongoDB for Audit Ledger Archives",
    status: "APPROVED / STABILIZED",
    date: "2025-11-02",
    context: "Storing user accounts, billing metrics, and detailed agent tracing logs securely over multi-year periods.",
    problem: "NoSQL DBs lack transaction isolation guarantees, allowing parallel writes to overwrite values and create audit records out-of-order.",
    options: [
      { name: "MongoDB", assessment: "Highly flexible document schemas but lacks transactional isolation and cross-table referential integrity rules." },
      { name: "PostgreSQL", assessment: "Robust ACID compliance, strict foreign key constraints, and native pgvector support for AI features." }
    ],
    decision: "PostgreSQL chosen as the primary database system to guarantee absolute audit consistency and leverage schema verification rules.",
    consequences: "Eliminated trace errors and data writing conflicts.",
    benefits: [
      "Guaranteed ACID compliance across all core financial transactional events.",
      "Native pgvector extension handles semantic and structured lookups concurrently."
    ],
    tradeoffs: [
      "Schema modification operations require formal SQL migration plans."
    ]
  }
];

export default function EngineeringDecisionRecords() {
  const [selectedAdrId, setSelectedAdrId] = useState<string>("fastapi");

  const activeAdr = ADRS.find((a) => a.id === selectedAdrId) || ADRS[0];

  return (
    <section id="adr-hub" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 text-slate-100 text-xs font-mono font-bold mb-4">
            <FileCheck className="w-3.5 h-3.5 text-emerald-400" /> SYSTEM ARCHITECTURE DECISION RECORDS (ADR)
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            Engineering Logs & Tradeoffs
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl text-base font-sans">
            Rigorous technical justifications mapping why specific software libraries, database backplanes, and scaling tools were adopted over alternatives.
          </p>
        </div>

        {/* Workspace Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* List Left Column (4 Columns) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
              Select Record Archive
            </span>
            
            <div className="space-y-1.5">
              {ADRS.map((adr) => (
                <button
                  key={adr.id}
                  onClick={() => setSelectedAdrId(adr.id)}
                  className={`w-full px-4 py-3.5 border rounded-lg text-left transition-all flex flex-col gap-1 ${
                    selectedAdrId === adr.id
                      ? "bg-slate-950 border-slate-900 text-white shadow-md translate-y-[-1px]"
                      : "bg-slate-50 border-slate-150 text-slate-700 hover:text-slate-950 hover:bg-slate-100/70"
                  }`}
                >
                  <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded w-fit uppercase ${
                    selectedAdrId === adr.id ? "bg-emerald-500 text-slate-950 font-bold" : "bg-slate-200 text-slate-700"
                  }`}>
                    {adr.status.split(" / ")[0]}
                  </span>
                  <span className="text-xs font-mono font-bold tracking-tight mt-1">
                    {adr.title.split(": ")[1]}
                  </span>
                  <span className={`text-[9px] font-mono mt-0.5 ${selectedAdrId === adr.id ? "text-slate-400" : "text-slate-500"}`}>
                    Date: {adr.date}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Details Right Column View (8 Columns) */}
          <div className="lg:col-span-8 bg-slate-5px p-6 sm:p-8 border border-slate-200 rounded-xl space-y-6 shadow-sm bg-slate-50">
            
            {/* Header tag */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-250/80 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 block mb-1">
                  {activeAdr.title.split(": ")[0]}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-slate-900 font-sans">
                  {activeAdr.title.split(": ")[1]}
                </h3>
              </div>
              <div className="shrink-0 text-right">
                <span className="text-[10px] font-mono bg-slate-900 text-white font-bold px-2.5 py-1 rounded">
                  {activeAdr.status}
                </span>
                <span className="block text-[9.5px] font-mono text-slate-500 mt-1 uppercase">Date: {activeAdr.date}</span>
              </div>
            </div>

            {/* Context & Problem */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1.5">Organizational Context</h4>
                <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                  "{activeAdr.context}"
                </p>
              </div>

              <div>
                <h4 className="text-[10px] font-mono font-bold uppercase text-amber-700 tracking-wider mb-1.5 flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Core Engineering Problem
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                  {activeAdr.problem}
                </p>
              </div>
            </div>

            {/* Options Evaluated */}
            <div className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm">
              <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-3 block">Technical Options Evaluated</h4>
              <div className="space-y-3.5">
                {activeAdr.options.map((opt, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-slate-400 font-mono text-xs font-bold leading-normal">{i + 1}.</span>
                    <div className="text-xs">
                      <span className="font-bold text-slate-800 font-mono block mb-0.5">{opt.name}</span>
                      <p className="text-slate-600 leading-relaxed">{opt.assessment}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decision and Consequences */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
              <div>
                <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1.5">The Approved Decision</h4>
                <p className="text-xs text-slate-950 leading-relaxed font-sans font-bold">
                  {activeAdr.decision}
                </p>
              </div>

              <div>
                <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1.5">Consequences & Impact</h4>
                <p className="text-xs text-slate-750 leading-relaxed font-sans font-medium">
                  {activeAdr.consequences}
                </p>
              </div>
            </div>

            {/* Benefits & Tradeoffs detail lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
              <div>
                <h4 className="text-[10px] font-mono font-bold uppercase text-emerald-700 tracking-wider mb-2 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Operational Benefits Secure
                </h4>
                <ul className="space-y-1.5">
                  {activeAdr.benefits.map((ben, idx) => (
                    <li key={idx} className="text-xs text-slate-700 font-medium font-sans flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold shrink-0">✓</span>
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[10px] font-mono font-bold uppercase text-amber-800 tracking-wider mb-2 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-500" /> Accepted Architecture Tradeoffs
                </h4>
                <ul className="space-y-1.5">
                  {activeAdr.tradeoffs.map((trade, idx) => (
                    <li key={idx} className="text-xs text-slate-700 font-medium font-sans flex items-start gap-1.5">
                      <span className="text-amber-500 font-bold shrink-0">!</span>
                      <span>{trade}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
