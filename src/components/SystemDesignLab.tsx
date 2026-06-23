import React, { useState } from "react";
import { 
  Terminal, 
  Layers, 
  Workflow, 
  Database, 
  ShieldCheck, 
  Clock, 
  Cpu, 
  Activity, 
  TrendingUp, 
  ChevronRight, 
  ExternalLink,
  BookOpen
} from "lucide-react";

interface SpecSection {
  title: string;
  items: string[];
}

interface DesignPaper {
  id: string;
  topic: string;
  summary: string;
  functionalReq: string[];
  nonFunctionalReq: string[];
  architectureDetail: string;
  databaseSchema: string;
  apiLayer: string;
  cachingStrategy: string;
  securityControls: string;
  monitoringMetrics: string[];
  scalingApproach: string;
  costOptimization: string;
  deploymentStrategy: string;
  futureImprovements: string;
}

const DESIGN_PAPERS: DesignPaper[] = [
  {
    id: "rag-platform",
    topic: "Enterprise RAG Platform",
    summary: "High-throughput semantic doc retrieval framework serving multi-tenant enterprise data queries safely with instant citations and custom role-based filters.",
    functionalReq: [
      "Upload multi-format unstructured collections (PDFs, DOCX, Wikilinks).",
      "Process tabular, OCR, and coordinate bounding structures with zero row bleeding.",
      "Execute natural language query lookup queries returning grounded, synthesized summaries with direct footnotes citations."
    ],
    nonFunctionalReq: [
      "Total conversational turn-around latencies sustained <450ms.",
      "Strict data separation enforcing corporate tenant access privileges.",
      "99.9% semantic accuracy across technical collections."
    ],
    architectureDetail: "Dual-stream concurrent ingest pipeline. Hot files trigger structural layout-aware parsing, chunking with adaptive overlap bounds, and sentence embedding models vectorizing text. Warm collection structures are archived concurrently in cold file stores. Search inquiries hit joint BM25 sparse keyword indices and vector partitions asynchronously. Combines intermediate collections, filtering them via cross-encoders before synthesizing output logs.",
    databaseSchema: "CREATE TABLE document_nodes (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  tenant_id VARCHAR(64) NOT NULL INDEX,\n  parent_document_id UUID REFERENCES documents(id),\n  text_content TEXT NOT NULL,\n  embedding_vector vector(1536) NOT NULL,\n  access_permissions VARCHAR[] DEFAULT ARRAY['admin'],\n  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()\n);\nCREATE INDEX idx_nodes_vector_hnsw ON document_nodes USING hnsw (embedding_vector vector_cosine_ops);",
    apiLayer: "POST /api/v1/ingest/upload\nPayload: Multipart boundaries (file: Binary)\nResponse: { document_id: UUID, chunks_count: INT, status: 'enqueued' }\n\nPOST /api/v1/query/search\nPayload: { query: string, tenant_filter: string, min_similarity: float }\nResponse: { rationale: string, sources: Array<{ doc_id: UUID, text: string, score: float }> }",
    cachingStrategy: "Installs micro-second semantic lookup filters in front of vector databases. Queries with spatial vectors matching within 98% similarity trigger instant cached response delivery, bypassing LLM generation cycles to save 40% on token budgets.",
    securityControls: "Appends clearance permissions arrays dynamically to SQL/vector filters, preventing lateral leakage. Integrates with Okta SSO using strict JWT tokens validation checks.",
    monitoringMetrics: [
      "Semantic Cache Hit Ratio index (Target >35%)",
      "Model tokens utilization logs (Daily rate tracking)",
      "Chunk Retrieval Latency metrics (Sustained <80ms)"
    ],
    scalingApproach: "Dynamic micro-services deployed natively inside auto-scaled GKE pods. Pgvector databases scale using read replica nodes, with queries-per-second triggers automatically spawning supplementary replica nodes when QPS limits exceed 400.",
    costOptimization: "Automatic document aging policies move stale data namespaces to cold S3 tiers, decreasing primary memory vector charges, while maintaining complete historical archives.",
    deploymentStrategy: "Stateless Helm deployments on Kubernetes, using Blue-Green release patterns to perform live system updates with zero client downtime.",
    futureImprovements: "Formulating localized graph-db links to implement complex multi-hop relational retrieval, bringing deeper synthesis capabilities to corporate audit users."
  },
  {
    id: "agentic-workflow",
    topic: "Agentic Workflow System",
    summary: "Autonomous self-correcting task planner running stateful business procedures, executing tool tasks, and handling failures dynamically using self-healing codes.",
    functionalReq: [
      "Parse natural language goals into linear and cyclic workflow task trees.",
      "Coordinate dedicated agents asynchronously on specialized tasks (Search, Code, Review).",
      "Inject manual supervisor checks dynamically for critical authorization nodes."
    ],
    nonFunctionalReq: [
      "Strict state preservation across long-running async steps (up to 48 hours).",
      "Self-repairing code execution sandbox security isolation.",
      "Audit trail logs recording every state transition."
    ],
    architectureDetail: "An agentic graph coordinator built on statefulness. User directives compile into an initial execution DAG. Agent steps execute tasks independently. When API queries yield unexpected key revisions or error stack traces, the system routes context to self-correcting modules. These crawl and parse updated API specs, formulate repaired payloads, and retry calls asynchronously, preserving system operations.",
    databaseSchema: "CREATE TABLE workflow_states (\n  session_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  current_node VARCHAR(64) NOT NULL,\n  execution_task_tree JSONB NOT NULL,\n  state_variables JSONB DEFAULT '{}',\n  execution_version INT DEFAULT 1,\n  status VARCHAR(24) DEFAULT 'running',\n  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()\n);",
    apiLayer: "POST /api/v1/workflows/spawn\nPayload: { intent_goal: string, sandbox_scope: string[] }\nResponse: { session_id: UUID, tracking_ws_url: string }\n\nGET /api/v1/workflows/:session_id/state\nResponse: { current_node: string, status: 'running'|'human_checkpoint'|'success', variables: JSONB }",
    cachingStrategy: "Tool outputs are saved inside dynamic Redis caches. If subsequent plan nodes request duplicate data within a 5-minute window, the system uses cached results, eliminating repetitive web celerity calls.",
    securityControls: "Self-correcting code blocks execute strictly inside isolated, sandboxed Docker micro-environments, preventing unauthorized container system actions.",
    monitoringMetrics: [
      "Loop depth error rate indexes (Warning alerts on >10 steps)",
      "Daily workflow self-correction rate metrics",
      "Human-in-the-loop escalation percentages"
    ],
    scalingApproach: "Executes task workers on container frameworks utilizing Celery-like task distribution systems, tracking pending jobs inside high-performance RabbitMQ systems.",
    costOptimization: "Fine-tuned open-source small models (SLMs) execute simple planning steps, reserving advanced frontier models for complex multi-agent reasoning, decreasing general fees.",
    deploymentStrategy: "Highly reliable Kubernetes deployments using Canary-style rollouts to safely monitor self-correcting actions on small-scale initial user workloads.",
    futureImprovements: "Enabling localized self-adjusting vector nodes reflecting real-time supervisor edits, constantly optimizing planning outputs on the fly."
  },
  {
    id: "voice-platform",
    topic: "AI Voice VoIP Platform",
    summary: "Asynchronous duplex telephone voice streaming coordinator, maintaining sub-800ms conversation loops with zero word overlaps or latency lags.",
    functionalReq: [
      "Establish bidirectional sound wave stream connections across VoIP/SIP trunks.",
      "Convert real-time voice binaries to text streams under 120ms.",
      "Synthesize highly realistic fluid speech replies, streaming audio packets concurrently."
    ],
    nonFunctionalReq: [
      "Turnaround conversations latencies sustained <800ms.",
      "Pre-emptive output cutoff immediately upon caller interruption.",
      "HIPAA and PCI compliant customer profile storage validations."
    ],
    architectureDetail: "Integrates direct Twilio media channels. Binaries stream over low-overhead async web-sockets to Deepgram's STT engine. FastAPI dialogue managers coordinate conversation states, executing calendar checking or payment APIs asynchronously. ElevensLabs' TTS system parses responses, streaming audio packets back to callers instantly.",
    databaseSchema: "CREATE TABLE voice_calls (\n  call_sid VARCHAR(64) PRIMARY KEY,\n  phone_num VARCHAR(16) NOT NULL,\n  duration_seconds INT DEFAULT 0,\n  transcript TEXT DEFAULT '',\n  lead_score DECIMAL(3,2) DEFAULT 0.0,\n  crm_appointment_id UUID REFERENCES appointments(id),\n  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()\n);",
    apiLayer: "POST /api/v1/voice/twiml\nResponse: TwiML XML config <Stream url='wss://api.anas-voice.com/ws/stream' />\n\nGET /api/v1/voice/calls/:call_sid/analytics\nResponse: { duration: INT, transcript: string, compliance_status: BOOL, metrics: JSONB }",
    cachingStrategy: "Dialogue flows preserve static welcome prompts in hot memory buffers. This allows instant stream delivery on initiation, while the backend compiles personalized dynamic context fields.",
    securityControls: "Removes sensitive digits (such as credit card numbers) from audio streams dynamically prior to saving text, keeping data secure.",
    monitoringMetrics: [
      "E2E Conversation turn latencies (Target <800ms)",
      "Vocal Speech-to-Text Character Error Rates (CER)",
      "WebSocket stream packet loss indexes"
    ],
    scalingApproach: "WebSocket connections are mapped statically to dedicated CPU threads inside high-perf servers, with container scale limits triggered when concurrently active streams exceed 2,000.",
    costOptimization: "Fine-tuning localized small speech-to-text models decreases expensive API costs, while achieving extremely reliable low levels of latency.",
    deploymentStrategy: "Multi-region AWS ECS cluster deployments behind specialized application balancers, establishing redundant paths geographically to prevent outages.",
    futureImprovements: "Formulating fully integrated localized text-to-speech generators to bypass external network latencies completely, achieving sub-400ms turnaround times."
  },
  {
    id: "recruitment-engine",
    topic: "AI Recruitment Engine",
    summary: "Unbiased applicant portfolio ranking engine, analyzing complex candidate text and generating custom behavioral query guides in structural JSON.",
    functionalReq: [
      "Extract structured work variables across multi-format, complex portfolios.",
      "Compare candidate profiles against job requirements anonymously.",
      "Provide custom candidate-specific behavioral questions in structural formats."
    ],
    nonFunctionalReq: [
      "100% anonymized applicant screening to maintain unbiased evaluations.",
      "High-throughput parallel portfolio ingest rates.",
      "95% accuracy score matching candidate hirings against specialist teams."
    ],
    architectureDetail: "Standard resume uploads pass to Layout Parsing stages. PDF miners split files into JSON profiles containing technologies, history, and achievements. LLM nodes compare candidate scores against target role frameworks anonymously. Correct portfolios compile inside ranked tables, storing structural candidate assessments.",
    databaseSchema: "CREATE TABLE candidate_analyses (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  raw_text TEXT NOT NULL,\n  technology_scores JSONB NOT NULL,\n  suggested_interviews JSONB NOT NULL,\n  unbiased_overall_pct DECIMAL(5,2) NOT NULL INDEX,\n  hired_match_result DEFAULT NULL,\n  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()\n);",
    apiLayer: "POST /api/v1/recruitment/screen\nPayload: Multipart boundaries (file: Binary, spec_text: string)\nResponse: CandidateEvaluation JSON Schema\n\nGET /api/v1/recruitment/ranked-list\nResponse: Array of parsed, evaluated candidate profiles",
    cachingStrategy: "Caches core taxonomy lists inside memory dictionaries. Candidate technologies are verified first against local databases dictionaries, reducing LLM calls to experience summaries.",
    securityControls: "Strict structural sanitization. Automatically scrubs names, email accounts, sexes, and age records on initial PDF load prior to analysis pipelines.",
    monitoringMetrics: [
      "Candidate screening throughput metrics (Weekly volume analytics)",
      "Validation match rates against human selections",
      "Model extraction error indices"
    ],
    scalingApproach: "Ingestion queues allocate operations to worker pools. Scale triggers monitor message counts, automatically adjusting worker pods.",
    costOptimization: "BM25 keyword filters sort out unqualified profiles first, utilizing LLM analysis nodes only on the top-tier candidates, reducing cost.",
    deploymentStrategy: "Kubernetes frameworks running Canary styles, safely validation extraction accuracies over private small pools.",
    futureImprovements: "Integrating dynamic LinkedIn timeline crawling tools to assess candidates' continuous progress milestones, keeping dossiers fresh."
  }
];

export default function SystemDesignLab() {
  const [selectedPaperId, setSelectedPaperId] = useState<string>("rag-platform");
  const activePaper = DESIGN_PAPERS.find((p) => p.id === selectedPaperId) || DESIGN_PAPERS[0];

  return (
    <section id="system-design" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Module Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-850 text-xs font-mono font-bold mb-4">
            <BookOpen className="w-3.5 h-3.5 text-slate-800 animate-pulse" /> SYSTEM DESIGN LAB
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            System Design & Engineering Lab
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl text-base font-sans">
            Consulting-grade blueprint registries mapping complex corporate design structures onto scalable, high-throughput systems architectures.
          </p>
        </div>

        {/* Paper selector and details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Paper list selector column (4 Cols) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
              Select Design Topic
            </span>
            {DESIGN_PAPERS.map((paper) => (
              <button
                key={paper.id}
                id={`paper-btn-${paper.id}`}
                onClick={() => setSelectedPaperId(paper.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-250 flex items-center justify-between gap-4 ${
                  selectedPaperId === paper.id
                    ? "bg-slate-900 border-slate-900 text-white shadow-md translate-y-[-1px]"
                    : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700 hover:border-slate-350"
                }`}
              >
                <div className="space-y-1 truncate">
                  <span className="font-sans text-[13px] font-bold tracking-tight block">
                    {paper.topic}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono truncate block">{paper.summary}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0" />
              </button>
            ))}
          </div>

          {/* Paper Details Main Viewer (8 Cols) */}
          <div className="lg:col-span-8 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg relative min-h-[500px]">
            
            <div className="space-y-6">
              
              {/* Paper Topic Header */}
              <div className="border-b border-slate-200 pb-4">
                <span className="text-[9px] font-mono font-bold text-emerald-600 uppercase tracking-widest block">
                  SYSTEM DESIGN HANDBOOK // {activePaper.id.toUpperCase()}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-1 font-sans">
                  {activePaper.topic}
                </h3>
                <p className="text-xs text-slate-500 font-sans mt-1">
                  {activePaper.summary}
                </p>
              </div>

              {/* Requirements tab */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-4 bg-white border border-slate-150 rounded-xl">
                  <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider mb-1.5">// Functional Requirements</span>
                  <ul className="space-y-2 text-xs text-slate-700 font-sans">
                    {activePaper.functionalReq.map((req, idx) => (
                      <li key={idx} className="flex gap-2 items-start leading-normal">
                        <span className="text-slate-500 font-bold">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 bg-white border border-slate-250 rounded-xl">
                  <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider mb-1.5">// Non-Functional Specs</span>
                  <ul className="space-y-2 text-xs text-slate-700 font-sans">
                    {activePaper.nonFunctionalReq.map((req, idx) => (
                      <li key={idx} className="flex gap-2 items-start leading-normal">
                        <span className="text-slate-500 font-bold">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* High Availability Architecture details */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider">// High Availability Systems Pipeline</span>
                <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                  {activePaper.architectureDetail}
                </p>
              </div>

              {/* Database Schema representation */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider">// Database Schema Schema</span>
                <div className="border border-slate-250 rounded-lg bg-slate-950 font-mono text-[10px] text-slate-300 p-4 overflow-x-auto leading-relaxed select-text whitespace-pre">
                  {activePaper.databaseSchema}
                </div>
              </div>

              {/* Dynamic details section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-200/80 pt-4 text-xs font-sans">
                <div className="space-y-1">
                  <span className="block text-[9px] font-bold text-slate-400 uppercase font-mono">Caching & Semantic filters</span>
                  <p className="text-slate-600 leading-relaxed text-xs">{activePaper.cachingStrategy}</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-[9px] font-bold text-slate-400 uppercase font-mono">Security compliance controls</span>
                  <p className="text-slate-600 leading-relaxed text-xs">{activePaper.securityControls}</p>
                </div>
              </div>

            </div>

            {/* Bottom ribbon metadata layout */}
            <div className="border-t border-slate-200 pt-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase mb-1">AUDIT STACK CLUSTER TELEMETRY</span>
                <div className="flex flex-wrap gap-1.5">
                  {activePaper.monitoringMetrics.map((met) => (
                    <span key={met} className="px-2 py-0.5 rounded bg-[#1e293b] text-[#cbd5e1] font-mono text-[9px] font-bold">
                      {met}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 bg-slate-950 text-white px-4 py-2 rounded-xl text-xs font-mono font-bold border border-slate-800 shrink-0 shadow-sm">
                <span>Deployment: {activePaper.id === "voice-platform" ? "AWS ECS Clusters" : "GKE Container Pods"}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
