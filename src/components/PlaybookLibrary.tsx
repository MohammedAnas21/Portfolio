import React, { useState } from "react";
import { 
  BookOpen, 
  Terminal, 
  Layers, 
  Workflow, 
  ShieldAlert, 
  Activity, 
  CheckCircle, 
  ChevronRight, 
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Sliders
} from "lucide-react";

interface PlaybookData {
  id: string;
  category: string;
  title: string;
  overview: string;
  bestPractices: string[];
  commonMistakes: string[];
  patterns: string[];
  guidelines: string[];
  scaling: string;
  security: string;
  monitoring: string;
}

const PLAYBOOKS: PlaybookData[] = [
  {
    id: "rag-playbook",
    category: "RAG Ingestions & Retrieval",
    title: "Enterprise Multi-Tenant RAG Playbook",
    overview: "Establish highly reliable, low-latency, hallucination-free retrieval pipelines across millions of multi-page unstructured text documents, incorporating hybrid search queries and automated cross-encoder re-ranking layers.",
    bestPractices: [
      "Employ layout-aware layout parsers to isolate table boundaries, preventing horizontal row text bleeding.",
      "Chunk text dynamically utilizing recursive semantic splitters with a 15% overlap margin.",
      "Append multi-tenant clearance fields directly inside vector metadata parameters on retrieval loops."
    ],
    commonMistakes: [
      "Relying on generic character length chunking, which clips formulas, tables, and sentence structures mid-context.",
      "Exposing vector indices to client queries without mapping metadata authorization filters first."
    ],
    patterns: [
      "Parent-Child Retrieval (Ingest detail nodes, fetch complete logical blocks)",
      "Hybrid Ingestion (BM25 sparse exact matches with dense semantic floats)"
    ],
    guidelines: [
      "Store vectorized indexes inside Pinecone serverless namespaces partitioned by client ID.",
      "Re-rank candidate collections with BGE-Reranker cross-encoders prior to calling synthesis."
    ],
    scaling: "Deploy query nodes inside stateless Google Cloud Run microservices, utilizing active Redis nodes to cache recurring semantic query lookups to shave off costly model APIs.",
    security: "Mask customer credit records and PII via DLP filters on ingest, keeping third-party logging streams completely clean of private customer profiles.",
    monitoring: "Continuously audit context recall, faithfulness, and answer relevance. Raise alerts automatically if similarity scores drop under 75% thresholds."
  },
  {
    id: "agentic-playbook",
    category: "Stateful Agent Orchestrations",
    title: "Deterministic Multi-Agent Platforms Guide",
    overview: "Orchestrate specialized analyst agents sequentially or cyclically without encountering recursive loops or context window blowouts, utilizing hardcoded state validators.",
    bestPractices: [
      "Define agent assemblies strictly over stateful, cyclic state machines such as LangGraph.",
      "Establish strict schema validators (such as Pydantic) to force nodes to return valid JSON structures.",
      "Incorporate human supervisor verification gateways on high-risk database transactions."
    ],
    commonMistakes: [
      "Spawning infinite agent execution loops by querying frontier models with contradicting directives.",
      "Loading massive chronological raw histories within context, causing rapid chat budget depletion."
    ],
    patterns: [
      "Critic-Loop Architecture (Analysts compile report drafts; Editors verify factuality before release)",
      "Dynamic Router (Central planner translates complex tasks into parallel branches dynamically)"
    ],
    guidelines: [
      "Set strict execution limits (e.g. max 15 step iterations) to prevent infinite billing leakages.",
      "Maintain thread states securely inside persistent, transactional databases checkpoints."
    ],
    scaling: "Handle user research loops asynchronously in background worker queues (such as RabbitMQ), letting front-end clients stream updates via Server-Sent Events (SSE).",
    security: "Isolate code execution tasks strictly inside secure virtual machines or sandboxed Docker cells to mitigate container breakout attempts.",
    monitoring: "Log step counters, active tokens count, execution latency, and step-by-step trace parameters. Raise alerts if loop depths exceed 10 actions."
  },
  {
    id: "voice-playbook",
    category: "VoIP Conversational Audio",
    title: "Low-latency Duplex Audio Websockets",
    overview: "Formulate sub-second turnaround telco receptionists running directly over bidirectional SIP socket connections with zero word overlaps or latency lags.",
    bestPractices: [
      "Stream raw audio binaries concurrently in-flight to Deepgram speech-to-text engines.",
      "Use pre-emptive Voice Activity Detectors (VAD) to cutoff TTS voice rendering instantly if the user speaks.",
      "Pre-compile or cache recurring greetings in memory grids to stream audio instantly on call initiation."
    ],
    commonMistakes: [
      "Waiting for complete text replies before initiating speech synthesis models, adding 1.5 seconds of lag.",
      "Relying on single-threaded Python scripts to process duplex raw audio frames, causing packet buffers to freeze."
    ],
    patterns: [
      "Pre-emptive Cutoff Channels (VAD interrupts speaker streams instantly on user talk-back)",
      "Duplex Streaming (Websockets piping raw G.711 mu-law audio packets bidirectionally)"
    ],
    guidelines: [
      "Manage telco connections through Twilio media sockets websockets integrations.",
      "Select ultra-fast mini LLMs to shave turnaround latency figures under 250ms."
    ],
    scaling: "Deploy streaming backends inside microservices configured with dedicated thread CPU pools, preventing process contention on high concurrent spikes.",
    security: "Enforce TLS 1.3 transport tunnels. HIPAA-compliant client profiles, with scrubbing of sensitive digits (such as CC inputs) from output logs.",
    monitoring: "Track overall round-trip latencies, websocket packet drop rates, and transcription error rates (CER). Raise alerts on call latency averages >1.2s."
  },
  {
    id: "mlops-playbook",
    category: "Production AI Infrastructure",
    title: "DevOps & MLOps Infrastructure Handbook",
    overview: "Maintain high-availability Kubernetes deployments, automated CI/CD update tracks, and continuous semantic model drift monitoring policies.",
    bestPractices: [
      "Package individual analytical microservices inside lightweight Docker images with secure environment overrides.",
      "Manage deployments container scaling pools dynamically through Kubernetes node groups.",
      "Store expensive access tokens and API credentials securely inside Cloud Secret Managers."
    ],
    commonMistakes: [
      "Hardcoding API credentials or keys inside developer code repositories.",
      "Deploying model endpoints without automated rollback paths configured in the event of failure spikes."
    ],
    patterns: [
      "Canary Deployment (Safely routing 5% of candidate workloads to staging setups, tracking errors)",
      "Semantic Drift Monitoring (Continuous validation schedules alert developers on response drifts)"
    ],
    guidelines: [
      "Set centralized Prometheus logging layers reporting memory, CPU, and model transaction turnarounds.",
      "Initialize integration tests checking accuracy scores weekly over mock corporate profiles."
    ],
    scaling: "Optimize model inference workloads using tensor-level optimization or localized caching frameworks to hold server resource usage flat.",
    security: "Isolate customer network layers behind private VPC setups, preventing direct public access paths to model database pools.",
    monitoring: "Log active container threads, CPU spikes, database connection backlogs, and response error counts in centralized dashboards."
  }
];

export default function PlaybookLibrary() {
  const [activePlayId, setActivePlayId] = useState<string>("rag-playbook");
  const playbook = PLAYBOOKS.find((p) => p.id === activePlayId) || PLAYBOOKS[0];

  return (
    <section id="playbook-library" className="py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Module Header */}
        <div className="mb-14 border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 text-white text-xs font-mono font-bold">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> TECHNICAL MANUALS
            </div>
            <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
              Enterprise AI Playbook Library
            </h2>
            <p className="text-slate-600 max-w-2xl text-base font-sans mt-2">
              Review comprehensive handbook entries detailing best-practices, architecture structures, and security considerations across production-grade AI platforms.
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap gap-2">
            {PLAYBOOKS.map((p) => (
              <button
                key={p.id}
                onClick={() => setActivePlayId(p.id)}
                className={`px-3 py-1.5 text-xs font-mono font-bold rounded border transition-all ${
                  activePlayId === p.id
                    ? "bg-slate-900 border-slate-900 text-white shadow"
                    : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
                }`}
              >
                {p.category.split(" ")[0]} Playbook
              </button>
            ))}
          </div>
        </div>

        {/* Playbook Reader Console Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Summary Desk (4 Cols) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                  CHAPTER INDEX ENTRY
                </span>
                <h3 className="text-lg font-bold tracking-tight text-slate-900 font-sans mt-1">
                  {playbook.title}
                </h3>
                <span className="text-xs font-mono text-emerald-700 block mt-1 tracking-tight font-bold">{playbook.category}</span>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl">
                <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider mb-1">// System Overview</span>
                <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                  {playbook.overview}
                </p>
              </div>

              {/* Ingestion Patterns */}
              <div className="space-y-2.5">
                <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Approved Engineering Patterns</span>
                <div className="space-y-1.5 text-xs font-mono text-slate-700">
                  {playbook.patterns.map((p, idx) => (
                    <div key={idx} className="flex gap-2 items-center leading-tight">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-150 flex items-center justify-between text-[11px] font-mono">
              <span className="text-slate-400">Compliance Code:</span>
              <span className="text-emerald-700 font-bold uppercase">✓ ISO_9001_AI</span>
            </div>
          </div>

          {/* Right Detailed Guideline sheets (8 Cols) */}
          <div className="lg:col-span-8 bg-slate-900 text-white rounded-2xl border border-slate-850 p-6 sm:p-8 space-y-6 shadow-xl select-text">
            
            {/* Best Practices vs Pitfalls columns split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                  <CheckCircle className="w-3.5 h-3.5" /> Best-Practice Rules
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-300 font-sans">
                  {playbook.bestPractices.map((rule, idx) => (
                    <li key={idx} className="flex gap-2 items-start leading-relaxed">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-red-400 flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" /> Common Mistakes
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-300 font-sans">
                  {playbook.commonMistakes.map((rule, idx) => (
                    <li key={idx} className="flex gap-2 items-start leading-relaxed">
                      <span className="text-red-400 font-bold">•</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Implementation Guidelines */}
            <div className="space-y-2 border-t border-slate-800 pt-5">
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 pb-1">$ Implementation Guidelines</h4>
              <ol className="space-y-2 text-xs text-slate-350 font-sans">
                {playbook.guidelines.map((g, idx) => (
                  <li key={idx} className="flex gap-2 items-start leading-relaxed">
                    <span className="font-mono text-emerald-400 font-bold">{idx + 1}.</span>
                    <span>{g}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Technical Subdivisions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-slate-800 pt-5 text-xs font-sans">
              <div className="space-y-1">
                <span className="block text-[9px] font-bold text-slate-500 uppercase font-mono">Scaling & Concurrency</span>
                <p className="text-slate-300 leading-relaxed text-xs">{playbook.scaling}</p>
              </div>
              <div className="space-y-1">
                <span className="block text-[9px] font-bold text-slate-500 uppercase font-mono">Security controls</span>
                <p className="text-slate-300 leading-relaxed text-xs">{playbook.security}</p>
              </div>
              <div className="space-y-1">
                <span className="block text-[9px] font-bold text-slate-500 uppercase font-mono">Monitoring & Audit</span>
                <p className="text-slate-300 leading-relaxed text-xs">{playbook.monitoring}</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
