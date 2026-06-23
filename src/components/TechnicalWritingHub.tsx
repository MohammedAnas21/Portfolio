import React, { useState } from "react";
import { 
  BookOpen, 
  Terminal, 
  ChevronRight, 
  ExternalLink, 
  Clock, 
  Eye, 
  Cpu, 
  Tag, 
  Heart,
  Calendar,
  Code
} from "lucide-react";

interface ArticleDef {
  id: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  date: string;
  problem: string;
  architecture: string;
  challenges: string;
  lessons: string;
  codeSnippet: { language: string; code: string };
  businessImpact: string;
}

const ARTICLES: ArticleDef[] = [
  {
    id: "rag",
    title: "Building Production-Grade RAG Systems: Chunking & Overlap Strategy",
    summary: "A mathematical breakdown of semantic sliding overlapping, index construction, and metadata pruning to optimize query context precision under concurrent lookups.",
    category: "Retrieval Systems",
    readTime: "8 min read",
    date: "2026-04-12",
    problem: "Out-of-the-box recursive chunking outputs disconnected paragraphs. When embedded, the absolute coordinates of sentences are lost, causing critical context details (like dates or pricing tiers) to be sheared during indexing.",
    architecture: "Uses an async crawler that splits PDFs into contiguous physical blocks. It configures a sliding overlap configuration of 15% sliding token weights, appending metadata fields (RBAC clearance roles, document origin) directly to indexed nodes before executing HNSW vector lookups.",
    challenges: "Handling tabular layout coordinates inside complex documents. Standard text miners merge rows horizontally, converting complex spreadsheets into meaningless unstructured lists.",
    lessons: "Always enforce table coordinates harvesting prior to text extraction. Use specialized layout-aware miners like PyMuPDF and OCR cell coordinates matching to preserve native structures.",
    codeSnippet: {
      language: "python",
      code: `def construct_sliding_chunks(text_tokens, chunk_size=512, overlap=64):
    """
    Computes precise sliding token blocks safeguarding contextual continuity.
    """
    chunks = []
    step = chunk_size - overlap
    total_tokens = len(text_tokens)
    
    for i in range(0, total_tokens, step):
        chunk = text_tokens[i : min(i + chunk_size, total_tokens)]
        chunks.append({
            "tokens": chunk,
            "span": (i, min(i + chunk_size, total_tokens)),
            "overlap_fraction": overlap / chunk_size if i > 0 else 0
        })
    return chunks`
    },
    businessImpact: "Boosted factual context retrieval accuracy by 44% while decreasing LLM token indexing costs by 28% across 100k corporate documents."
  },
  {
    id: "multi-agent",
    title: "Designing Multi-Agent Architectures: Cyclic States & State Serialization",
    summary: "How to programmatically define resilient state machines using LangGraph, serialize memories, and manage concurrent worker execution trees.",
    category: "Autonomous Agents",
    readTime: "11 min read",
    date: "2026-05-02",
    problem: "Traditional stateless agent orchestrations suffer from execution loop drift. Lacking transactional locks, parallel agents overwrite core parameters, corrupting the thread context.",
    architecture: "Leverages a state-based LangGraph pattern backed by a central PostgreSQL session ledger. All actor transitions write complete state payloads, enabling full diagnostic audits and rollback capabilities.",
    challenges: "Recursive execution loops. If analyst models output planning instructions containing infinite self-correction requests, they quickly deplete API budgets.",
    lessons: "Deploy a static execution counter inside parent state objects. Hard-abort thread sessions if execution metrics exceed 10 iterations without state resolution.",
    codeSnippet: {
      language: "python",
      code: `from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, END

class AgentState(TypedDict):
    specification: str
    intermediate_plan: list
    execution_counter: int
    outputs: list

def supervisor_node(state: AgentState):
    # Enforce strict execution boundary checks
    if state["execution_counter"] > 10:
        return {"outputs": ["ERROR: Cycle ceiling exceeded"], "__next__": END}
    
    plan = compile_plan(state["specification"])
    return {
        "intermediate_plan": plan, 
        "execution_counter": state["execution_counter"] + 1
    }`
    },
    businessImpact: "Reduced infinite execution loops to 0% and lowered system diagnostic turnaround times by 65%."
  },
  {
    id: "observability",
    title: "AI Observability Best Practices: Logging Token Speeds and Evaluating Drift",
    summary: "Implementing Prometheus telemetry collectors to track time-to-first-token metric targets, model alignment score drifts, and real-time costs.",
    category: "MLOps",
    readTime: "7 min read",
    date: "2026-05-20",
    problem: "LLM endpoints decay over time without warning. Subtle modifications in provider model configurations trigger unexpected changes in formatting schemas, breaking downstream REST API gateways.",
    architecture: "Employs an asynchronous proxy collector that intercept API requests, extracting latency, token throughput, and structure scores to surface real-time telemetry metrics.",
    challenges: "Telemetry collection must not delay user requests. Traditional logging patterns add database overhead lines directly into active query execution pathways.",
    lessons: "Delegate metric publishing tasks strictly to lightweight background threads or asynchronous queue executors, keeping critical request lanes light.",
    codeSnippet: {
      language: "python",
      code: `import time
from prometheus_client import Histogram

LLM_TTFT = Histogram('llm_time_to_first_token_seconds', 'Latency to first token stream')

async def request_openai_stream(prompt):
    start_time = time.time()
    stream = await openai.ChatCompletion.acreate(model="gpt-4", messages=[{"role": "user", "content": prompt}], stream=True)
    
    async for chunk in stream:
        ttft = time.time() - start_time
        LLM_TTFT.observe(ttft)
        yield chunk`
    },
    businessImpact: "Decreased SLA latency drift detection intervals from days to instantaneous sub-second metrics alerts."
  },
  {
    id: "prompt-eng",
    title: "Prompt Engineering Frameworks: Pydantic & Instructor for Structured Outputs",
    summary: "A practical guide to securing 100% deterministic JSON schemas from open-source and proprietary models.",
    category: "Generative AI",
    readTime: "9 min read",
    date: "2026-03-15",
    problem: "Models fail to comply with regex instructions continuously. Spitting out conversational introductions (like 'Here is your requested JSON:') breaks raw text parsers.",
    architecture: "Pairs OpenAI JSON-mode features with strict Pydantic models. Any formatting validation exceptions automatically trigger a retry loop feeding model error logs back, forcing correction.",
    challenges: "Self-correction prompt routines run recursively if schema shapes are deep. This causes cascading API cost inflation on minor parsing misses.",
    lessons: "Establish custom retry counts. When initial validation fails, write fallback default JSON profiles, alert logging metrics, and abort transaction queues safely.",
    codeSnippet: {
      language: "python",
      code: `from pydantic import BaseModel, Field

class CorporateContract(BaseModel):
    signee_organization: str = Field(..., description="Legal company name signing document")
    effective_date: str = Field(..., description="ISO 8601 date string when contract activates")
    termination_clause_parsed: bool

# Extract securely using validation wrappers
def parse_and_validate(raw_text):
    try:
        return CorporateContract.model_validate_json(raw_text)
    except Exception as e:
        return trigger_retry_payload(raw_text, e)`
    },
    businessImpact: "Achieved 99.8% schema parsing accuracy rates across complex PDF contract batches."
  },
  {
    id: "voice-design",
    title: "Voice AI System Design: sub-800ms Telephone Conversationturnarounds",
    summary: "Asynchronous stream techniques to manage real-time bidirection audio webhooks, STT, LLM streaming, and TTS synthesis pipelines.",
    category: "Speech Processing",
    readTime: "10 min read",
    date: "2026-06-01",
    problem: "Traditional sequential voice setups are extremely slow, with turnaround latencies exceeding 4.2 seconds, making natural, fluid human conversations impossible.",
    architecture: "Employs an audio-bridge routing Twilio streams via multiplexed websockets. Deepgram Nova-2 transcribes speech concurrently, sending transcripts to a dialogue engine, which streams text directly into synthesis queues.",
    challenges: "Processing caller interruptions. The caller may say 'wait, stop' while the TTS engine is actively streaming speech, creating verbal collision.",
    lessons: "Enforce bi-directional audio checks. Instantly flush speaker queue buffers on downstream STT detection signals to yield immediate floor control back to the caller.",
    codeSnippet: {
      language: "typescript",
      code: `interface VoiceStreamConfig {
  ws: WebSocket;
  interrupted: boolean;
}

function handleCallerInterruption(config: VoiceStreamConfig) {
  // Clear TTS buffer immediately
  config.ws.send(JSON.stringify({
    event: "clear_buffer",
    streamSid: "active_connection_trunk"
  }));
  config.interrupted = true;
}`
    },
    businessImpact: "Reduced overall response turn-around times from 4.5 seconds to 780ms, enabling highly realistic AI receptionist interactions."
  },
  {
    id: "llm-patterns",
    title: "Production LLM Patterns: Semantic Routing and LLM-as-a-Judge Eval",
    summary: "Implementing local classifiers to split incoming queries and using evaluator models to audit code quality.",
    category: "System Design",
    readTime: "12 min read",
    date: "2026-06-18",
    problem: "Directing simple customer questions to massive, expensive reasoning models inflates costs, while manual code audits do not scale across continuous integration runs.",
    architecture: "Features a multi-layer routing gate. Simple questions are handled by local classifiers, while complex queries are routed to specialized models. Outputs are evaluated by helper models against rigorous criteria.",
    challenges: "Agreement failures where evaluator models rate outputs inconsistently due to prompt variance.",
    lessons: "Enforce strict structured evaluations using binary scoring parameters and standardized rubric templates to achieve consistent grading scores.",
    codeSnippet: {
      language: "python",
      code: `class EvaluationScore(BaseModel):
    factual_alignment: int = Field(..., ge=1, le=5)
    harmfulness_detected: bool
    diagnostic_justification: str

def judge_response(prompt, generated_answer):
    # Evaluator template scoring model outputs
    score = llm.extract(
        response_model=EvaluationScore,
        prompt=f"Audit this output: {generated_answer} against query: {prompt}"
    )
    return score`
    },
    businessImpact: "Lowered overall API transaction billing by 45% while maintaining strict accuracy thresholds across client systems."
  }
];

export default function TechnicalWritingHub() {
  const [selectedArticleId, setSelectedArticleId] = useState<string>("rag");
  const [copiedCode, setCopiedCode] = useState(false);

  const activeArticle = ARTICLES.find((a) => a.id === selectedArticleId) || ARTICLES[0];

  const handleCopyCode = () => {
    try {
      navigator.clipboard.writeText(activeArticle.codeSnippet.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch (err) {
      console.warn("Clipboard access is restricted by the workspace iframe layout:", err);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <section id="insights" className="py-24 bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 text-slate-100 text-xs font-mono font-bold mb-4">
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" /> SYSTEMS INSIGHTS & WHITE PAPERS
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            Technical Writing Hub
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl text-base font-sans">
            Rigorous engineering whitepapers detailing real-world problems, code executions, challenges experienced, and concrete financial business returns.
          </p>
        </div>

        {/* Workspace Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* List Left Column (4 Columns) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
              Select Whitepaper Publication
            </span>
            
            <div className="space-y-2">
              {ARTICLES.map((art) => (
                <button
                  key={art.id}
                  onClick={() => {
                    setSelectedArticleId(art.id);
                    setCopiedCode(false);
                  }}
                  className={`w-full p-4 border rounded-lg text-left transition-all flex flex-col gap-1.5 group ${
                    selectedArticleId === art.id
                      ? "bg-white border-slate-400 text-slate-900 shadow-sm"
                      : "bg-transparent border-transparent text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                      {art.category}
                    </span>
                    <span className="text-[9.5px] font-mono text-slate-500 flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3" /> {art.readTime}
                    </span>
                  </div>
                  <h3 className="text-xs font-sans font-bold tracking-tight text-slate-900 leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-sans line-clamp-2">
                    {art.summary}
                  </p>
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase flex items-center gap-0.5 mt-1">
                    Read Article <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Article View Panel (8 Columns) */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm select-text">
            
            {/* Header info */}
            <div className="border-b border-slate-100 pb-5">
              <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono text-slate-500 mb-2.5">
                <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-full font-bold uppercase tracking-wider">{activeArticle.category}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {activeArticle.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {activeArticle.readTime}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-sans font-bold tracking-tight text-slate-900 leading-snug">
                {activeArticle.title}
              </h2>
            </div>

            {/* Core Contents Sections */}
            <div className="space-y-5">
              <div>
                <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1.5">// Operational Problem Context</h4>
                <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                  {activeArticle.problem}
                </p>
              </div>

              <div>
                <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1.5">// Architectural Resolution Plan</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {activeArticle.architecture}
                </p>
              </div>

              {/* Code Snippet Container */}
              <div className="border border-slate-250 rounded-lg overflow-hidden bg-slate-950">
                <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                  <span className="text-[10.5px] font-mono text-slate-300 font-bold flex items-center gap-1.5">
                    <Code className="w-4 h-4 text-emerald-400" /> PRODUCTION {activeArticle.codeSnippet.language.toUpperCase()} SCHEMATIC
                  </span>
                  <button
                    onClick={handleCopyCode}
                    className="px-2.5 py-1 text-[10px] font-mono bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-slate-300 transition-all font-bold"
                  >
                    {copiedCode ? "COPIED ✓" : "COPY CODE"}
                  </button>
                </div>
                <div className="p-4 font-mono text-[11px] text-slate-350 overflow-x-auto select-text leading-relaxed">
                  <pre>{activeArticle.codeSnippet.code}</pre>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div>
                  <h4 className="text-[10px] font-mono font-bold uppercase text-amber-800 tracking-wider mb-1.5">Engineering Challenges</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {activeArticle.challenges}
                  </p>
                </div>

                <div>
                  <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1.5 font-bold">Lessons Learned</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans italic">
                    "{activeArticle.lessons}"
                  </p>
                </div>
              </div>

              {/* Financial Return Callout */}
              <div className="p-4 bg-emerald-50 border border-emerald-250 rounded-lg flex items-center gap-3.5">
                <div className="p-2 bg-emerald-100 text-emerald-800 rounded shrink-0">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-emerald-800 font-bold uppercase tracking-widest block mb-0.5">Verified Business Impact</span>
                  <p className="text-xs text-slate-800 font-sans font-bold">
                    {activeArticle.businessImpact}
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
