import { useState } from "react";
import { Server, Cpu, Database, Play, Code, ArrowRight, Layers, HelpCircle } from "lucide-react";

interface NodeDetail {
  title: string;
  subtitle: string;
  details: string[];
  metrics: string;
  bestPractice: string;
}

const MULTI_AGENT_DETAILS: Record<string, NodeDetail> = {
  user: {
    title: "Enterprise Client Interface",
    subtitle: "Entry Point for Research Requests",
    details: [
      "Secures asynchronous request tokenization over REST protocols.",
      "Handles payload schema sanitation to mitigate prompt injection risks.",
      "Caches highly repetitive daily query queries locally to trim operational overhead."
    ],
    metrics: "Latency: < 15ms | Validation rate: 100%",
    bestPractice: "Enforce strict Pydantic parsing at the ingress layer to prevent corrupted schemas from trickling into downstream models."
  },
  planner: {
    title: "Centralized Planner Agent",
    subtitle: "State Router & Sub-graph Scheduler",
    details: [
      "Uses high-order reasoning models to split complex questions into distinct, execute-ready sub-tasks.",
      "Orchestrates dynamic graph loops inside LangGraph state machines.",
      "Maintains global task buffers and context references dynamically."
    ],
    metrics: "Decision accuracy: 98.4% | Token processing: ~500/sec",
    bestPractice: "Model planners with low temperature (0.0 - 0.2) and provide structured tool list definitions to prevent stray tool calls."
  },
  researcher: {
    title: "Parallel Research Agents",
    subtitle: "Concurrent Multi-source Search Workers",
    details: [
      "Operate concurrently over Tavily, DuckDuckGo, and internal enterprise vector repositories.",
      "Automatically sanitize crawled HTML and deduplicate repetitive paragraphs.",
      "Inject citation metadata reference links directly to guarantee end-source auditability."
    ],
    metrics: "Average crawl time: 1.8s | Duplication rate: < 2%",
    bestPractice: "Run research calls in asynchronous parallel pools (using Python's asyncio) to avoid blocking main planner threads."
  },
  reasoner: {
    title: "State Reasoning Specialist",
    subtitle: "Cross-source Synthesis & Evaluation Node",
    details: [
      "Re-ranks facts with cross-encoder scoring models.",
      "Cross-references conflicting crawled evidence and tags logical fallacies.",
      "Synthesizes raw observations into modular logical structures."
    ],
    metrics: "Logical accuracy: 96.8% | Re-ranking overhead: ~80ms",
    bestPractice: "Leverage chain-of-thought system prompts alongside brief structured layouts to keep facts separated from assumptions."
  },
  writer: {
    title: "Contextual Writer Agent",
    subtitle: "High-Fidelity Document Generation Engine",
    details: [
      "Compiles synthesized facts into structured corporate Markdown templates.",
      "Triggers an automated 'Editor Agent' checking step to proof-read styling, formatting, and completeness.",
      "Packages references cleanly inside an appendix section."
    ],
    metrics: "Template alignment: 100% | Human editing needed: < 5%",
    bestPractice: "Utilize XML tag bindings inside prompts (<context>, <draft>, <references>) to prevent the model from misformatting section boundaries."
  },
  report: {
    title: "Enterprise Analytical Briefing",
    subtitle: "Final Output Artifact Delivery",
    details: [
      "Publishes unified markdown reports to secure object storage repositories or internal ERP hooks.",
      "Notifies relevant corporate workspace channels (Slack or MS Teams) about report availability with a summary.",
      "Saves query telemetry metrics to support downstream state drift models."
    ],
    metrics: "Assembly latency: < 45s (versus 10-hour human equivalents)",
    bestPractice: "Persist final artifacts in read-only immutable directories to compile unalterable factual reference chains."
  }
};

const RAG_DETAILS: Record<string, NodeDetail> = {
  docs: {
    title: "Multi-Source Document Ingestion",
    subtitle: "Enterprise Unstructured Raw Data Assets",
    details: [
      "Loads contractual files, policies (PDFs), and markdown databases dynamically.",
      "Leverages layout-aware OCR text miners (PyPDF, Camelot) to maintain tabular structures.",
      "Extracts and preserves native document schema metadata (author, upload date, security clearance)."
    ],
    metrics: "Ingestion capacity: 10k+ pages/hr | Extraction retention: 99.1%",
    bestPractice: "Standardize OCR parsers to split tables out as raw CSV markdown text inside the flow to preserve tabular relation logic."
  },
  chunking: {
    title: "Adaptive Semantic Chunking",
    subtitle: "Variable-length Knowledge Slicing",
    details: [
      "Rejects static word counting in favor of semantic density split markers.",
      "Configures a precise 15% sliding token overlap window to safeguard contiguous contextual references.",
      "Attaches inherited raw file IDs and heading hierarchies directly to chunk metadata headers."
    ],
    metrics: "Optimal overlap: 15% | Segment variance: < 80 tokens",
    bestPractice: "Use layout section breaks (e.g. Markdown headers) as native split markers to maintain atomic reasoning islands."
  },
  embeddings: {
    title: "High-Dimensional Vectorization",
    subtitle: "Text Embedding Engine Model",
    details: [
      "Runs text-embedding-3-large from OpenAI to generate dense float arrays.",
      "Truncates or maps dimensions cleanly to fit within index schemas without compromising lexical resolution.",
      "Supports multilingual semantic translation embedding alignments natively."
    ],
    metrics: "Vectors: 1536-dimensional float32 arrays | Processing overhead: ~30ms/chunk",
    bestPractice: "Employ pre-batch loading protocols when vectorizing massive text libraries to prevent hitting API scale quotas."
  },
  vector_db: {
    title: "Vector Database Layer",
    subtitle: "Serverless Semantic Index Storage",
    details: [
      "Utilizes Pinecone indices separated with private client namespaces.",
      "Applies index partitions to accelerate query narrow search domains during target filters.",
      "Handles background index consolidation tasks silently to prevent query performance drops."
    ],
    metrics: "Search recall: 97.4% | Index lookup latency: < 12ms",
    bestPractice: "Add pre-filters directly in query payloads (e.g. company_id) rather than pruning results after retrieval to secure sub-20ms SLAs."
  },
  retriever: {
    title: "Hybrid Search & Re-ranking Pipeline",
    subtitle: "Dense/Sparse Matching & Re-ranking",
    details: [
      "Combines vector similarity indexes (dense) with BM25 string matches (sparse) for maximum accuracy.",
      "Queries Cohere Re-rank v3 to re-rank the top-20 fetched chunks to surface the most relevant matches.",
      "Prunes irrelevant contexts using dynamic similarity thresholds."
    ],
    metrics: "Top-5 Precision: +38% improvement | Pipeline latency: ~110ms",
    bestPractice: "Always introduce a Re-ranker model in business RAG pipelines. Standard vector search struggles with specialized codes or spelling variations."
  },
  llm: {
    title: "Grounded LLM Synthesizer",
    subtitle: "Contextual Reader & Draft Publisher",
    details: [
      "Injects the top-5 re-ranked text documents directly into the context payload.",
      "Enforces strict system grounding prompts: 'Refuse to answer if not found in the provided citations.'",
      "Drafts clear, natural, and verified responses."
    ],
    metrics: "Hallucination rate: < 0.1% | Answering SLA: < 2.2s",
    bestPractice: "Use low temperature and specify exact schema rules (like XML tags or JSON shapes) to guarantee predictable outputs."
  }
};

const VOICE_DETAILS: Record<string, NodeDetail> = {
  call: {
    title: "Twilio Telephony Ingress",
    subtitle: "WebRTC Audio Line Connection",
    details: [
      "Bridges inbound cell phone trunk lines directly to digital WebRTC codecs.",
      "Transfers call metrics immediately into secure database registers.",
      "Creates a real-time binary audio streaming hook."
    ],
    metrics: "Ingress connection: < 80ms | Format: 8kHz Mu-law PCM",
    bestPractice: "Configure redundant secondary webhook server addresses within Twilio to prevent call drops during cluster scaling."
  },
  stt: {
    title: "Deepgram Real-time Transcriber",
    subtitle: "Ultra-low Latency Speech-to-Text Conversions",
    details: [
      "Processes outbound speech chunks continuously using Deepgram's Nova-2 pipeline.",
      "Generates continuous, real-time token frames.",
      "Handles client-side volume drifts, background noises, and conversational pauses."
    ],
    metrics: "Word Error Rate (WER): < 5.8% | Latency: ~120ms",
    bestPractice: "Stream audio chunks in binary format via WebSockets to bypass the overhead of REST payloads."
  },
  logic: {
    title: "FastAPI State & CRM Router",
    subtitle: "Asynchronous Routing and Action Dispatcher",
    details: [
      "Maintains the session state, user intent tracking, and dialogue flow chart.",
      "Triggers external database inquiries (like checking room bookings or representative availability).",
      "Prepares the next conversational text instructions dynamically."
    ],
    metrics: "Processing overhead: < 15ms | Multi-turn path accuracy: 99.2%",
    bestPractice: "Isolate network calls inside asynchronous asyncio tasks so you do not choke voice response deadlines."
  },
  llm_voice: {
    title: "Ground-truth LLM Synthesizer",
    subtitle: "Agentic Dialogue Generation Core",
    details: [
      "Evaluates transcript intent, checks database rules, and issues qualified conversation text.",
      "Uses light, fast models (GPT-4o-mini) to keep system response speed high.",
      "Packages qualifiers (collecting names, phone numbers) before handing off."
    ],
    metrics: "Text generation overhead: < 240ms | Schema accuracy: 100%",
    bestPractice: "Constrain model output lengths (e.g., maximum 20 words per turn) to replicate human conversation."
  },
  tts: {
    title: "ElevenLabs Voice Streamer",
    subtitle: "High-Fidelity Real-time Text-to-Speech",
    details: [
      "Converts response text into natural, emotional voice waves in real-time.",
      "Streams voice parts back using binary WebSockets.",
      "Applies vocal optimizations to keep synthetic speech natural."
    ],
    metrics: "Average audio latency: ~180ms | Synthesis sound quality: 48kHz PCM",
    bestPractice: "Utilize socket streaming models allowing audio chunk playback rather than compiling raw audio to reduce voice delays."
  }
};

export default function ArchitectureShowcase() {
  const [activeDiagram, setActiveDiagram] = useState<"agents" | "rag" | "voice">("agents");
  const [selectedNode, setSelectedNode] = useState<string>("planner");

  // Keep selected node synced when changing diagrams
  const handleDiagramChange = (diag: "agents" | "rag" | "voice") => {
    setActiveDiagram(diag);
    if (diag === "agents") setSelectedNode("planner");
    else if (diag === "rag") setSelectedNode("vector_db");
    else if (diag === "voice") setSelectedNode("logic");
  };

  const getActiveDetails = (): NodeDetail => {
    if (activeDiagram === "agents") return MULTI_AGENT_DETAILS[selectedNode] || MULTI_AGENT_DETAILS.planner;
    if (activeDiagram === "rag") return RAG_DETAILS[selectedNode] || RAG_DETAILS.vector_db;
    return VOICE_DETAILS[selectedNode] || VOICE_DETAILS.logic;
  };

  const nodeDetail = getActiveDetails();

  return (
    <section id="architecture" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-800 text-xs font-mono font-bold mb-4">
            <Layers className="w-3.5 h-3.5" /> DOES THIS ENGINEER UNDERSTAND SYSTEM DESIGN?
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            Interactive Production Architectural Topologies
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl font-sans">
            Recruiters and Managers can toggle between production workflows and click individual nodes below to view detailed technical profiles and business outcomes.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-1 border-b border-slate-200 mb-12">
          <button
            onClick={() => handleDiagramChange("agents")}
            className={`px-5 py-3 text-sm font-mono font-medium border-b-2 transition-all ${
              activeDiagram === "agents"
                ? "border-slate-900 text-slate-900 bg-slate-50"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            01. Multi-Agent Research System
          </button>
          <button
            onClick={() => handleDiagramChange("rag")}
            className={`px-5 py-3 text-sm font-mono font-medium border-b-2 transition-all ${
              activeDiagram === "rag"
                ? "border-slate-900 text-slate-900 bg-slate-50"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            02. Enterprise RAG Pipeline
          </button>
          <button
            onClick={() => handleDiagramChange("voice")}
            className={`px-5 py-3 text-sm font-mono font-medium border-b-2 transition-all ${
              activeDiagram === "voice"
                ? "border-slate-900 text-slate-900 bg-slate-50"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            03. Autonomous Voice Agent
          </button>
        </div>

        {/* Main Grid: Interactive Diagram + Detail Pane */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Diagrams Left (Col 7) */}
          <div className="lg:col-span-7 bg-slate-50 p-6 rounded-lg border border-slate-200 flex flex-col items-center justify-center min-h-[460px] relative">
            <div className="absolute top-4 left-4 text-[10px] font-mono text-slate-400 tracking-wider">
              INTERACTIVE SCHEMATIC — CLICK NODES TO INSPECT
            </div>
            
            {/* DIAGRAM 1: MULTI-AGENT */}
            {activeDiagram === "agents" && (
              <div className="w-full max-w-md py-6">
                <div className="flex flex-col items-center gap-6">
                  {/* Node: User */}
                  <button
                    onClick={() => setSelectedNode("user")}
                    className={`w-full max-w-[280px] p-4 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "user"
                        ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                        : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded ${selectedNode === "user" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600"}`}>
                        <Layers className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-semibold text-[10px] uppercase text-slate-400">INGRESS</div>
                        <div className="text-xs font-semibold">User Interface</div>
                      </div>
                    </div>
                    {selectedNode === "user" && <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                  </button>

                  <ArrowRight className="w-4 h-4 text-slate-300 rotate-90" />

                  {/* Node: Planner */}
                  <button
                    onClick={() => setSelectedNode("planner")}
                    className={`w-full max-w-[280px] p-4 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "planner"
                        ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                        : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded ${selectedNode === "planner" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600"}`}>
                        <Cpu className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-semibold text-[10px] uppercase text-slate-400">GRAPH STATE</div>
                        <div className="text-xs font-semibold">Planner Agent (LangGraph)</div>
                      </div>
                    </div>
                    {selectedNode === "planner" && <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                  </button>

                  <div className="w-full flex items-center justify-center gap-12 relative my-1">
                    {/* Parallel routing lines (SVG representation) */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minHeight: "60px" }}>
                      <path d="M 120 0 L 120 40 L 220 40 L 220 80" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3 3" />
                      <path d="M 220 0 L 220 80" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3 3" />
                      <path d="M 320 0 L 320 40 L 220 40 L 220 80" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3 3" />
                    </svg>
                    <div className="h-6"></div>
                  </div>

                  {/* Parallel Workers Box */}
                  <div className="grid grid-cols-2 gap-4 w-full">
                    <button
                      onClick={() => setSelectedNode("researcher")}
                      className={`p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                        selectedNode === "researcher"
                          ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                          : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Code className="w-3.5 h-3.5 text-slate-500" />
                        <div>
                          <div className="text-[9px] uppercase text-slate-400 font-semibold text-nowrap">Worker A</div>
                          <div className="text-[11px] font-semibold text-nowrap">Research Agent</div>
                        </div>
                      </div>
                      {selectedNode === "researcher" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                    </button>

                    <button
                      onClick={() => setSelectedNode("reasoner")}
                      className={`p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                        selectedNode === "reasoner"
                          ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                          : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Cpu className="w-3.5 h-3.5 text-slate-500" />
                        <div>
                          <div className="text-[9px] uppercase text-slate-400 font-semibold text-nowrap">Worker B</div>
                          <div className="text-[11px] font-semibold text-nowrap">Reasoning Agent</div>
                        </div>
                      </div>
                      {selectedNode === "reasoner" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                    </button>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-300 rotate-90" />

                  {/* Node: Writer */}
                  <button
                    onClick={() => setSelectedNode("writer")}
                    className={`w-full max-w-[280px] p-4 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "writer"
                        ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                        : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded ${selectedNode === "writer" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600"}`}>
                        <Code className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-semibold text-[10px] uppercase text-slate-400">SYNTHESIS</div>
                        <div className="text-xs font-semibold">Writer Agent / Editor</div>
                      </div>
                    </div>
                    {selectedNode === "writer" && <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                  </button>

                  <ArrowRight className="w-4 h-4 text-slate-300 rotate-90" />

                  {/* Node: Report */}
                  <button
                    onClick={() => setSelectedNode("report")}
                    className={`w-full max-w-[280px] p-4 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "report"
                        ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                        : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded ${selectedNode === "report" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600"}`}>
                        <Layers className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-semibold text-[10px] uppercase text-slate-400">OUTPUT</div>
                        <div className="text-xs font-semibold">Analytical Briefing Report</div>
                      </div>
                    </div>
                    {selectedNode === "report" && <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                  </button>
                </div>
              </div>
            )}

            {/* DIAGRAM 2: RAG PIPELINE */}
            {activeDiagram === "rag" && (
              <div className="w-full max-w-sm py-6">
                <div className="flex flex-col items-center gap-4">
                  {/* Row 1: Docs */}
                  <button
                    onClick={() => setSelectedNode("docs")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "docs" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Layers className="w-3.5 h-3.5" /> 01. Documents (PDFs, Tables)</span>
                    {selectedNode === "docs" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 rotate-90" />

                  {/* Row 2: Chunking */}
                  <button
                    onClick={() => setSelectedNode("chunking")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "chunking" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Layers className="w-3.5 h-3.5" /> 02. Semantic Chunking (15% Overlap)</span>
                    {selectedNode === "chunking" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 rotate-90" />

                  {/* Row 3: Embeddings */}
                  <button
                    onClick={() => setSelectedNode("embeddings")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "embeddings" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Cpu className="w-3.5 h-3.5" /> 03. text-embedding-3-large</span>
                    {selectedNode === "embeddings" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 rotate-90" />

                  {/* Row 4: Vector Index */}
                  <button
                    onClick={() => setSelectedNode("vector_db")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "vector_db" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Database className="w-3.5 h-3.5" /> 04. Pinecone Namespace DB</span>
                    {selectedNode === "vector_db" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 rotate-90" />

                  {/* Row 5: Retriever details */}
                  <button
                    onClick={() => setSelectedNode("retriever")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "retriever" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Cpu className="w-3.5 h-3.5" /> 05. Hybrid Search & Cohere Re-rank</span>
                    {selectedNode === "retriever" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 rotate-90" />

                  {/* Row 6: Grounded LLM */}
                  <button
                    onClick={() => setSelectedNode("llm")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "llm" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Cpu className="w-3.5 h-3.5" /> 06. Grounded Synthesizer LLM</span>
                    {selectedNode === "llm" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>
                </div>
              </div>
            )}

            {/* DIAGRAM 3: VOICE AGENT */}
            {activeDiagram === "voice" && (
              <div className="w-full max-w-sm py-6">
                <div className="flex flex-col items-center gap-4">
                  {/* Call Inbound */}
                  <button
                    onClick={() => setSelectedNode("call")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "call" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Play className="w-3.5 h-3.5" /> 01. Twilio Voice Ingress Hook</span>
                    {selectedNode === "call" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 rotate-90" />

                  {/* STT Deepgram */}
                  <button
                    onClick={() => setSelectedNode("stt")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "stt" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Cpu className="w-3.5 h-3.5" /> 02. Deepgram Nova-2 (STT)</span>
                    {selectedNode === "stt" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 rotate-90" />

                  {/* FastAPI Controller */}
                  <button
                    onClick={() => setSelectedNode("logic")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "logic" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Server className="w-3.5 h-3.5" /> 03. FastAPI Logic & state machine</span>
                    {selectedNode === "logic" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 rotate-90" />

                  {/* LLM mini */}
                  <button
                    onClick={() => setSelectedNode("llm_voice")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "llm_voice" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Cpu className="w-3.5 h-3.5" /> 04. GPT-4o-mini dialogue planner</span>
                    {selectedNode === "llm_voice" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 rotate-90" />

                  {/* Elevenlabs TTS */}
                  <button
                    onClick={() => setSelectedNode("tts")}
                    className={`w-full p-3 rounded border font-mono text-xs transition-all text-left flex items-center justify-between ${
                      selectedNode === "tts" ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2"><Cpu className="w-3.5 h-3.5" /> 05. ElevenLabs vocal streaming (TTS)</span>
                    {selectedNode === "tts" && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Details Pane Right (Col 5) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-lg border border-slate-200 shadow-sm min-h-[460px]">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 uppercase tracking-widest mb-2 font-semibold">
              <Layers className="w-3.5 h-3.5 text-slate-400 animate-pulse" /> TECHNICAL DETAIL INVENTORY
            </div>
            
            <h3 className="text-xl font-sans font-medium text-slate-900 tracking-tight">
              {nodeDetail.title}
            </h3>
            <p className="text-sm text-slate-500 font-mono mt-1">
              Component Focus: {nodeDetail.subtitle}
            </p>

            <hr className="my-5 border-slate-200" />

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-mono font-medium uppercase text-slate-400 tracking-wider mb-2">ENGAGEMENT AND LOGISTICS</h4>
                <ul className="text-sm text-slate-800 space-y-2.5">
                  {nodeDetail.details.map((detail, idx) => (
                    <li key={idx} className="flex gap-2 items-start font-sans leading-relaxed">
                      <span className="text-slate-900 font-semibold">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono font-medium uppercase text-slate-400 tracking-wider mb-1.5">REAL-WORLD SLA METRICS</h4>
                <div className="p-2.5 bg-slate-50 border border-slate-200 font-mono text-xs rounded text-slate-800">
                  {nodeDetail.metrics}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono font-medium uppercase text-slate-400 tracking-wider mb-1.5">DESIGN PATTERN BEST PRACTICE</h4>
                <div className="flex gap-2 items-start p-3 bg-slate-50 border-l-2 border-slate-900 text-xs text-slate-600 italic leading-relaxed">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                  <span>{nodeDetail.bestPractice}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
