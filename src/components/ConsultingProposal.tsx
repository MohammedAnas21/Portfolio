import React, { useState } from "react";
import { 
  FileText, 
  Sparkles, 
  Layers, 
  Cpu, 
  Workflow, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  ArrowRight,
  ChevronRight,
  Printer
} from "lucide-react";

interface BenefitItem {
  metric: string;
  desc: string;
}

interface ProposalOption {
  id: string;
  name: string;
  title: string;
  architecture: string;
  additionalArchText: string;
  techStack: string[];
  roadmap: string[];
  challenges: string;
  benefits: BenefitItem[];
  outcomes: string;
}

const PROPOSAL_DEMO: ProposalOption[] = [
  {
    id: "support",
    name: "Customer Support Automation",
    title: "Smarter Multi-tier Automated Support Desk",
    architecture: "A stateful multi-tier workflow routing requests from an initial Redis semantic caching layer (to instant resolve regular questions), passing cache misses to custom-trained intent classifier nodes, and fetching custom context from pgvector PostgreSQL tables. Fallback loops auto-pipeline complex inquiries to human advisors via API with comprehensive session context records.",
    additionalArchText: "Includes automated sentiment tracking analyzers evaluating user logs in real-time, escalating alerts automatically to support supervisors when negative trends emerge.",
    techStack: ["FastAPI (Python)", "OpenAI GPT-4o-mini", "Pgvector on PostgreSQL", "Redis Cache", "React Chat Widget"],
    roadmap: [
      "Phase 1: Ingestion audit and chunk parsing (Week 1-2)",
      "Phase 2: Intent classification routing models (Week 3)",
      "Phase 3: External helpdesk CRM API integrations (Week 4)",
      "Phase 4: Multi-region SLA tests & release (Week 5)"
    ],
    challenges: "Table layouts mapping inside highly dense multi-page PDFs, managed via custom coordinates parsers and sliding token separators.",
    benefits: [
      { metric: "-65% response times", desc: "Instantly resolving tier-1 chat requests" },
      { metric: "+24% CSAT alignment", desc: "Eliminating waiting queue friction" }
    ],
    outcomes: "24/7 automated support capable of securely closing up to 75% of baseline support tickets with zero intervention required."
  },
  {
    id: "sales",
    name: "Sales Automation Core",
    title: "AI-Driven Sales Lead Qualification CRM Stream",
    architecture: "Stateful agents scanning inbound target lead forms. Standard agents parse the query, fetch context regarding the business website (via live search APIs), qualify user targets according to budget and system compatibility thresholds, and load logs automatically in CRM queues before issuing customized introductory notes.",
    additionalArchText: "Pipes qualified entries directly to Sales Reps' schedules, including bulleted analytics summaries regarding prospects' active infrastructure setups.",
    techStack: ["LangGraph State Machines", "Tavily Web Search API", "Claude 3.5 Sonnet", "PostgreSQL", "Google Workspace APIs"],
    roadmap: [
      "Phase 1: Lead ingestion webhook configurations (Week 1)",
      "Phase 2: Semantic research and profiling loops (Week 2-3)",
      "Phase 3: Dynamic CRM & calendar book integration (Week 4)",
      "Phase 4: Performance audits & supervisor dashboard (Week 5)"
    ],
    challenges: "Managing rate-limiting structures over heavy web crawl requests, solved via semantic caching and dynamic token queuing.",
    benefits: [
      { metric: "+45% booking volume", desc: "Qualifying leads immediately on form load" },
      { metric: "12 hours saved weekly", desc: "Removing manual vetting tasks for sales staff" }
    ],
    outcomes: "Secures instantaneous lead turnaround, ensuring premium corporate leads are scheduled within minutes of form submission."
  },
  {
    id: "voice",
    name: "Voice Agents",
    title: "Sub-Second Conversational AI VoIP Receptionist",
    architecture: "Direct VoIP SIP trunk integration coupled with Deepgram async real-time transcribing engine. Dialogue states are computed on high-performance FastAPI backplanes using asyncio. ElevenLabs' streaming TTS model synthesizes responses, package audio into binary chunks, and returns them over bidirectional websockets instantly back to Twilio gateways.",
    additionalArchText: "Designed around a pre-emptive voice activity detector (VAD) that automatically halts output audio streams the millisecond a user speaks, preventing callers from experiencing verbal overlaps.",
    techStack: ["Twilio Voice Systems", "Deepgram STT API", "GPT-4o-mini", "ElevenLabs WebSocket API", "FastAPI ASGI Server"],
    roadmap: [
      "Phase 1: Twilio SIP WebSocket pipelines (Week 1-2)",
      "Phase 2: Low-overhead speech transaction engine (Week 3)",
      "Phase 3: Calendar write & booking integrations (Week 4-5)",
      "Phase 4: Concurrency tests and network failover (Week 6)"
    ],
    challenges: "Telephone network jitter causing buffer stalls, corrected using adaptive packet sequencing on audio streams.",
    benefits: [
      { metric: "100% off-hours lead capture", desc: "Answering active telephonic calls 24/7" },
      { metric: "Sub-800ms response loop", desc: "Securing fluid, realistic voice dialogues" }
    ],
    outcomes: "Eliminates booking gaps by handling thousands of concurrent calls, qualifying leads, and capturing sales opportunities round-the-clock."
  },
  {
    id: "knowledge",
    name: "Knowledge Management",
    title: "Secure Multi-tenant Enterprise RAG Assistant",
    architecture: "Layout-aware file parsing system routing corporate SOPs, PDF manuals, and contracts. Embeds files into multi-tenant Pinecone vector spaces with strict namespace partitions. Hybrid lookup models integrate sparse keywords and dense vectors, using cross-encoders to isolate context chunks before prompting model synthesis with reference footnoting requirements.",
    additionalArchText: "Features automatic document change watchdogs that reload or delete vector memory collections dynamically on wiki changes.",
    techStack: ["LangChain Ingestion", "Pinecone Vector Indexes", "Cohere Multi-stage Re-ranker", "AWS Bedrock / Azure OpenAI", "Okta OAuth JWT"],
    roadmap: [
      "Phase 1: Semantic chunking parsing prototypes (Week 1)",
      "Phase 2: Multi-tenant vector index designs (Week 2)",
      "Phase 3: JWT role-permission mapping loops (Week 3-4)",
      "Phase 4: Compliance auditing & staging launch (Week 5)"
    ],
    challenges: "Enforcing role-based document access queries, solved by appending credential masks directly inside vector metadata filters.",
    benefits: [
      { metric: "<320ms document lookup", desc: "Querying across millions of complex text rows" },
      { metric: "99.9% accurate citations", desc: "Backing every fact by document footnote citations" }
    ],
    outcomes: "Reduces internal compliance search times, ensuring legal and consulting staff isolate verified answers in milliseconds."
  },
  {
    id: "document",
    name: "Document Processing",
    title: "Document Intelligence Extraction Pipeline",
    architecture: "OCR ingestion pipelines parsing complex tabular files, invoices, or insurance documents. Uses layout boundary analyzers to isolate rows, mapping parameters onto structured database arrays. Validates coordinates dynamically against legal rules schemas, flagging anomalous elements.",
    additionalArchText: "A supervisor dashboard enables human auditors to check flagged documents, feeding corrections back into the dataset to fine-tune extraction models.",
    techStack: ["Azure Form Recognizer", "Claude 3.5 Sonnet", "FastAPI Python Backend", "Pandas & NumPy Engines", "React Audit Portal"],
    roadmap: [
      "Phase 1: Document parser setups (Week 1)",
      "Phase 2: Layout table extraction scripts (Week 2-3)",
      "Phase 3: Verification rules logic engines (Week 4)",
      "Phase 4: Audit system rollout & metrics dashboard (Week 5)"
    ],
    challenges: "Table row merge leaks under heavily corrupted PDF photocopies, mitigated by using visual-layout segmentation algorithms.",
    benefits: [
      { metric: "98.7% data accuracy", desc: "Minimizing human data entry mistakes" },
      { metric: "8x faster claims audit", desc: "Shaving claim cycles from days to seconds" }
    ],
    outcomes: "Automates back-office administrative tasks, freeing compliance supervisors to focus purely on outlier case analysis."
  },
  {
    id: "copilot",
    name: "Internal AI Copilots",
    title: "Corporate Developer & Admin Task Copilot",
    architecture: "Integrated IDE extensions and browser utilities interfacing with private LLM hosts. Generates code modules, writes database query statements, structures compliance audits, or drafts emails, referencing internal company libraries and guidelines.",
    additionalArchText: "Strict VPC sandboxing ensures that sensitive intellectual properties or credentials never leave corporate servers.",
    techStack: ["Private LLM Nodes", "FastAPI REST API", "Ollama / vLLM Inference Engines", "VSCode Extension CLI", "TypeScript"],
    roadmap: [
      "Phase 1: Workspace credential isolation parameters (Week 1)",
      "Phase 2: Model fine-tuning or contextual integration (Week 2-3)",
      "Phase 3: Editor integration UI packages (Week 4)",
      "Phase 4: Compliance checks and secure user rollouts (Week 5)"
    ],
    challenges: "Preventing developers from exposing secure database tokens, solved via continuous regex API guard scanning.",
    benefits: [
      { metric: "+40% coding workflow speed", desc: "Accelerating repetitive script generation" },
      { metric: "Unbiased code validations", desc: "Guaranteeing standard code style compliance" }
    ],
    outcomes: "A secure, customized coding helper that boosts development speed without exposing corporate codebases."
  },
  {
    id: "workflow",
    name: "Workflow Automation",
    title: "Intelligent Adaptive ERP Integration Router",
    architecture: "Agentic graph orchestrator executing multi-app administrative tasks. If system APIs undergo design revisions, the engine detects failing payloads, reads the new API documentation, and automatically repairs the JSON properties to execute the task securely, bypassing manual support tickets.",
    additionalArchText: "Built-in telemetry continuously reports workflow performance indexes, queue lengths, and automatic recovery logs.",
    techStack: ["LangGraph State Machine", "FastAPI ASGI", "Python Pydantic Schema", "RabbitMQ Tasks Queue", "PostgreSQL Output Logs"],
    roadmap: [
      "Phase 1: API tracking & logs configuration (Week 1)",
      "Phase 2: Self-correcting payload generators (Week 2-3)",
      "Phase 3: RabbitMQ asynchronous dispatch loops (Week 4)",
      "Phase 4: Concurrency stress testing & load balance release (Week 5)"
    ],
    challenges: "Ensuring database transaction isolation across self-correcting routing attempts, resolved via ACID transactional locks.",
    benefits: [
      { metric: "95% fewer runtime outages", desc: "Automatically repairing API discrepancies" },
      { metric: "80% less maintenance overhead", desc: "Eliminating brittle, standard RPA scripts" }
    ],
    outcomes: "A persistent, adaptive back-office coordinator that runs continuously, securing data synchronization across complex business tools."
  }
];

export default function ConsultingProposal() {
  const [selectedId, setSelectedId] = useState<string>("support");
  const activeProposal = PROPOSAL_DEMO.find((p) => p.id === selectedId) || PROPOSAL_DEMO[0];

  const handlePrint = () => {
    try {
      window.print();
    } catch {
      console.warn("Print action is hindered in active preview frame.");
    }
  };

  return (
    <section id="consulting-proposal" className="py-24 bg-slate-900 text-white border-b border-slate-800 relative overflow-hidden">
      {/* Background dot patterns */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Header */}
        <div className="mb-14 border-b border-slate-800 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 text-slate-300 text-xs font-mono font-bold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> ADVISORY HUB
            </div>
            <h2 className="text-3xl font-sans font-medium tracking-tight sm:text-4xl">
              AI Consulting Proposal Generator
            </h2>
            <p className="text-slate-400 max-w-2xl text-sm font-sans">
              Formulate consulting-grade advisory bills for your specific requirements. Select a business need on the selector to compile custom architectures, technology stacks, and implementation maps.
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-slate-800 border border-slate-700 hover:bg-slate-705 text-xs font-mono font-bold text-slate-300 rounded-lg hover:text-white transition-all flex items-center justify-center gap-1.5 self-start md:self-auto shadow"
          >
            <Printer className="w-4 h-4 text-emerald-400" /> Export Consulting Brief (PDF)
          </button>
        </div>

        {/* Selected Hub Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2 border-b border-slate-800">
          {PROPOSAL_DEMO.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`px-4 py-2.5 text-xs font-mono font-bold border-t-2 transition-all shrink-0 ${
                selectedId === item.id
                  ? "border-[#10B981] bg-slate-950 text-white font-black"
                  : "border-transparent bg-slate-900 text-slate-400 hover:text-slate-200"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Complete Proposal Layout Frame resembling corporate brief */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Top Stamp decoration */}
          <div className="absolute right-0 top-0 bg-emerald-500/10 text-emerald-400 border-l border-b border-slate-800 px-4 py-2 rounded-bl-xl font-mono text-[9px] font-bold tracking-widest uppercase">
            STATUS: EVALUATING ARCHITECTURE
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column (8 cols): Formal brief */}
            <div className="lg:col-span-8 space-y-6 select-text">
              
              {/* Proposal Header */}
              <div>
                <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest block mb-1">
                  OFFICIAL ADVISORY SPECIFICATION // ANAS-ENG-0{selectedId.toUpperCase().charCodeAt(0)}
                </span>
                <h3 className="text-2xl font-bold font-sans text-slate-100 tracking-tight leading-none mb-1">
                  {activeProposal.title}
                </h3>
                <span className="text-xs font-mono text-[#10B981] block mt-1 uppercase font-bold">Recommended System Architecture Overview</span>
              </div>

              {/* Recommended Architecture text block */}
              <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-3.5">
                <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
                  {activeProposal.architecture}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {activeProposal.additionalArchText}
                </p>
              </div>

              {/* In-depth implementation Roadmap */}
              <div className="space-y-3">
                <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest block">
                  IMPLEMENTATION TIMELINE AND MILESTONES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeProposal.roadmap.map((step, idx) => (
                    <div key={idx} className="p-3 bg-slate-900 border border-slate-800/80 rounded-lg flex gap-3 items-start hover:border-slate-700 transition-colors">
                      <div className="w-5 h-5 rounded-full bg-slate-950 text-[#10B981] flex items-center justify-center font-mono text-[10px] font-bold shrink-0 mt-0.5 border border-slate-800">
                        {idx + 1}
                      </div>
                      <span className="text-xs text-slate-350 font-sans leading-relaxed font-medium">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Potential Obstacles & Mitigation */}
              <div className="p-4 bg-[#2C1919] border border-red-900/40 rounded-xl flex gap-3.5 items-start">
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-red-300 font-bold uppercase tracking-widest block">
                    CRITICAL ROADBLOCKS & MITIGATION PROTOCOL
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
                    {activeProposal.challenges}
                  </p>
                </div>
              </div>

              {/* Promised Outcomes */}
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest block">
                  EXPECTED OPERATIONAL OUTCOME
                </span>
                <p className="text-xs text-slate-200 leading-relaxed font-sans font-bold italic">
                  "{activeProposal.outcomes}"
                </p>
              </div>

            </div>

            {/* Right Column (4 cols): Meta details & stack validation */}
            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-5">
              
              {/* Stack validation */}
              <div>
                <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-2">// Recommended Technology Stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProposal.techStack.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 bg-slate-950 border border-slate-800 text-slate-200 font-mono text-[10px] font-bold rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <hr className="border-slate-800" />

              {/* Business Benefits & metrics blocks */}
              <div>
                <h4 className="text-[9px] font-mono font-bold uppercase text-[#10B981] tracking-wider mb-3">// Projected Performance Impacts</h4>
                <div className="space-y-3">
                  {activeProposal.benefits.map((benefit, idx) => (
                    <div key={idx} className="p-3 bg-slate-950 border border-slate-850 rounded-lg">
                      <span className="text-sm font-bold text-slate-100 font-sans block leading-none mb-1">
                        {benefit.metric}
                      </span>
                      <span className="text-[10px] text-slate-400 font-sans leading-relaxed">
                        {benefit.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="border-slate-800" />

              {/* Core certification note */}
              <div className="p-3 bg-slate-950 rounded border border-slate-850">
                <div className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest mb-1">
                  ADVISORY COMPLIANCE
                </div>
                <p className="text-[10px] font-sans text-slate-500 leading-relaxed leading-normal">
                  Proposals are constructed based on strict cloud-native benchmarks, guaranteeing SOC2 compatibility, credential protection, and TLS encryption parameters.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
