import React, { useState } from "react";
import { 
  Award, 
  Terminal, 
  Settings, 
  TrendingUp, 
  Cpu, 
  Database, 
  Code, 
  Activity, 
  DollarSign, 
  Maximize2,
  ChevronDown,
  ChevronRight,
  Sparkles,
  BookOpen
} from "lucide-react";

interface TopicDef {
  id: string;
  title: string;
  requirements: {
    functional: string[];
    nonFunctional: string[];
  };
  architecture: string;
  databaseDesign: {
    schema: string;
    description: string;
  };
  apiDesign: {
    endpoints: { path: string; method: string; desc: string; payload?: string }[];
    description: string;
  };
  caching: string;
  scaling: string;
  monitoring: string;
  security: string;
  costOptimization: string;
  futureImprovements: string[];
}

const SYSTEMS_TOPICS: TopicDef[] = [
  {
    id: "rag",
    title: "Design an Enterprise RAG System",
    requirements: {
      functional: [
        "Index millions of multi-format documents (PDFs, PPTs, Docx, HTML).",
        "Perform sub-second contextual question answering responding to client search intent.",
        "Maintain strict document permission metadata (RBAC checks in-flight)."
      ],
      nonFunctional: [
        "Mean Latency < 500ms under 200 concurrent user requests per second.",
        "Guaranteed 100% citation relevance, blocking model hallucinations.",
        "Zero-downtime document deletion or permission updates propagation."
      ]
    },
    architecture: "An asynchronous ingestion worker parses layouts with PyMuPDF, chunking via standard Recursive Character chunkers with 15% sliding token overlaps. Chunks are transformed into 1024-dimensional float embeddings using Cohere-V3 model endpoints. Generated embeddings are mapped directly to PostgreSQL Pgvector tables with hierarchical indices (HNSW). On lookup commands, concurrent vector similarities and BM25 database keyword operations retrieve the top-100 results, which are re-ranked using cross-encoders to select the top-5 contextual elements before querying the Claude LLM.",
    databaseDesign: {
      schema: `CREATE TABLE document_nodes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id VARCHAR(255) NOT NULL,
    chunk_index INT NOT NULL,
    page_number INT,
    text_content TEXT NOT NULL,
    embedding_vector VECTOR(1024), -- HNSW index mapped on Cosine distance
    clearance_roles VARCHAR(100)[] DEFAULT ARRAY['user'],
    last_indexed TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_document_nodes_hnsw ON document_nodes 
USING hnsw (embedding_vector vector_cosine_ops) WITH (m = 16, ef_construction = 64);`,
      description: "Uses a pgvector schema with a custom Hierarchical Navigable Small World (HNSW) index to guarantee rapid vector lookups, storing document accessibility parameters in a clearance array for strict data gatekeeping."
    },
    apiDesign: {
      endpoints: [
        { method: "POST", path: "/api/v1/documents", desc: "Upload and enqueue file for parser execution.", payload: "Multipart Form { file: binary, access_roles: string[] }" },
        { method: "POST", path: "/api/v1/query", desc: "Inquire RAG context and compile response stream.", payload: "{ query: string, session_id: string }" },
        { method: "DELETE", path: "/api/v1/documents/:id", desc: "Instantly purge file and linked vector elements.", payload: "Empty" }
      ],
      description: "Direct FastAPI routes. Queries parse JSON payloads, check JWT access scopes, and utilize server-sent events (SSE) to feed streaming text blocks back to the browser client."
    },
    caching: "Utilizes Redis caches in a two-tier configuration: 1. Strict semantic caching which checks cosine similarities of cached user query vectors; matches above 0.96 are fulfilled instantly from Redis. 2. Frequently queried document arrays are cached to prevent repetitive disk I/O.",
    scaling: "Read-heavy vector queries are split across PostgreSQL read-replicas, while embedding processes represent isolated, stateless Docker deployments that scale horizontally depending on backlog queues.",
    monitoring: "Ragas audit metrics track grounding, faithfulness, and semantic drift. Custom Prometheus targets track real-time API latency spikes and client model endpoint query metrics.",
    security: "Enforces row-level safety policies at the SQL engine tier. Clearances are audited on the API routing layer, blocking prompt injections via custom guardrail validators.",
    costOptimization: "Semantic cache filters 28% of incoming queries, while smart context pruning compresses long document vectors, shaving 40% off standard token usage fees.",
    futureImprovements: [
      "Integrate agentic query formulation to translate user prompts into compound lookups.",
      "Implement multi-mode file processing to capture embedded visual charts and complex data tables.",
      "Deploy self-hosted embedding models on on-premise clusters to minimize third-party dependencies."
    ]
  },
  {
    id: "multi-agent",
    title: "Design a Multi-Agent Cooperator Platform",
    requirements: {
      functional: [
        "Establish parallel coordination between specialized analyst models.",
        "Track shared discussion graphs, supporting branching logic, feedback loops, and voting routines.",
        "Expose detailed workflow transition telemetry for technician oversight."
      ],
      nonFunctional: [
        "State reconciliation must tolerate hardware failovers with zero execution loss.",
        "Arbitration loops must enforce strict cycle boundaries, stopping recursive executing loops.",
        "Abstract and swap models at execution boundaries dynamically depending on cost and task complexity."
      ]
    },
    architecture: "State is serialized and managed by LangGraph state machines, backed by a robust PostgreSQL db store. A central Coordinator Agent deconstructs the user specification, initializing state vectors. Analyst nodes are mapped to individual worker processes which subscribe to events and communicate asynchronously. Evaluation nodes assess generated intermediate blocks; when feedback prompts failures, state is routed backwards to previous execution coordinates with diagnostic logs.",
    databaseDesign: {
      schema: `CREATE TABLE workflow_sessions (
    session_id UUID PRIMARY KEY,
    owner_id VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'initialized', -- 'running', 'verifying', 'completed'
    state_vector JSONB NOT NULL, -- Serialized LangGraph dynamic values
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE agent_logs (
    id SERIAL PRIMARY KEY,
    session_id UUID REFERENCES workflow_sessions(session_id),
    agent_name VARCHAR(100) NOT NULL,
    action_taken TEXT NOT NULL,
    input_payload JSONB,
    output_payload JSONB,
    token_cost DECIMAL(10, 5),
    timestamp TIMESTAMP DEFAULT NOW()
);`,
      description: "Utilizes JSONB to represent dynamic agent state values in PostgreSQL, with full transactional logging of agent actions to enable complete execution trace audits."
    },
    apiDesign: {
      endpoints: [
        { method: "POST", path: "/api/v1/agents/init", desc: "Spawn a new workflow instance.", payload: "{ prompt: string, configurations: JSON }" },
        { method: "GET", path: "/api/v1/agents/:id/state", desc: "Read trace history and active branch positions.", payload: "Empty" },
        { method: "POST", path: "/api/v1/agents/:id/approve", desc: "HITL step approval to resume suspended loops.", payload: "{ state_overrides: JSON }" }
      ],
      description: "Websocket and REST APIs. High-risk agent tool operations trigger temporary suspension states, launching browser notifications for admin validation."
    },
    caching: "Intermediate outputs and frequently accessed sub-tasks are saved to a durable Redis vector cache, avoiding duplicate model calls on retries.",
    scaling: "Orchestration runs on lightweight, event-driven processes. Parallel agents are allocated to separate Celery queue segments, allowing dynamic worker scaling.",
    monitoring: "Prometheus tracks worker thread concurrency and queue wait times, while LLM cost calculators track actual token costs against hard limits.",
    security: "Executes client code blocks inside completely sandbox-isolated Docker containers with restricted network profiles, preventing host system intrusion.",
    costOptimization: "Executes complex, reasoning tasks on high-tier models (Claude-3.5) while delegating standard sorting or formatting tasks to lightweight models.",
    futureImprovements: [
      "Add natural language manual state correction, allowing administrators to edit variables mid-process.",
      "Support programmatic task-dependency learning to automatically create plan graphs.",
      "Integrate persistent memory trees to enable cross-session knowledge retention."
    ]
  },
  {
    id: "voice-ai",
    title: "Design a Voice AI Streaming System",
    requirements: {
      functional: [
        "Process real-time, bi-directional telephone speech.",
        "Query enterprise APIs (calendars, CRM) during active conversations.",
        "Detect client interruptions and immediately stop verbal output."
      ],
      nonFunctional: [
        "Turn-around latency under 800ms to preserve human dialogue flow.",
        "Handle standard telephony network dropouts smoothly.",
        "Zero audio packet drift, maintaining a natural cadence."
      ]
    },
    architecture: "A real-time audio bridge is established between the Twilio telecomm system and custom FastAPI socket workers. User voice audio frames are passed via binary websockets to Deepgram's real-time STT engine. Text transcripts are sent to a dialogue router which initiates database operations or tool invocations. The response text is streamed to ElevenLabs, which synthesizes audio binary frames. These blocks are buffered and piped directly back to Twilio. An interruption algorithm tracks incoming STT activity, and instantly commands ElevenLabs to halt and clears outbound lines.",
    databaseDesign: {
      schema: `CREATE TABLE call_sessions (
    call_sid VARCHAR(255) PRIMARY KEY,
    phone_number VARCHAR(50) NOT NULL,
    direction VARCHAR(20) DEFAULT 'incoming',
    call_status VARCHAR(50) NOT NULL, -- 'ringing', 'active', 'completed'
    transcription_log TEXT DEFAULT '',
    crm_userId VARCHAR(255),
    start_time TIMESTAMP DEFAULT NOW(),
    end_time TIMESTAMP
);

CREATE INDEX idx_call_sessions_status ON call_sessions(call_status);`,
      description: "Telemetry table designed to preserve active call session parameters, logging conversational transcript chunks asynchronously to avoid delaying active processing threads."
    },
    apiDesign: {
      endpoints: [
        { method: "POST", path: "/api/v1/voice/twiml", desc: "Responds to Twilio incoming call and routes to websocket.", payload: "Twilio Call parameters XML" },
        { method: "GET", path: "/websocket/stream", desc: "Bidirectional WebSocket connection for live call processing.", payload: "Raw Binary Base64 Audio Frames" }
      ],
      description: "Leverages standard Twilio `<Stream>` XML parameters over secure bidirectional WebSockets to stream audio bytes at 8000Hz (mu-law compression)."
    },
    caching: "Frequent static phrases (e.g., greetings, standard disclosures) are pre-synthesized and stored in cache, avoiding TTS costs and reducing starting latency to 0ms.",
    scaling: "Leverages Redis to coordinate active websocket connections, running on Express/FastAPI pods behind specialized Network Load Balancers (NLB).",
    monitoring: "Tracks Mean Opinion Score (MOS) variables, packet loss, and STT-to-TTS response duration intervals.",
    security: "Telemetry logs wash personal criteria (PII, SSN, Credit cards) from transcription outputs prior to database commits.",
    costOptimization: "Uses lightweight GPT-4o-mini dialogue engines for standard intent matching, only referencing larger models for complex routing exceptions.",
    futureImprovements: [
      "Add custom dialect modeling to dynamically adjust pronunciation based on region profile.",
      "Support background sentiment tracking to automatically page human supervisors under stress cues.",
      "Deploy localized, open-source audio codecs to reduce streaming bandwidth constraints."
    ]
  },
  {
    id: "ai-automation",
    title: "Design an AI Automation Engine",
    requirements: {
      functional: [
        "Process massive document quantities hourly (SLA contracts, layouts).",
        "Perform optical character parsing and capture multi-row tables.",
        "Enforce strict schema output criteria, filtering formatting failures."
      ],
      nonFunctional: [
        "Guarantee processing accuracy above 99% on standard contracts.",
        "Isolate file parsers, protecting corporate networks from poisoned PDFs.",
        "Autoscale workers from 0 to 120 pods dynamically under massive loading spikes."
      ]
    },
    architecture: "Uses an event-driven bulk document processor. Uploaded assets undergo layout evaluation inside isolated Docker workers. PDF blocks are miner-split, routing table zones to specialized cell detectors and text portions to deep layout analyzers. Resulting text vectors are compared against context templates, and fed into LLM parser pipelines with strict schema constraints. Outcoming JSON payloads are analyzed via Pydantic checkers; formatting defects trigger self-correction prompts to re-assemble corrupt values.",
    databaseDesign: {
      schema: `CREATE TABLE ingested_batches (
    batch_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    uploader_id VARCHAR(255) NOT NULL,
    file_count INT NOT NULL,
    batch_status VARCHAR(55) DEFAULT 'processing',
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE parsed_records (
    record_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    batch_id UUID REFERENCES ingested_batches(batch_id),
    file_name VARCHAR(255) NOT NULL,
    layout_structure JSONB, -- Coordinates of parsed tables
    extracted_data JSONB NOT NULL, -- Validated schema values
    parser_confidence_score DECIMAL(5, 2),
    created_at TIMESTAMP DEFAULT NOW()
);`,
      description: "Two-stage ledger model separating ingestion batches from parsed records, using JSONB schema fields for high structural flexibility."
    },
    apiDesign: {
      endpoints: [
        { method: "POST", path: "/api/v1/batches", desc: "Submit batch files and receive processing tokens.", payload: "Multipart files" },
        { method: "GET", path: "/api/v1/batches/:id/status", desc: "Retrieve processing metrics and confidence intervals.", payload: "Empty" },
        { method: "GET", path: "/api/v1/records/:id", desc: "Fetch complete extracted metadata parameters.", payload: "Empty" }
      ],
      description: "Supports JSON API standards. Uses S3 presigned URLs for large bulk operations to bypass gateway payload constraints."
    },
    caching: "Parsed metadata checksums are indexed in Redis to implement rapid duplicate detection and prevent dual-processing of identical documents.",
    scaling: "Horizontal scaling handled by Kubernetes (HPA), relying on RabbitMQ message queue backlog counts to provision extra extraction pods.",
    monitoring: "Logs parser precision, pipeline throughput, page-level latency, and OCR error coefficients.",
    security: "Runs layout miners in heavily restricted sandbox environments without internet interface capabilities to prevent outbound data leaks.",
    costOptimization: "Extracts layouts locally. Pages mapping simple keys bypass LLM processing and are validated instantly with locally hosted classifiers.",
    futureImprovements: [
      "Implement continuous learning, training local classifiers on daily verified inputs.",
      "Deploy self-correcting OCR modules to handle degraded scans.",
      "Support multi-language translation directly within the ingestion flow."
    ]
  },
  {
    id: "knowledge-assistant",
    title: "Design a Knowledge Assistant",
    requirements: {
      functional: [
        "Synthesize context from diverse knowledge sources (Slack, GDrive, Notion).",
        "Generate multi-source compilations with exact footnotes.",
        "Track user questions to proactively suggest missing company documentation."
      ],
      nonFunctional: [
        "Mean lookup latency under 550ms.",
        "Instantly propagate workspace access-level permissions updates.",
        "Establish absolute data privacy boundary isolation between teams."
      ]
    },
    architecture: "Webhooks sync documentation edits in real-time from Notion, Slack, and Google Drive channels. Documents undergo parsing, chunking, and metadata mapping. Chunks are embedded and stored in Pgvector alongside source identifiers and active ACL structures. User questions are parsed to extract intent, routing context lookups solely to nodes where the user possesses active privileges. A citation-checker compares the LLM output text against source documents, adding exact footnote markers to prevent hallucinated answers.",
    databaseDesign: {
      schema: `CREATE TABLE knowledge_sources (
    source_id VARCHAR(255) PRIMARY KEY,
    platform_name VARCHAR(100) NOT NULL, -- 'slack', 'notion', 'gdrive'
    source_name VARCHAR(255) NOT NULL,
    authorized_groups VARCHAR(100)[] NOT NULL,
    synchronized_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE knowledge_chunks (
    chunk_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_id VARCHAR(255) REFERENCES knowledge_sources(source_id) ON DELETE CASCADE,
    document_title VARCHAR(255) NOT NULL,
    author VARCHAR(150),
    page_link TEXT,
    body_text TEXT NOT NULL,
    embedding VECTOR(1536),
    permissions_checksum VARCHAR(255) -- Hash of current access parameters
);`,
      description: "Maintains a real-time platform source catalog mapped against document chunks to ensure strict runtime security clearance propagation."
    },
    apiDesign: {
      endpoints: [
        { method: "POST", path: "/api/v1/sources/oauth", desc: "Integrate a new knowledge source platform.", payload: "{ code: string, platform: string }" },
        { method: "POST", path: "/api/v1/search", desc: "Search documentation and generate cited response.", payload: "{ query: string, workspace_id: string }" },
        { method: "GET", path: "/api/v1/analytics/gaps", desc: "List user query subjects lacking source coverage.", payload: "Empty" }
      ],
      description: "Flexible REST routes. OAuth sync routes trigger asynchronous sync worker states via Celery."
    },
    caching: "Stores active team access parameters in high-speed memory caches, avoiding database authorization queries on every single lookup request.",
    scaling: "State is distributed across multiple vector collections, while search requests are directed to regional read-replica clusters to minimize latency.",
    monitoring: "Tracks sync failure frequencies, document indexing times, lookup feedback scores, and source coverage ratios.",
    security: "Enforces strict document security parameters. Search routines utilize runtime access list parameters to prevent cross-group information leaks.",
    costOptimization: "Runs document parsing and chunk indexing loops local-side, restricting LLM model requests solely to fine-grained lookups.",
    futureImprovements: [
      "Add interactive graph visualizers to map cross-document relationships.",
      "Support on-the-fly document translating for multi-region teams.",
      "Integrate automated verification routines, asking authors to update stale documents."
    ]
  }
];

export default function SystemDesignInterview() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>("rag");
  const [isExpandedDb, setIsExpandedDb] = useState(false);
  const [isExpandedApi, setIsExpandedApi] = useState(false);

  const activeTopic = SYSTEMS_TOPICS.find((t) => t.id === selectedTopicId) || SYSTEMS_TOPICS[0];

  return (
    <section id="system-design" className="py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-200 text-slate-800 text-xs font-mono font-bold mb-4">
            <Terminal className="w-3.5 h-3.5 text-slate-700 animate-pulse" /> STAFF SYSTEM OPERATIONS DEEP DIVE
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            System Design Interview Mode
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl text-base font-sans leading-relaxed">
            Rigorous, production-grade architectural breakdowns of modern AI patterns. See how the systems scale, operate, fail, and succeed under production stresses.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Topics Left Selector Sidebar (3 Columns) */}
          <div className="lg:col-span-3 space-y-2">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
              Select Architecture Subject
            </span>
            {SYSTEMS_TOPICS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => {
                  setSelectedTopicId(topic.id);
                  setIsExpandedDb(false);
                  setIsExpandedApi(false);
                }}
                className={`w-full px-4 py-3 border text-left rounded-lg transition-all flex items-center justify-between gap-2 group ${
                  selectedTopicId === topic.id
                    ? "bg-white border-slate-400 text-slate-900 shadow-sm"
                    : "bg-transparent border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <span className="text-xs font-mono font-bold tracking-tight">
                  {topic.title.replace("Design a ", "").replace("Design an ", "")}
                </span>
                <ChevronRight className={`w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-transform ${
                  selectedTopicId === topic.id ? "translate-x-1" : ""
                }`} />
              </button>
            ))}
          </div>

          {/* Core Content View Board (9 Columns) */}
          <div className="lg:col-span-9 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8 shadow-sm">
            
            {/* Subject Title */}
            <div className="border-b border-slate-100 pb-5">
              <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-widest block mb-1">
                ACTIVE SYSTEM BLOCK SPECIFICATIONS
              </span>
              <h3 className="text-2xl font-sans font-bold text-slate-900 tracking-tight sm:text-3xl">
                {activeTopic.title}
              </h3>
            </div>

            {/* Section: Requirements Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <h4 className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 border-b border-slate-200 pb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800" /> Functional Requirements
                </h4>
                <ul className="space-y-1.5">
                  {activeTopic.requirements.functional.map((req, i) => (
                    <li key={i} className="text-xs text-slate-700 font-medium font-sans flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold shrink-0">✓</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <h4 className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 border-b border-slate-200 pb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800" /> Non-Functional Requirements
                </h4>
                <ul className="space-y-1.5">
                  {activeTopic.requirements.nonFunctional.map((req, i) => (
                    <li key={i} className="text-xs text-slate-755 font-medium font-sans flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold shrink-0">★</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Section: Overall Architecture */}
            <div>
              <h4 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-slate-700" /> System Architecture Narrative
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium bg-slate-50/50 p-4 border border-slate-150 rounded-lg">
                {activeTopic.architecture}
              </p>
            </div>

            {/* Section: Database Schema Accordion */}
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setIsExpandedDb(!isExpandedDb)}
                className="w-full px-5 py-4 bg-slate-50 hover:bg-slate-100 flex items-center justify-between transition-colors border-b border-slate-200"
              >
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-slate-700" />
                  <span className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wide">
                    Relational Schema & Vector Indexing Blueprint
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">
                    {isExpandedDb ? "COLLAPSE" : "EXPAND SQL SCHEMA"}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${
                    isExpandedDb ? "rotate-180" : ""
                  }`} />
                </div>
              </button>
              
              {isExpandedDb && (
                <div className="p-5 bg-slate-950 font-mono text-[11px] text-slate-300 space-y-4 overflow-x-auto select-text leading-relaxed">
                  <div className="text-slate-400 text-[10px] mb-2 uppercase border-b border-slate-800 pb-1.5">// PostgreSQL + pgvector (SLA indexing definitions)</div>
                  <pre>{activeTopic.databaseDesign.schema}</pre>
                  <div className="pt-2 border-t border-slate-850 text-[10.5px] text-slate-450 italic font-sans font-medium">
                    <span className="text-amber-400 font-mono not-italic font-bold tracking-wider block mb-1">DESIGN RATIONALE</span>
                    {activeTopic.databaseDesign.description}
                  </div>
                </div>
              )}
            </div>

            {/* Section: API Endpoints Accordion */}
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setIsExpandedApi(!isExpandedApi)}
                className="w-full px-5 py-4 bg-slate-50 hover:bg-slate-100 flex items-center justify-between transition-colors border-b border-slate-200"
              >
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-slate-700" />
                  <span className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wide">
                    REST API Routing & Payload Contracts
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">
                    {isExpandedApi ? "COLLAPSE" : "EXPAND API SPECIFICATIONS"}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${
                    isExpandedApi ? "rotate-180" : ""
                  }`} />
                </div>
              </button>
              
              {isExpandedApi && (
                <div className="p-5 space-y-4">
                  <div className="text-xs text-slate-600 font-sans leading-relaxed">
                    {activeTopic.apiDesign.description}
                  </div>
                  
                  <div className="space-y-3">
                    {activeTopic.apiDesign.endpoints.map((endpoint, i) => (
                      <div key={i} className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex flex-col gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-extrabold ${
                            endpoint.method === "POST"
                              ? "bg-emerald-100 text-emerald-800 border border-emerald-250"
                              : endpoint.method === "GET"
                              ? "bg-blue-100 text-blue-800 border border-blue-250"
                              : "bg-red-100 text-red-800 border border-red-250"
                          }`}>
                            {endpoint.method}
                          </span>
                          <span className="font-mono text-xs text-slate-800 font-semibold">{endpoint.path}</span>
                        </div>
                        <span className="text-xs text-slate-600 font-medium">{endpoint.desc}</span>
                        {endpoint.payload && (
                          <div className="p-2 bg-slate-950 text-slate-300 rounded font-mono text-[10px] overflow-x-auto leading-relaxed border border-slate-850">
                            Payload Spec: {endpoint.payload}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Section: Scaling, Caching, Cost optimizations */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
              
              <div className="space-y-2">
                <h5 className="text-[11px] font-mono font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-slate-600" /> Caching Strategy
                </h5>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {activeTopic.caching}
                </p>
              </div>

              <div className="space-y-2">
                <h5 className="text-[11px] font-mono font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5 text-slate-600" /> Scaling Topology
                </h5>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {activeTopic.scaling}
                </p>
              </div>

              <div className="space-y-2">
                <h5 className="text-[11px] font-mono font-bold text-slate-850 uppercase tracking-widest flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-slate-600" /> Cost Optimizing
                </h5>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {activeTopic.costOptimization}
                </p>
              </div>

            </div>

            {/* Security Section */}
            <div className="p-4 bg-slate-900 border border-slate-800 text-slate-300 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h5 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">// HIGH-SECURITY ISOLATION STRATEGY</h5>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {activeTopic.security}
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded shrink-0 border border-emerald-505">
                ISO SECURED
              </span>
            </div>

            {/* Section: Future roadmap */}
            <div className="pt-6 border-t border-slate-100">
              <h4 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider mb-3">Architectural Post-Mortem & Roadmap</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeTopic.futureImprovements.map((imp, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-750 flex flex-col gap-1.5 justify-between">
                    <span className="text-[10px] font-mono text-emerald-600 font-bold">ROADMAP TASK 0{idx + 1}</span>
                    <p className="text-slate-600 leading-normal font-sans">{imp}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
