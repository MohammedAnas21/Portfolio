import React, { useState } from "react";
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  RotateCcw, 
  ArrowRight, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  Zap, 
  Sliders, 
  AlertCircle, 
  Gauge,
  CheckCircle,
  HelpCircle,
  Award,
  BookOpen,
  Boxes,
  Compass
} from "lucide-react";

// Definitions of Architectures
interface ArchNode {
  id: string;
  label: string;
  type: string;
  purpose: string;
  technology: string;
  responsibility: string;
  failureModes: string;
  alternativesConsidered: string;
  coordinates: { cx: number; cy: number };
}

interface ArchitectureDef {
  id: string;
  title: string;
  subtitle: string;
  purpose: string;
  businessProblem: string;
  maturityLevel: number; // 1 to 5
  maturityName: string;
  latencyConsiderations: string;
  securityConsiderations: string;
  scalabilityApproach: string;
  failureHandling: string;
  productionReadiness: string;
  engineeringTradeoffs: string;
  nodes: ArchNode[];
  dataFlow: string[];
}

const ARCHITECTURES: ArchitectureDef[] = [
  {
    id: "multi-agent",
    title: "Multi-Agent Research Platform",
    subtitle: "Coordinating specialist agents with prompt-state machines",
    purpose: "Autonomously orchestrate complex market research, competitor benchmarking, and compliance evaluations through a web of parallel cooperators.",
    businessProblem: "Brittle, single-prompt chat systems hallucinate and fail on multi-step tasks requiring deep information retrieval and consistency audits.",
    maturityLevel: 4,
    maturityName: "Level 4: Enterprise Ready",
    latencyConsiderations: "Long-running orchestrates are run asynchronously under a task worker queue structure (Celery/Kombu) with server-sent event updates. Total loop duration averages 45-120 seconds.",
    securityConsiderations: "Tenant isolation schemas prevent prompt injection cross-contamination. strict output format filtering guarantees data safety.",
    scalabilityApproach: "Worker pool container clusters auto-scaled via custom CPU/Memory telemetry targets. Shared Redis state lock maps avoid concurrent write collision.",
    failureHandling: "Stall detection loops track agent timeouts. If an analyst agent stalls, standard orchestrator triggers automated node rollback and respawns step.",
    productionReadiness: "Fully continuous evaluation framework runs daily toxic scoring, precision, and drift tests across 20 mock corporate records.",
    engineeringTradeoffs: "Chose LangGraph state models instead of LangChain sequential models. LangGraph provides superior cyclic flow definition capability but introduces high complexity regarding state locking.",
    dataFlow: [
      "User Issues Research Specification",
      "Orchestrator maps prompts onto XML schema trees",
      "Planner Agent schedules sub-tasks in parallel",
      "Retrieval Agent gathers contextual vector fragments",
      "Reviewer Agent evaluates factuality and safety",
      "Writer Agent packages structural markdown report"
    ],
    nodes: [
      {
        id: "orchestrator",
        label: "AI Orchestrator",
        type: "Controller",
        purpose: "Supervises team actions, programmatically routing messages, processing votes, and initiating state transitions.",
        technology: "LangGraph + Python FastAPI",
        responsibility: "State coordination, branch routing, loop protection.",
        failureModes: "Infinite execution cycles if planning prompts generate recursive loops.",
        alternativesConsidered: "AutoGPT (too chaotic/undeterministic for standard workloads), LangChain chains (too rigid).",
        coordinates: { cx: 400, cy: 60 }
      },
      {
        id: "planner",
        label: "Planner Agent",
        type: "Analyst",
        purpose: "Parses complex commands into specialized sub-queries and sequential schedules.",
        technology: "Gemini 2.5 Flash / GPT-4o-mini",
        responsibility: "Deconstruction of instructions, task graph compilation.",
        failureModes: "Over-complication of basic prompts yielding unnecessary downstream API invocation.",
        alternativesConsidered: "Manual code-based hardcoded routing tables (poor adaptivity).",
        coordinates: { cx: 200, cy: 160 }
      },
      {
        id: "retriever",
        label: "RAG Retriever",
        type: "Worker",
        purpose: "Performs hybrid query expansion and fetches localized semantic indexes from vector databases.",
        technology: "ChromaDB + BM25 hybrid",
        responsibility: "Fetching structural files, deduplicating, sliding-window chunk extraction.",
        failureModes: "Zero hits returned on highly localized nomenclature or outdated jargon.",
        alternativesConsidered: "ElasticSearch only (lacked dimensional vector density).",
        coordinates: { cx: 400, cy: 160 }
      },
      {
        id: "analyst",
        label: "Domain Critic",
        type: "Evaluation",
        purpose: "Evaluates fetched context for factual conformity, checking for prompt-injection tokens and output schemas.",
        technology: "Pydantic + Guardrails",
        responsibility: "Type verification, hallucination scoring, strict schema enforcement.",
        failureModes: "False positive rejects halting valid processes on custom business terminology.",
        alternativesConsidered: "Manual regex strings (extremely brittle).",
        coordinates: { cx: 600, cy: 160 }
      },
      {
        id: "state-store",
        label: "Memory Engine",
        type: "Storage",
        purpose: "Maintains thread transaction logs, past analytical iterations, and dynamic variables across the loop.",
        technology: "Redis Vector Cache",
        responsibility: "State saving, rapid context retrieves, thread checkpoint locks.",
        failureModes: "Out of memory under heavy concurrent long-duration streams.",
        alternativesConsidered: "JSON local storage (lacked multi-node cluster synchronization).",
        coordinates: { cx: 400, cy: 280 }
      }
    ]
  },
  {
    id: "enterprise-rag",
    title: "Enterprise RAG System",
    subtitle: "Highly accurate retrieval augmented generation architecture",
    purpose: "Provide low-latency semantic insights from millions of unstructured text documents with strict access control and real-time document sync.",
    businessProblem: "Data ingestion pipelines leak stale content, causing models to output hallucinated policies, violating compliance regulations.",
    maturityLevel: 5,
    maturityName: "Level 5: Scalable Platform",
    latencyConsiderations: "Hybrid BM25 keyword matching + Dense vector indexing are resolved concurrently. Cross-encoder re-ranking takes ~80ms, maintaining overall latency under 450ms.",
    securityConsiderations: "Each vector metadata cluster stores rigorous document access roles, checked dynamically on retrieval loops.",
    scalabilityApproach: "Distributed vector database pods auto-scale based on query-per-second (QPS) signals and semantic collection sizing.",
    failureHandling: "Automatic failover routing maps queries onto secondary vector read replicas if the primary database node undergoes disruption.",
    productionReadiness: "RAG evaluation pipeline continuously running Ragas tests assessing context recall, faithfulness, and answer relevance.",
    engineeringTradeoffs: "Utilized Redis backplane caching for frequent questions, saving 40% on model API fees, but leading to slight caching latency overhead.",
    dataFlow: [
      "User prompts Question",
      "API validates clearance credentials",
      "Concurrently retreives vectors & database keyword matches",
      "Cross-encoder filters top-10 chunks from top-100 candidates",
      "LLM formats consolidated answer",
      "Response logged with semantic drift analytics"
    ],
    nodes: [
      {
        id: "api-gateway",
        label: "FastAPI Gateway",
        type: "Controller",
        purpose: "Receives user API requests and coordinates query validation with security checkers.",
        technology: "FastAPI / Python",
        responsibility: "Authentication headers checking, rate throttling, cors enforcement.",
        failureModes: "Gateway bottle-neck under ultra-fast token streaming payloads.",
        alternativesConsidered: "Nginx proxy (lacked python-native session awareness).",
        coordinates: { cx: 400, cy: 60 }
      },
      {
        id: "embedder",
        label: "Direct Embedder",
        type: "Worker",
        purpose: "Converts user prompts into high-dimensional float arrays.",
        technology: "sentence-transformers / Cohere V3",
        responsibility: "Text math transformation, multi-lingual normalization.",
        failureModes: "Overloading embedding API endpoints creating thread locks.",
        alternativesConsidered: "On-device local embeddings (lacked multi-language contextual nuances).",
        coordinates: { cx: 200, cy: 160 }
      },
      {
        id: "vector-db",
        label: "Vector Store",
        type: "Storage",
        purpose: "Stores millions of indexed document fragments accompanied by extensive accessibility permissions.",
        technology: "Pgvector on PostgreSQL / Pinecone",
        responsibility: "Fast cosine distance search, rapid dimensional indexing.",
        failureModes: "Index corruption during parallel continuous batch updates.",
        alternativesConsidered: "In-memory vector lists (completely unscalable for enterprise files).",
        coordinates: { cx: 400, cy: 160 }
      },
      {
        id: "re-ranker",
        label: "Cross-Encoder",
        type: "Evaluation",
        purpose: "Compares document text exactness against user query intent to discard noise.",
        technology: "BGE-Reranker-Large",
        responsibility: "Removing irrelevant documents, upgrading precision score.",
        failureModes: "High CPU compute blocks if evaluating more than 100 candidate fragments.",
        alternativesConsidered: "Generic ranking filters (substandard document precision scores).",
        coordinates: { cx: 600, cy: 160 }
      },
      {
        id: "llm-generator",
        label: "LLM Generator",
        type: "Controller",
        purpose: "Ingests the verified context to output human-readable, grounded summaries.",
        technology: "Gemini 1.5 Pro / Claude 3.5 Sonnet",
        responsibility: "Fact-grounded formatting, XML tagging, citation mapping.",
        failureModes: "Upstream token timeout blocks during high load spikes.",
        alternativesConsidered: "Smaller fine-tuned models (failed at cross-document synthesis).",
        coordinates: { cx: 400, cy: 280 }
      }
    ]
  },
  {
    id: "voice-ai",
    title: "AI Voice Receptionist",
    subtitle: "Asynchronous conversational voice processing streaming engine",
    purpose: "Handle customer support telephone interactions in real time using low-latency audio streaming websockets.",
    businessProblem: "Traditional IVR systems are rigid, causing customer drops, while call centers scale poorly and sustain massive operational costs.",
    maturityLevel: 3,
    maturityName: "Level 3: Production Ready",
    latencyConsiderations: "Requires extremely strict latency management. Sub-160ms Deepgram STT, sub-250ms LLM mini models, and ElevenLabs TTS audio streaming must achieve sub-800ms total conversational turnaround.",
    securityConsiderations: "Audio streams are encrypted end-to-end. Any sensitive data (credit cards, passwords) is scrubbed in-flight.",
    scalabilityApproach: "FastAPI asyncio workers process real-time binary audio frames via concurrent socket networks, mapped onto container pools.",
    failureHandling: "In event of network drops, the broker falls back gracefully to a human route or issues a friendly verbal retry request.",
    productionReadiness: "Equipped with live monitoring for latency anomalies, STT word errors, and socket crash rates.",
    engineeringTradeoffs: "Traded high-fidelity GPT-4 for GPT-4o-mini to shave off 400ms of latency, which was critical for conversational smoothness.",
    dataFlow: [
      "User initiates call via Twilio Trunk",
      "STT engine parses voice to text string",
      "Conversation Manager computes response stream",
      "TTS models synthesize audio concurrently",
      "Websocket streams audio binary back to Twilio"
    ],
    nodes: [
      {
        id: "twilio-sip",
        label: "Twilio Gateway",
        type: "Controller",
        purpose: "Manages active call lines and routes audio binaries using specialized webhooks.",
        technology: "Twilio API / Websockets",
        responsibility: "Call negotiation, SIP routing, stable audio hook maintenance.",
        failureModes: "Network packets dropping over high-distance cellular networks.",
        alternativesConsidered: "WebRTC local client (needed direct telco network access).",
        coordinates: { cx: 400, cy: 60 }
      },
      {
        id: "stt-engine",
        label: "Real-time STT",
        type: "Worker",
        purpose: "Converts streaming client audio binary voice to text characters in milliseconds.",
        technology: "Deepgram Nova-2",
        responsibility: "Acoustic transcription, noise cancellation parsing.",
        failureModes: "Substandard transcription accuracy under intense background noise.",
        alternativesConsidered: "Whisper API (excessive latency for online dialogue).",
        coordinates: { cx: 200, cy: 160 }
      },
      {
        id: "dialogue-mgr",
        label: "Dialogue Logic",
        type: "Controller",
        purpose: "Interprets transcripts and references tools (CRM records/Schedules) to compile the dialogue response.",
        technology: "FastAPI Asyncio",
        responsibility: "State locking, tool calling, context matching.",
        failureModes: "Asynchronous worker locks on long-running thread databases query.",
        alternativesConsidered: "Sequential Python Flask (completely blocking).",
        coordinates: { cx: 400, cy: 160 }
      },
      {
        id: "tts-engine",
        label: "Real-time TTS",
        type: "Worker",
        purpose: "Synthesizes conversational responses into high-natural character voices.",
        technology: "ElevenLabs Stream API",
        responsibility: "Audio stream rendering, intonation mapping.",
        failureModes: "Stream timeouts leading to awkward silences on the phone line.",
        alternativesConsidered: "On-premise Espeak (robot sound, ruined user engagement).",
        coordinates: { cx: 600, cy: 160 }
      },
      {
        id: "crm-integrator",
        label: "Enterprise CRM",
        type: "Storage",
        purpose: "Stores secure customer details and scheduling reservations.",
        technology: "PostgreSQL DB Engine",
        responsibility: "Accessing accounts, logging transaction details.",
        failureModes: "Connection pools exhaustion under heavy call-center spikes.",
        alternativesConsidered: "Firebase (PostgreSQL chosen for strict transaction lock guarantees).",
        coordinates: { cx: 400, cy: 280 }
      }
    ]
  },
  {
    id: "agentic-flows",
    title: "Agentic Workflow Engine",
    subtitle: "Deterministic loop executor and tool connector pool",
    purpose: "Executes enterprise back-office workflows with self-correcting mechanisms and human-in-the-loop triggers.",
    businessProblem: "Static automation rules break on structural data variations, halting workflows and requiring manual technician intervention.",
    maturityLevel: 4,
    maturityName: "Level 4: Enterprise Ready",
    latencyConsiderations: "This is a batch and event-driven architecture, minimizing active latency concerns, with tasks tracked by persistent message boxes.",
    securityConsiderations: "Strict API sandbox rules restrict agent operations solely to authorized network databases.",
    scalabilityApproach: "Horizontally scalable worker micro-containers handle individual queue streams, managing load peaks dynamically.",
    failureHandling: "Equipped with custom code exception catchers. When code fails, the agent writes its own test fix, validates, and retries.",
    productionReadiness: "Equipped with strict audit logging, detailing every model invoke, token cost, and tool output.",
    engineeringTradeoffs: "Chose strict PostgreSQL session state over stateless Redis, ensuring absolute workflow resume consistency despite hardware drops.",
    dataFlow: [
      "Incoming ticket triggers API event",
      "State engine initiates worker thread",
      "Agent validates data using schemas",
      "Model identifies missing variables",
      "Agent calls external API to fetch values",
      "Human-in-the-loop verification (if required)"
    ],
    nodes: [
      {
        id: "event-broker",
        label: "RabbitMQ Broker",
        type: "Worker",
        purpose: "Manages incoming workflow request events, queuing tasks safely.",
        technology: "RabbitMQ / Celery",
        responsibility: "Task queuing, worker routing, guarantee of delivery.",
        failureModes: "Queue congestions if task executions exceed standard ingestion rates.",
        alternativesConsidered: "HTTP endpoints directly (lacked resilience on client dropouts).",
        coordinates: { cx: 400, cy: 60 }
      },
      {
        id: "agent-core",
        label: "Core Executor",
        type: "Controller",
        purpose: "The central LLM brain mapping actions onto dynamic API toolsets.",
        technology: "LangGraph / Python",
        responsibility: "Analyzing payload, calling correct tools, handling exceptions.",
        failureModes: "Model outputting nonsensical actions on unsupported schemas.",
        alternativesConsidered: "Autogen (lacked deterministic control paths).",
        coordinates: { cx: 400, cy: 160 }
      },
      {
        id: "tool-pool",
        label: "Secure Tool Pool",
        type: "Worker",
        purpose: "Encapsulated programmatic tools (OCR checkers, API crawlers, Calculators).",
        technology: "Docker Sandbox Containers",
        responsibility: "Data extraction, web requests execution, system checks.",
        failureModes: "Network restrictions blocking target external resources.",
        alternativesConsidered: "Native thread executions (unsecured, vulnerable to code execution hacks).",
        coordinates: { cx: 200, cy: 160 }
      },
      {
        id: "human-loop",
        label: "HITL Console",
        type: "Evaluation",
        purpose: "Holds actions and displays manual verification overlays for high-risk payouts.",
        technology: "React Admin Portal",
        responsibility: "User feedback ingestion, action approvals, state resuming.",
        failureModes: "High idle delays while awaiting human supervisor input.",
        alternativesConsidered: "Fully automated pathways (too risky for compliance requirements).",
        coordinates: { cx: 600, cy: 160 }
      },
      {
        id: "durable-db",
        label: "Workflow Database",
        type: "Storage",
        purpose: "Records persistent task states, logs, execution charts, and step checkpoints.",
        technology: "PostgreSQL with Drizzle",
        responsibility: "Checkpoint transaction saves, auditing logs.",
        failureModes: "Database locks on highly rapid multi-stage operations.",
        alternativesConsidered: "Flat file systems (susceptible to corruption on server crash).",
        coordinates: { cx: 400, cy: 280 }
      }
    ]
  },
  {
    id: "ai-automation",
    title: "AI Automation Platform",
    subtitle: "High-throughput asynchronous ETL and structural parsing",
    purpose: "Parse, categorize, and extract structured data from hundreds of thousands of unstructured contracts daily.",
    businessProblem: "Manual processing of massive contract volumes leads to processing backlogs and costly compliance errors.",
    maturityLevel: 5,
    maturityName: "Level 5: Scalable Platform",
    latencyConsiderations: "Files are processed asynchronously. Simple PDFs resolve in under 2 seconds; heavy 100-page scanned files complete complex extraction in 30 seconds.",
    securityConsiderations: "Documents are processed in highly isolated sandbox mounts, automatically scrubbed from persistent memory post-parsing.",
    scalabilityApproach: "The extraction microservices scale automatically across multi-region Kubernetes nodes based on backlog queue sizes.",
    failureHandling: "Unparseable layouts are tagged and isolated into high-priority debug buckets for analyst inspection.",
    productionReadiness: "Continuous validation monitoring tracks parsing confidence levels and matches extraction rates against standard metrics.",
    engineeringTradeoffs: "We utilized OCR layout miners which added slightly to processing latency, but in return secured a massive 95% reduction in parsing misses compared to raw text extractors.",
    dataFlow: [
      "Contract document enters queue",
      "Layout Miner splits pages and detects text fields",
      "Chunk analyzer ranks passages",
      "Structured LLM parser maps fields onto JSON",
      "Schema strict checker checks fields",
      "Data written to SQL database"
    ],
    nodes: [
      {
        id: "ingestor",
        label: "Document Ingest",
        type: "Controller",
        purpose: "Handles batch PDF uploads and verifies credentials.",
        technology: "FastAPI / AWS S3 Hooks",
        responsibility: "Ingesting files, tracking pipeline states.",
        failureModes: "Oversized file payloads causing node memory fatigue.",
        alternativesConsidered: "Multipart direct memory maps (unstable on heavy files).",
        coordinates: { cx: 400, cy: 60 }
      },
      {
        id: "ocr-miner",
        label: "Layout Miner",
        type: "Worker",
        purpose: "Extracts physical coordinates of text, tables, and signature blocks.",
        technology: "PyMuPDF + Tesseract",
        responsibility: "Splitting sections, raw text indexing, layout schema preservation.",
        failureModes: "Failure to extract data from highly degraded scans.",
        alternativesConsidered: "Standard PDFMiner (completely failed on images/tables).",
        coordinates: { cx: 200, cy: 160 }
      },
      {
        id: "extractor-llm",
        label: "Extraction Brain",
        type: "Controller",
        purpose: "Orchestrates targeted parsing, matching blocks onto logical variables.",
        technology: "Gemini 2.5 Flash / Instructor",
        responsibility: "Structural JSON mapping, extraction accuracy.",
        failureModes: "Hallucinating data values on custom written clauses.",
        alternativesConsidered: "Regex templates (took weeks to code and failed continuously).",
        coordinates: { cx: 400, cy: 160 }
      },
      {
        id: "validator",
        label: "Schema Checker",
        type: "Evaluation",
        purpose: "Ensures that all required JSON attributes conform to strict corporate types.",
        technology: "Pydantic validator",
        responsibility: "Validating ranges, verifying signatures status.",
        failureModes: "Rejecting files if some minor non-blocking attribute is absent.",
        alternativesConsidered: "Manual logical checks (poor codebase scalability).",
        coordinates: { cx: 600, cy: 160 }
      },
      {
        id: "analytics-db",
        label: "Compliance DB",
        type: "Storage",
        purpose: "Houses the structured outputs, ready for indexing or search access.",
        technology: "PostgreSQL / Elasticsearch",
        responsibility: "Storing JSON outputs, tracking audit trials.",
        failureModes: "High database storage footprint due to massive metadata objects.",
        alternativesConsidered: "MongoDB (lacked rigid schema relational audit capabilities).",
        coordinates: { cx: 400, cy: 280 }
      }
    ]
  }
];

export default function ArchitectureExplorer() {
  const [selectedArchId, setSelectedArchId] = useState<string>("multi-agent");
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("orchestrator");
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [isFlowActive, setIsFlowActive] = useState<boolean>(true);

  const activeArch = ARCHITECTURES.find((a) => a.id === selectedArchId) || ARCHITECTURES[0];
  const activeNode = activeArch.nodes.find((n) => n.id === selectedNodeId) || activeArch.nodes[0];

  const handleZoomIn = () => setZoomScale(prev => Math.min(prev + 0.15, 1.6));
  const handleZoomOut = () => setZoomScale(prev => Math.max(prev - 0.15, 0.7));
  const handleResetZoom = () => {
    setZoomScale(1);
    setSelectedNodeId(activeArch.nodes[0].id);
  };

  const [copiedDesign, setCopiedDesign] = useState<boolean>(false);

  const handleCopyDesign = () => {
    try {
      const textToCopy = `Architecture: ${activeArch.title}\n\nPurpose: ${activeArch.purpose}\n\nComponents:\n${activeArch.nodes.map(n => `- ${n.label}: (${n.technology}) - ${n.purpose}`).join("\n")}\n\nFailover: ${activeArch.failureHandling}\n\nScalability: ${activeArch.scalabilityApproach}`;
      navigator.clipboard.writeText(textToCopy);
      setCopiedDesign(true);
      setTimeout(() => setCopiedDesign(false), 2500);
    } catch (err) {
      console.warn("Clipboard access is restricted by the workspace iframe layout:", err);
      setCopiedDesign(true);
      setTimeout(() => setCopiedDesign(false), 2500);
    }
  };

  return (
    <section id="architecture" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-800 text-xs font-mono font-bold mb-4">
              <Compass className="w-3.5 h-3.5 text-emerald-600 animate-spin-slow" /> ACTIVE SYSTEMS TOPOLOGIES
            </div>
            <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
              Interactive Architecture Explorer
            </h2>
            <p className="mt-3 text-slate-600 max-w-2xl text-base font-sans">
              Dynamic system diagrams and telemetry records mapping real-time data flows, operational checkpoints, and failure recovery protocols.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              onClick={handleCopyDesign}
              className="px-4 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-slate-700 hover:text-slate-900 hover:border-slate-400 transition-all shadow-sm min-w-[175px]"
            >
              {copiedDesign ? "COPIED SPEC ✓" : "COPY TECHNICAL DESIGN"}
            </button>
            <button
              onClick={() => {
                try {
                  window.print();
                } catch (err) {
                  console.warn("Print not possible inside sandbox:", err);
                }
              }}
              className="px-4 py-2 bg-slate-900 text-white rounded text-xs font-mono font-semibold hover:bg-slate-800 transition-all shadow shadow-slate-900/10"
            >
              EXPORT ARCHITECTURE PDF
            </button>
          </div>
        </div>

        {/* Tab Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-8">
          {ARCHITECTURES.map((arch) => (
            <button
              key={arch.id}
              onClick={() => {
                setSelectedArchId(arch.id);
                setSelectedNodeId(arch.nodes[0].id);
              }}
              className={`px-3 py-3 border text-xs font-mono font-bold rounded-lg transition-all text-center flex flex-col justify-between items-center gap-1 ${
                selectedArchId === arch.id
                  ? "bg-slate-900 border-slate-900 text-white shadow-md shadow-slate-900/5 translate-y-[-1px]"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              <span className="block text-[10px] uppercase font-bold tracking-tight">
                {arch.title}
              </span>
              <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase ${
                selectedArchId === arch.id ? "bg-emerald-500 text-slate-950" : "bg-slate-200 text-slate-700"
              }`}>
                {arch.id === "enterprise-rag" || arch.id === "ai-automation" ? "L5 System" : arch.id === "voice-ai" ? "L3 System" : "L4 System"}
              </span>
            </button>
          ))}
        </div>

        {/* Main Workspace Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Node Diagram Canvas (8 Columns) */}
          <div className="lg:col-span-8 flex flex-col border border-slate-200 rounded-xl bg-slate-950 overflow-hidden relative shadow-sm h-[520px]">
            {/* Top Bar Controls */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900/90 text-[10px] font-mono text-slate-300 border border-slate-800 backdrop-blur pointer-events-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>DIAGRAM CONTROLS</span>
              </div>

              <div className="flex items-center gap-1 pointer-events-auto">
                <button
                  onClick={handleZoomIn}
                  title="Zoom In"
                  className="p-1.5 bg-slate-900/90 border border-slate-800 rounded hover:bg-slate-800 text-slate-300 transition-all"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomOut}
                  title="Zoom Out"
                  className="p-1.5 bg-slate-900/90 border border-slate-800 rounded hover:bg-slate-800 text-slate-300 transition-all"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsFlowActive(prev => !prev)}
                  title="Toggle Flow Animation"
                  className={`px-2 py-1 text-[10px] font-mono border rounded transition-all ${
                    isFlowActive 
                      ? "bg-emerald-500 text-slate-950 border-emerald-400 font-bold" 
                      : "bg-slate-900 border-slate-800 text-slate-400"
                  }`}
                >
                  {isFlowActive ? "FLOW: ACTIVE" : "FLOW: PAUSED"}
                </button>
                <button
                  onClick={handleResetZoom}
                  title="Reset Diagram"
                  className="p-1.5 bg-slate-900/90 border border-slate-800 rounded hover:bg-slate-800 text-slate-300 transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Micro-interactive Instructions Label */}
            <div className="absolute bottom-4 left-4 bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 backdrop-blur max-w-sm pointer-events-none">
              <h4 className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest">// Interactive Node Instruction</h4>
              <p className="text-[10px] text-slate-450 mt-1 font-sans font-medium">
                Click any active node box in the canvas vector view below to inspect parameters, components, failure modes, and alternative layouts considered.
              </p>
            </div>

            {/* SVG Diagram Stage */}
            <div className="flex-1 flex items-center justify-center p-6 relative select-none overflow-hidden">
              <div 
                style={{ transform: `scale(${zoomScale})`, transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)" }}
                className="w-full max-w-[800px] h-[360px]"
              >
                <svg viewBox="0 0 800 360" className="w-full h-full">
                  {/* Outer Grid background representation inside svg */}
                  <defs>
                    <pattern id="canvas-dot" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1" fill="#334155" opacity="0.4" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#canvas-dot)" />

                  {/* Draw Connections with Flow Animation */}
                  {/* Source coordinate -> worker coordinates */}
                  <g className="connections">
                    {activeArch.nodes.map((node) => {
                      if (node.id === "orchestrator" || node.id === "api-gateway" || node.id === "event-broker" || node.id === "ingestor") return null;
                      
                      // Connect from top controller node (e.g. orchestrator at 400,60) to worker nodes (cx, cy)
                      const rootNode = activeArch.nodes[0];
                      const startX = rootNode.coordinates.cx;
                      const startY = rootNode.coordinates.cy + 30; // offset down
                      const endX = node.coordinates.cx;
                      const endY = node.coordinates.cy - 30; // offset up

                      return (
                        <g key={`link-${node.id}`} className="transition-all duration-300">
                          {/* Anchor Line */}
                          <path
                            d={`M ${startX} ${startY} L ${startX} ${startY + 25} L ${endX} ${startY + 25} L ${endX} ${endY}`}
                            fill="none"
                            stroke={isFlowActive ? "#05c46b" : "#4b5563"}
                            strokeWidth="2"
                            strokeOpacity="0.4"
                          />
                          {/* Animated flow pulse dot */}
                          {isFlowActive && (
                            <circle r="4" fill="#05c46b" className="opacity-80">
                              <animateMotion
                                dur="3.5s"
                                repeatCount="indefinite"
                                path={`M ${startX} ${startY} L ${startX} ${startY + 25} L ${endX} ${startY + 25} L ${endX} ${endY}`}
                              />
                            </circle>
                          )}
                        </g>
                      );
                    })}

                    {/* Connect workers to database state node at bottom (cx, 280) */}
                    {activeArch.nodes.map((node) => {
                      if (node.coordinates.cy !== 160) return null;
                      
                      const dbNode = activeArch.nodes.find(n => n.coordinates.cy === 280);
                      if (!dbNode) return null;

                      const startX = node.coordinates.cx;
                      const startY = node.coordinates.cy + 30;
                      const endX = dbNode.coordinates.cx;
                      const endY = dbNode.coordinates.cy - 30;

                      return (
                        <g key={`link-db-${node.id}`} className="transition-all duration-300">
                          <path
                            d={`M ${startX} ${startY} L ${startX} ${startY + 30} L ${endX} ${startY + 30} L ${endX} ${endY}`}
                            fill="none"
                            stroke={isFlowActive ? "#059669" : "#4b5563"}
                            strokeWidth="1.5"
                            strokeOpacity="0.35"
                          />
                          {isFlowActive && (
                            <circle r="3" fill="#10b981">
                              <animateMotion
                                dur="4s"
                                repeatCount="indefinite"
                                path={`M ${startX} ${startY} L ${startX} ${startY + 30} L ${endX} ${startY + 30} L ${endX} ${endY}`}
                              />
                            </circle>
                          )}
                        </g>
                      );
                    })}
                  </g>

                  {/* Draw Nodes */}
                  {activeArch.nodes.map((node) => {
                    const isSelected = selectedNodeId === node.id;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.coordinates.cx - 95}, ${node.coordinates.cy - 28})`}
                        onClick={() => setSelectedNodeId(node.id)}
                        className="cursor-pointer group select-none"
                      >
                        {/* Glowing shadow outline for active or hover */}
                        <rect
                          width="190"
                          height="56"
                          rx="6"
                          fill="none"
                          stroke={isSelected ? "#10b981" : "#4b5563"}
                          strokeWidth={isSelected ? "2.5" : "1.2"}
                          className={`transition-all duration-200 ${
                            isSelected ? "filter drop-shadow-[0_0_8px_#10b981]" : "group-hover:stroke-slate-300"
                          }`}
                        />
                        {/* Main fill */}
                        <rect
                          width="190"
                          height="56"
                          rx="6"
                          fill={isSelected ? "#091c15" : "#111827"}
                          className="transition-colors duration-200"
                        />
                        {/* Small category flag dot */}
                        <circle
                          cx="16"
                          cy="28"
                          r="5"
                          fill={
                            node.type === "Controller" 
                              ? "#10b981" 
                              : node.type === "Worker" 
                              ? "#3b82f6" 
                              : node.type === "Evaluation" 
                              ? "#f59e0b" 
                              : "#8b5cf6"
                          }
                        />
                        {/* Node Label Title text */}
                        <text
                          x="32"
                          y="24"
                          fill="#f8fafc"
                          fontSize="10"
                          fontWeight="700"
                          fontFamily="monospace"
                        >
                          {node.label}
                        </text>
                        {/* Secondary micro-tech technology representation tag */}
                        <text
                          x="32"
                          y="40"
                          fill={isSelected ? "#a7f3d0" : "#94a3b8"}
                          fontSize="8.5"
                          fontFamily="monospace"
                        >
                          {node.technology.split(" + ")[0]}
                        </text>

                        {/* Top-right micro tag displaying component type */}
                        <rect
                          x="132"
                          y="6"
                          width="52"
                          height="12"
                          rx="3"
                          fill="#1e293b"
                        />
                        <text
                          x="158"
                          y="15"
                          textAnchor="middle"
                          fill="#cbd5e1"
                          fontSize="7"
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          {node.type.toUpperCase()}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>

          {/* Detailed Parameter Inspection Sidebar (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col justify-between border border-slate-200 rounded-xl bg-slate-50 p-6 shadow-sm">
            
            {/* Top Node Vetting Profile */}
            <div className="space-y-5">
              <div className="border-b border-slate-200 pb-3">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  COMPONENT COMPILER PROFILE
                </span>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  {activeNode.label}
                </h3>
                <span className="inline-block mt-1 bg-slate-200 text-slate-800 text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                  Tech: {activeNode.technology}
                </span>
              </div>

              {/* Specs List */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1">Functional Purpose</h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans font-semibold">
                    {activeNode.purpose}
                  </p>
                </div>

                <div>
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1">Network Responsibility</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
                    {activeNode.responsibility}
                  </p>
                </div>

                <div>
                  <h4 className="text-[9px] font-mono font-bold uppercase text-amber-600 tracking-wider flex items-center gap-1 mb-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> Root Failure Modes
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {activeNode.failureModes}
                  </p>
                </div>

                <div>
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1">Alternatives Considered</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans italic">
                    {activeNode.alternativesConsidered}
                  </p>
                </div>
              </div>
            </div>

            {/* Maturity Framework mapping */}
            <div className="pt-4 border-t border-slate-200 mt-6 bg-white p-4 rounded-lg border border-slate-150">
              <span className="text-[9px] font-mono font-bold text-emerald-800 uppercase tracking-widest block mb-1.5">
                ★ PRODUCTION AI MATURITY
              </span>
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-xs font-mono font-bold text-slate-800">
                  {activeArch.maturityName}
                </span>
              </div>
              {/* Progress dots indicating levels 1 to 5 */}
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <div
                    key={lvl}
                    className={`h-2 flex-1 rounded-sm ${
                      lvl <= activeArch.maturityLevel
                        ? "bg-slate-900"
                        : "bg-slate-200"
                    }`}
                    title={`Maturity Level ${lvl}`}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[8px] font-mono text-slate-500 mt-1 uppercase">
                <span>L1 Proto</span>
                <span>L2 Internal</span>
                <span>L3 Prod</span>
                <span>L4 Enterprise</span>
                <span>L5 Scale</span>
              </div>
            </div>

          </div>
        </div>

        {/* Detailed Enterprise Blueprint Tab */}
        <div className="mt-8 bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 text-white grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Gauge className="w-4 h-4 text-emerald-400" /> Latency Considerations
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {activeArch.latencyConsiderations}
            </p>
            <div className="p-3 bg-slate-950 rounded border border-slate-800 flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 uppercase">Est. Telemetry:</span>
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                {activeArch.id === "voice-ai" ? "< 800ms SLA" : activeArch.id === "enterprise-rag" ? "< 450ms QPS" : "Async loop queue"}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Layers className="w-4 h-4 text-emerald-400" /> Scalability Approach
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {activeArch.scalabilityApproach}
            </p>
            <div className="p-3 bg-slate-950 rounded border border-slate-800 flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 uppercase">Provisioning Target:</span>
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                Kubernetes Pods
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" /> Engineering Tradeoffs
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {activeArch.engineeringTradeoffs}
            </p>
            <div className="p-2 bg-slate-950 rounded border border-slate-800">
              <p className="text-[10px] font-mono text-slate-400 uppercase leading-relaxed font-bold">
                ✓ Failover Mode: {activeArch.failureHandling.split(".")[0]}.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
