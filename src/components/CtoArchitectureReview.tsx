import React, { useState } from "react";
import { 
  ShieldAlert, 
  Terminal, 
  Layers, 
  Workflow, 
  TrendingUp, 
  DollarSign, 
  Activity, 
  ShieldCheck, 
  CloudRain, 
  Compass, 
  CheckCircle2, 
  ChevronRight 
} from "lucide-react";

interface ReviewSection {
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface ArchReviewData {
  id: string;
  name: string;
  subtitle: string;
  executiveSummary: string;
  technicalSummary: string;
  components: string[];
  dataFlow: string[];
  scalingStrategy: string;
  costConsiderations: string;
  securityModel: string;
  observability: string;
  disasterRecovery: string;
  futureEvolution: string;
}

const REVIEW_DESIGNS: ArchReviewData[] = [
  {
    id: "multi-agent",
    name: "Multi-Agent Research Assistant",
    subtitle: "Stateful Agent Alliance over LangGraph Cyclic Machines",
    executiveSummary: "Highly specialized sub-agents coordinate to retrieve, synthesize, and audit complex market competitive intelligence. This system slashes manual research cycle timelines by 85% with zero compromises in report compliance, resolving the cognitive scaling challenges of naive single-prompt setups.",
    technicalSummary: "A stateful DAG topology constructed over LangGraph. Uses discrete nodes for Planner, Researcher, Critic, and Editor profiles. Parallel execution branches run over Tavily Search API lookups, communicating state changes asynchronously. Dynamic feedback loops retry jobs automatically if verification tests are failed.",
    components: [
      "LangGraph State Engine Validator",
      "Dynamic Planning Task Tree compiler",
      "Tavily Real-Time Web Crawler",
      "Pydantic Factuality Critic Node",
      "Redis memory caching buffer"
    ],
    dataFlow: [
      "Orchestrator parses queries into XML schema templates.",
      "Planner dispatches parallel search tasks to worker nodes.",
      "Critic scores the retrieved text chunk, verifying factual alignment.",
      "Writer formats consolidated reports under strict markdown standards.",
      "Editor issues automated approvals or triggers dynamic self-correction loops."
    ],
    scalingStrategy: "Container clusters managed dynamically on Kubernetes nodes. Scaler rules monitor thread backlogs and message volumes inside RabbitMQ, provisioning containers to handle surges with zero queue delays.",
    costConsiderations: "LLM API costs are buffered via local semantic caching. Re-routing simple lookups to small-scale models decreases monthly API overhead metrics by 48%.",
    securityModel: "Role-based workspace scopes. User scopes are evaluated on API gateways prior to allowing external tool calls. Direct input filtering mitigates prompt-injection vectors.",
    observability: "Centralized logging reporting trace loops, token counts, and transaction times. Custom metrics monitor rate limits to predict API depletion timescales.",
    disasterRecovery: "State saving checkpoints hosted in Postgres. In event of cluster failover, recovery nodes read database checkpoints, resuming transaction loops dynamically.",
    futureEvolution: "Transitioning toward local fine-tuned open-source SLMs to decrease reliance on third-party APIs while enhancing customer data isolation."
  },
  {
    id: "enterprise-rag",
    name: "Enterprise RAG Knowledge Assistant",
    subtitle: "Scale-Safe Multi-Tenant Structured Vector Index",
    executiveSummary: "Provides sub-second retrieval across millions of multi-page technical manuals, legal contracts, and SOP docs. Eliminates hallucinations by enforcing strict ground rule prompt boundaries backed by dynamic document footnoting.",
    technicalSummary: "Combines layout-aware Document Extraction pipelines with Pinecone databases. Implements sparse BM25 keyword scans concurrently with dense vector indexing, passing top-100 candidates to cross-encoder re-rankers before feeding verified top-5 chunks to the contextual model synthesis step.",
    components: [
      "Layout-aware structural OCR parsers",
      "Pinecone Multi-Tenant Vector database",
      "BGE-Reranker-Large cross-encoder",
      "Sentence-Transformers text embeds",
      "Okta AD login authorization bridge"
    ],
    dataFlow: [
      "Inbound PDF files undergo OCR split layouts mapping.",
      "Text chunks are vectorized and stored with metadata role fields.",
      "User questions translate to candidate retrieval vectors.",
      "Hybrid search and re-ranking isolate the top-5 relevant chunks.",
      "Context is compiled with strict footnotes mapping requirements."
    ],
    scalingStrategy: "Horizontal scaling of query gateways. High-frequency collectors are buffered via Redis, handling 500+ concurrent vector requests per second easily.",
    costConsiderations: "Reduces cost-per-query by 40% via Redis semantic caches. Hot documents are cached with an automated 2-hour TTL to prevent stale retrieval outputs.",
    securityModel: "Metadata clearance fields are appended directly to vector query filters. Standard Okta JWT properties guarantee that zero files are leaked beyond authorized scopes.",
    observability: "Monitoring collector pipelines with Prometheus. Alerts trigger dynamically if retrieval context similarity metrics fall below 70%, identifying potential knowledge gaps.",
    disasterRecovery: "Automatic failover across secondary read replicas. Vector collections are synchronized across primary and recovery regions continuously.",
    futureEvolution: "Integrating graph-based rag techniques to support complex multi-hop queries assessing relationships across separate legal files."
  },
  {
    id: "voice-ai",
    name: "Autonomous AI Voice Receptionist",
    subtitle: "Low-Latency Conversation SIP & VoIP Media Sockets",
    executiveSummary: "Secures instant, round-the-clock booking pipelines by handling incoming telco streams with fluid vocal responsiveness, converting cold prospects to calendar entries under 800ms conversational latencies.",
    technicalSummary: "Bridges telephone networks with websockets. Streams G.711 mu-law binary files to Deepgram STT, computing dialog states on FastAPI. Triggers TTS streaming dynamically, packetizing and piping audio frames back to active Twilio trunks.",
    components: [
      "Twilio SIP media connector",
      "Deepgram Async STT streaming worker",
      "FastAPI Asyncio Dialogue Coordinator",
      "ElevenLabs low-overhead TTS stream API",
      "PostgreSQL CRM table write logs"
    ],
    dataFlow: [
      "Caller voice is mapped to Twilio media socket streams.",
      "Deepgram streams transcripts to dialogue coordinators under 120ms.",
      "FastAPI processes text, handles tool bookings, and computes replies.",
      "ElevenLabs synthesizes natural voice responses.",
      "Audio packets are returned and rendered dynamically on callers' lines."
    ],
    scalingStrategy: "Websocket servers utilize dedicated thread workers. Sessions are assigned statically to thread pools, preventing process contention on high concurrent call spikes.",
    costConsiderations: "Trading GPT-4 for fine-tuned small models reduces token fees by 80%, while matching conversational latencies under 200ms.",
    securityModel: "Vocal streams are encrypted over TLS. Credit cards and PII parsed from caller voice are scrubbed in-flight prior to saving records.",
    observability: "Continuous tracking of end-to-end conversation turnaround times. Alerts trigger if overall conversational latency metrics exceed 1.2 seconds.",
    disasterRecovery: "Dynamic call routing fails over immediately to physical human receptionists in the event of websocket pipeline interruptions.",
    futureEvolution: "Developing localized edge speech models to completely bypass external third-party API latencies, aiming for sub-500ms conversation loops."
  },
  {
    id: "agentic-flows",
    name: "Agentic Workflow Engine",
    subtitle: "Self-Correction Loop Orchestrator",
    executiveSummary: "Bypasses the limitations of brittle, legacy automation scripts. Handles unexpected third-party API modifications dynamically by evaluating schema changes and generating self-healing payload repairs on-the-fly.",
    technicalSummary: "State-machine loop controller storing previous execution parameters. On node failures, the controller evaluates runtime stack traces, inspects new API documentations via crawler tools, repairs payload JSON properties, and executes tasks.",
    components: [
      "Self-correcting error-handler node",
      "State preservation Postgres tables",
      "RabbitMQ task-distribution queues",
      "Prometheus metric tracking collectors",
      "Supervisor intervention dashboards"
    ],
    dataFlow: [
      "The orchestrator parses user goals into workflow task trees.",
      "Worker nodes dispatch consecutive API requests.",
      "Failing nodes route stack traces to self-correcting agents.",
      "Dynamic payload repairs are tested and scheduled.",
      "Success outcomes are saved, and developer logs are updated."
    ],
    scalingStrategy: "Asynchronous task distribution across serverless worker pools. Scale rules automatically adjust worker counts based on pending queue lists.",
    costConsiderations: "Minimizes model API usage by calling self-correction agents exclusively during unexpected runtime errors, holding standard costs flat.",
    securityModel: "All third-party credentials and authorization keys are stored inside Cloud Secret Manager, injected securely at runtime.",
    observability: "Rich metrics dashboards reporting execution successes, error recoveries, and manual intervention rates.",
    disasterRecovery: "Failing workflow runs undergo persistent queuing. In system crashes, states are reloaded from database records, preventing duplicate runs.",
    futureEvolution: "Automating validation tests across target business interfaces via visual analysis models, predicting UI breaks prior to system updates."
  }
];

export default function CtoArchitectureReview() {
  const [selectedArchId, setSelectedArchId] = useState<string>("multi-agent");
  const activeReview = REVIEW_DESIGNS.find((r) => r.id === selectedArchId) || REVIEW_DESIGNS[0];

  return (
    <section id="cto-review" className="py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-14 border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 text-white text-xs font-mono font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> CTO STANDARDS DIVISION
            </div>
            <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
              CTO Architecture Review Center
            </h2>
            <p className="text-slate-600 max-w-2xl text-base font-sans mt-2">
              Evaluate professional-grade engineering briefs before authorizing production budgets. These reviews analyze deep scalability considerations, security profiles, and financial parameters.
            </p>
          </div>

          {/* Quick selection tabs */}
          <div className="flex flex-wrap gap-2">
            {REVIEW_DESIGNS.map((design) => (
              <button
                key={design.id}
                onClick={() => setSelectedArchId(design.id)}
                className={`px-3 py-1.5 text-xs font-mono font-bold rounded border transition-all ${
                  selectedArchId === design.id
                    ? "bg-slate-900 border-slate-900 text-white shadow"
                    : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
                }`}
              >
                {design.name.split(" ")[2] || design.name}
              </button>
            ))}
          </div>
        </div>

        {/* Boardroom Briefing console layout split in 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Executive Overview Panel (4 Cols) */}
          <div className="lg:col-span-4 space-y-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                  SYSTEM PROFILE AUDIT
                </span>
                <h3 className="text-xl font-bold tracking-tight text-slate-900 font-sans mt-1">
                  {activeReview.name}
                </h3>
                <span className="text-xs font-mono text-slate-500 block leading-tight mt-1">{activeReview.subtitle}</span>
              </div>

              {/* Executive summary card */}
              <div className="p-4 bg-emerald-50/70 border border-emerald-150 rounded-xl space-y-2">
                <span className="text-[9px] font-mono text-emerald-800 font-bold block uppercase tracking-wider">// Executive Briefing</span>
                <p className="text-xs text-slate-800 leading-relaxed font-sans font-medium">
                  "{activeReview.executiveSummary}"
                </p>
              </div>

              {/* Components list */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Approved System Components</span>
                <div className="space-y-1.5">
                  {activeReview.components.map((c, idx) => (
                    <div key={idx} className="flex gap-2 items-center text-xs font-mono text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick status stamp */}
            <div className="pt-4 border-t border-slate-150 flex items-center justify-between text-[11px] font-mono">
              <span className="text-slate-400">Security Clearance:</span>
              <span className="text-emerald-700 font-bold uppercase tracking-tight">✓ Approved for Staging</span>
            </div>
          </div>

          {/* Technical Blueprint Ledger (8 Cols) */}
          <div className="lg:col-span-8 bg-slate-900 text-white rounded-2xl border border-slate-850 p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
            
            {/* Top terminal headers */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="font-mono text-xs text-slate-300">CTO_AUDIT_LEDGER://{activeReview.id}.cfg</span>
              </div>
              <span className="text-[9px] font-mono text-slate-500">FORMAT: ISO_CLI_COM_AUD</span>
            </div>

            {/* Grid structure for core CTO reporting requirements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 select-text">
              
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                  <Workflow className="w-3.5 h-3.5" /> Technical Summary
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {activeReview.technicalSummary}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                  <TrendingUp className="w-3.5 h-3.5" /> Scalability & Concurrency
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {activeReview.scalingStrategy}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                  <DollarSign className="w-3.5 h-3.5" /> Cost Efficiency Model
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {activeReview.costConsiderations}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> Security & Vulnerability Scan
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {activeReview.securityModel}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                  <Activity className="w-3.5 h-3.5" /> Telemetry & Observability
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {activeReview.observability}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                  <CloudRain className="w-3.5 h-3.5" /> Disaster Recovery SLA
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {activeReview.disasterRecovery}
                </p>
              </div>

            </div>

            {/* Bottom continuous improvement details */}
            <div className="border-t border-slate-800 pt-5 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-slate-400">
              <div className="space-y-1">
                <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest">// Future Roadmaps & Evolution</span>
                <p className="text-[11px] font-sans text-slate-300 leading-relaxed max-w-xl">
                  {activeReview.futureEvolution}
                </p>
              </div>

              <div className="px-3.5 py-1.5 rounded-lg bg-slate-950 border border-slate-850 flex items-center gap-1.5 shrink-0 self-start sm:self-auto text-emerald-400 text-[10px] font-bold font-mono tracking-tight shadow-sm">
                <span>SYSTEM MATURITY: APPROVED</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
