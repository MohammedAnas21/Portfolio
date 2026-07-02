import React, { useState } from "react";
import { 
  Terminal, 
  Layers, 
  Workflow, 
  Activity, 
  Brain, 
  Code, 
  FileText, 
  CheckCircle2, 
  Sparkles,
  Cpu,
  Info,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Database
} from "lucide-react";
import { PROJECTS, Project } from "../data/portfolioData";

interface TabDefinition {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: TabDefinition[] = [
  { id: "overview", name: "Overview", icon: Layers },
  { id: "problem", name: "Problem", icon: Info },
  { id: "architecture", name: "Architecture", icon: Workflow },
  { id: "techstack", name: "Technology Stack", icon: Database },
  { id: "implementation", name: "Implementation", icon: Code },
  { id: "challenges", name: "Challenges", icon: Brain },
  { id: "outcome", name: "Outcome", icon: CheckCircle2 }
];

// Rich custom data dictionary to fuel 100% genuine information across the tabs for all 4 profiles
const PROJECT_EXTRA_DATA: Record<string, {
  challenges: string;
  metrics: { label: string; value: string; desc: string }[];
  lessons: string;
  sourceCode: string;
  documentation: string;
  results: string;
}> = {
  "multi-agent-research": {
    challenges: "Managing state divergence under recursive planning branches. Analyst models occasionally generate divergent sub-tasks that run in infinite execution loops, depleting rate-limit allocations.",
    metrics: [
      { label: "Research SLA duration", value: "45 seconds", desc: "Formulation of 20+ page brief from 10 hours prior baseline." },
      { label: "Token routing budget", value: "-52%", desc: "Shaved off through local semantic classifications filter." },
      { label: "Output alignment precision", value: "98.7%", desc: "Verified via automated editor LLM grading models." }
    ],
    lessons: "Enforce strict execution edge steps maximum counts at the coordination state engine tier. Implement human-in-the-loop pauses on high-budget planning requests.",
    sourceCode: `from typing import TypedDict, Annotated
from langgraph.graph import StateGraph, END

class ResearchState(TypedDict):
    input_query: str
    task_tree: list
    analyst_context: dict
    draft_brief: str
    revision_count: int

def planner_node(state: ResearchState):
    query = state["input_query"]
    plan = generate_task_hierarchy(query)
    return {"task_tree": plan, "revision_count": 0}

# Initialize graph transitions securely
workflow = StateGraph(ResearchState)
workflow.add_node("planner", planner_node)
workflow.set_entry_point("planner")`,
    documentation: "API Routing Spec:\nPOST /api/v1/research/spawn\nPayload: { prompt: string, depth: 'comprehensive' }\nResponse: { session_id: 'uuid', status: 'enqueued' }\n\nGET /api/v1/research/:id/stream\nReturns: Streaming Server-Sent Events (SSE) of compiler notes.",
    results: "Successfully integrated inside corporate trading analysis rooms. Empowers investment staff to evaluate market competitor trends with 8.5x faster throughput rates."
  },
  "rag-knowledge-assistant": {
    challenges: "Table layouts mapping inside highly dense multi-page PDFs. Text miners occasionally merge separate rows, producing chaotic, corrupted semantic chunks.",
    metrics: [
      { label: "Search lookup SLA", value: "320ms", desc: "Top-5 contextual chunk retrieval across 100k+ elements." },
      { label: "Citation groundness", value: "100%", desc: "Direct database-level row metadata hash verification." },
      { label: "Index compilation cost", value: "-45%", desc: "Lowered via specialized sliding document filtering." }
    ],
    lessons: "Always run layout coordinate checking before extracting raw text. Store page bounds arrays directly inside metadata clearings to enable correct downstream citations.",
    sourceCode: `doc = fitz.open(pdf_path) # Layout-aware PDF extraction
for page_num, page in enumerate(doc):
    tables = page.find_tables()
    for table in tables:
        dataframe = table.to_pandas()
        embed_table_chunk(dataframe, page_num)
    
    # Slice text with token recursive splitters
    text = page.get_text("text")
    slice_sliding_text(text, page_num, overlap=0.15)`,
    documentation: "Pgvector indexing definitions schema:\nCREATE INDEX idx_nodes_hnsw ON document_nodes \nUSING hnsw (embedding_vector vector_cosine_ops) WITH (m = 16, ef_construction = 64);\n\nREST Endpoint:\nPOST /api/v1/grounding/query\nPayload: { query: string, access_roles: string[] }",
    results: "Deployed across operational teams, reducing customer support escalations by 40% due to instantaneous lookup capabilities over equipment diagnostics guides."
  },
  "ai-resume-analyzer": {
    challenges: "Synonym and jargon mismatches. Standard keyword queries frequently missed qualified profiles, while raw embedding models scored generic text too highly.",
    metrics: [
      { label: "Manual screening time", value: "-90%", desc: "Dossiers evaluated, sorted, and cataloged immediately on upload." },
      { label: "Candidate profile alignment", value: "95%", desc: "Reflects accuracy matches against actual specialist hires." },
      { label: "Weekly screening volume", value: "4.5k+", desc: "Files run seamlessly over serverless worker pools." }
    ],
    lessons: "Implement a two-tier screening flow. Pair BM25 keyword matching for concrete certifications first, then apply semantic lookups over experience narratives.",
    sourceCode: `class CandidateEvaluation(BaseModel):
    hard_skills_match: List[str] = Field(description="Concrete technologies matched")
    justification_for_score: str = Field(description="Clear architectural evaluation")
    recommended_interview_questions: List[str] = Field(description="SLA-probing questions")

def parse_profile(resume_text, job_spec):
    return instructor.from_openai().chat.completions.create(
        model="gpt-4o-mini",
        response_model=CandidateEvaluation,
        messages=[{"role": "user", "content": f"{resume_text} vs {job_spec}"}]
    )`,
    documentation: "Parsing Gateway Specifications:\nPOST /api/v1/ats/evaluate\nPayload: Multipart Forms { file: binary, job_spec_text: string }\nResponse: CandidateEvaluation Schema JSON",
    results: "Accelerated human resources screening pipeline workflows, allowing talent managers to identify top-tier profiles in minutes and shaving off hiring timeline friction."
  },
  "ai-voice-receptionist": {
    challenges: "Interruption signaling jitter. Telephone callers speak while the conversational model text is actively synthesizing, causing verbal collisions and latency.",
    metrics: [
      { label: "End-to-end voice loop", value: "780ms", desc: "Turnaround latency across telephone caller's speak cycle." },
      { label: "CRM database write SLA", value: "1.2s", desc: "Data stored, checked, and updated dynamically mid-call." },
      { label: "Booking conversion rate", value: "+34%", desc: "Direct improvement compared to offline baseline." }
    ],
    lessons: "Deploy concurrent audio analysis sockets. The instant downstream voice activity (VAD) is parsed, transmit an immediate stream clear signal toTwilio, yielding instant floor control.",
    sourceCode: `async def twilio_audio_socket(websocket: WebSocket):
    await websocket.accept()
    async for message in websocket.iter_text():
        packet = json.loads(message)
        if packet["event"] == "media":
            payload_bin = base64.b64decode(packet["media"]["payload"])
            # Push to transcription queue instantly
            await deepgram_stream.send(payload_bin)
        elif packet["event"] == "interruption":
            # Target clear immediate buffer queues
            await stop_outbound_tts_streaming()`,
    documentation: "Telephony routing schema:\nPOST /api/v1/voice/twiml\nReturns: Twilio XML TwiML <Stream url='wss://.../websocket/stream' />\n\nActive Audio Port Specifications: 8000Hz, G.711 mu-law, single-channel.",
    results: "Guarantees 24/7 lead capture channels. Automatically booked 400+ off-hour specialist sessions within the first month of system deployment."
  },
  "ai-lead-generation": {
    challenges: "Handling HubSpot and Salesforce API rate limits and connection timeouts during heavy concurrent webhook traffic. Additionally, parsing diverse web scraper JSON schemas without breaking the downstream LLM prompts.",
    metrics: [
      { label: "Lead Ingestion Latency", value: "8.4s", desc: "End-to-end duration for webhook intake, web enrichment, qualification, and CRM sync." },
      { label: "Qualification Accuracy", value: "94.8%", desc: "Match rate aligned with manual human qualification audits." },
      { label: "Outreach Time-to-Draft", value: "Immediate", desc: "Automated customized outreach email draft compiled and queued instantly." }
    ],
    lessons: "Use a decoupled Celery/Redis task queue for all external API operations (scraping, CRM sync, and email dispatch). This keeps webhook responses under 200ms, and failed external calls can be retried with exponential backoff.",
    sourceCode: `from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel, Field, EmailStr
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from typing import Optional

app = FastAPI(title="AI Lead Ingestion Workflow")

class LeadPayload(BaseModel):
    name: str
    email: EmailStr
    company: str
    website: Optional[str] = None
    notes: Optional[str] = None

class LeadQualification(BaseModel):
    is_qualified: bool = Field(description="True if lead fits the ideal customer profile")
    priority_score: int = Field(description="Priority score from 1 to 100")
    summary: str = Field(description="Brief qualification reasoning summary")
    draft_email: str = Field(description="Personalized outbound draft based on needs")

@app.post("/webhooks/leads")
async def handle_lead_webhook(lead: LeadPayload, tasks: BackgroundTasks):
    tasks.add_task(run_qualification_pipeline, lead.dict())
    return {"status": "enqueued", "message": "Lead processing initialized"}

async def run_qualification_pipeline(lead_data: dict):
    # Enrich lead data via scrapers or clearbit-like APIs
    enriched = await enrich_profile(lead_data["email"])
    
    # Analyze profile & score using LangChain with Pydantic structured output
    llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
    structured_llm = llm.with_structured_output(LeadQualification)
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are an automated lead qualification system. Analyze company profile and pain points."),
        ("user", "Lead data: {context}")
    ])
    result = await (prompt | structured_llm).ainvoke({"context": {**lead_data, **enriched}})
    
    # Sync to HubSpot/Salesforce and save to PostgreSQL
    await sync_to_crm(lead_data, result)
    await save_to_postgres(lead_data, result)`,
    documentation: "API Webhook Intake Specifications:\nPOST /api/v1/webhooks/leads\nPayload: {\n  \"name\": \"Jane Doe\",\n  \"email\": \"jane@enterprise.com\",\n  \"company\": \"Enterprise Tech\",\n  \"website\": \"enterprisetech.com\",\n  \"notes\": \"Looking for automated workflow solutions for customer support operations.\"\n}\nResponse: { \"status\": \"enqueued\", \"message\": \"Lead processing initialized\" }\n\nDatabase Schema:\nCREATE TABLE leads (\n  id SERIAL PRIMARY KEY,\n  email VARCHAR(255) UNIQUE,\n  is_qualified BOOLEAN,\n  priority_score INTEGER,\n  enrichment_data JSONB,\n  crm_sync_status VARCHAR(50)\n);",
    results: "Processed over 10,000 incoming leads, saving the business development team 15+ hours weekly while boosting outreach bookings by 28%."
  }
};

export default function ProjectDashboard() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("multi-agent-research");
  const [activeTabId, setActiveTabId] = useState<string>("overview");

  const activeProject = PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];
  const extra = PROJECT_EXTRA_DATA[activeProject.id] || PROJECT_EXTRA_DATA["multi-agent-research"];

  return (
    <section id="projects" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-850 text-xs font-mono font-bold mb-4">
            <Terminal className="w-3.5 h-3.5 text-slate-800 animate-pulse" /> COMMAND CENTER ENGINEERING DASHBOARD
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            AI Project Command Center
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl text-base font-sans">
            Deep-dive into production-ready software cases. Toggle individual tabs to explore source scripts, technical metrics, and direct business returns.
          </p>
        </div>

        {/* Project Selector ribbon */}
        <div className="flex flex-wrap gap-2 mb-8">
          {PROJECTS.map((proj) => (
            <button
              key={proj.id}
              onClick={() => {
                setSelectedProjectId(proj.id);
                // Maintain active tab where possible, reset if needed
              }}
              className={`px-4 py-2 text-xs font-mono font-bold rounded-lg border transition-all ${
                selectedProjectId === proj.id
                  ? "bg-slate-950 border-slate-900 text-white shadow-md translate-y-[-1px]"
                  : "bg-slate-50 border-slate-150 text-slate-600 hover:text-slate-950 hover:bg-slate-100"
              }`}
            >
              {proj.title}
            </button>
          ))}
        </div>

        {/* Dashboard Frame */}
        <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50 flex flex-col md:flex-row shadow-lg">
          
          {/* Tabs Column Selector Link rail (3 Columns on Desktop) */}
          <div className="md:w-56 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-4 space-y-1 shrink-0">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
              DASHBOARD MODULES
            </span>
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`w-full px-3.5 py-2.5 rounded-lg text-left text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                    activeTabId === tab.id
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-950 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Details Content Main Board */}
          <div className="flex-1 p-6 sm:p-8 bg-slate-50 flex flex-col justify-between space-y-6 min-w-0">
            
            {/* Context Box */}
            <div className="space-y-4">
              <div className="border-b border-slate-200 pb-3">
                <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-widest block mb-1">
                  CASE DOSSIER // {activeProject.title.toUpperCase()}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-slate-900 font-sans">
                  {activeProject.title}
                </h3>
                <span className="text-xs font-mono text-slate-500 block mt-0.5">{activeProject.subtitle}</span>
              </div>

              {/* Render dynamic Tab content */}
              {activeTabId === "overview" && (
                <div className="space-y-5">
                  <div>
                    <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-2">Systems Overview & Operational Objective</h4>
                    <p className="text-sm text-slate-800 leading-relaxed font-sans font-medium">
                      {activeProject.subtitle}. Designed as a secure enterprise-ready resource that integrates with existing backplanes and delivers sub-second transaction states.
                    </p>
                  </div>

                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-3.5">
                    <div className="p-2 bg-emerald-100 text-emerald-800 rounded shrink-0">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-emerald-800 font-bold uppercase tracking-widest block mb-0.5">ESTIMATED SYSTEM ROI</span>
                      <p className="text-xs text-slate-800 font-sans font-bold">
                        {activeProject.businessImpact || "Optimizes core workforce productivity targets dynamically while ensuring strict data privacy bounds."}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTabId === "problem" && (
                <div className="space-y-4">
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider">The Business & Operational Problem</h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans italic font-medium">
                    "{activeProject.problem}"
                  </p>
                  <div className="p-4 bg-slate-100 border border-slate-200 rounded-lg">
                    <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block mb-1">Impact Vector</span>
                    <p className="text-xs text-slate-650 font-sans">
                      Legacy manual operations and rigid rule sets sustain massive overheads, slow down transaction SLAs, and create scale boundaries for high-growth operations.
                    </p>
                  </div>
                </div>
              )}

              {activeTabId === "architecture" && (
                <div className="space-y-4">
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider">System Pipeline Architecture</h4>
                  <p className="text-xs text-slate-705 leading-relaxed font-sans font-semibold">
                    {activeProject.architecture}
                  </p>
                  
                  {activeProject.callFlow && (
                    <div className="p-4 bg-white border border-slate-200 rounded-lg space-y-3 mt-4">
                      <span className="text-[9px] font-mono text-slate-450 uppercase font-bold block">// TELEPHONY STREAM CALLFLOW SCHEMA</span>
                      <div className="relative border-l border-slate-200 pl-4 space-y-2 ml-1 text-xs text-slate-650">
                        {activeProject.callFlow.map((flowStep, idx) => (
                          <div key={idx} className="relative">
                            <span className="absolute -left-[20px] top-1.5 w-2 h-2 rounded-full bg-slate-400" />
                            <span className="font-sans font-medium">{flowStep}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTabId === "techstack" && (
                <div className="space-y-4">
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider">Technology Stack Specification</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {activeProject.technologies.map((t, idx) => (
                      <div key={t} className="p-3 bg-white border border-slate-200 rounded-lg flex flex-col justify-between">
                        <span className="text-[10px] font-mono text-slate-400">Component #{idx + 1}</span>
                        <span className="text-xs font-mono font-bold text-slate-900 mt-1">{t}</span>
                      </div>
                    ))}
                  </div>
                  {activeProject.vectorDb && (
                    <div className="p-3 bg-slate-100 border border-slate-200 rounded-lg">
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block">Vector Index Configuration</span>
                      <span className="text-xs font-mono text-slate-700 font-semibold">{activeProject.vectorDb}</span>
                    </div>
                  )}
                  {activeProject.embeddings && (
                    <div className="p-3 bg-slate-100 border border-slate-200 rounded-lg">
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block">Dimensional Embeddings Model</span>
                      <span className="text-xs font-mono text-slate-700 font-semibold">{activeProject.embeddings}</span>
                    </div>
                  )}
                </div>
              )}

              {activeTabId === "implementation" && (
                <div className="space-y-4">
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider">Production Source & API Schema</h4>
                  <div className="space-y-3">
                    <span className="text-[9px] font-mono text-slate-450 uppercase font-bold block">// Production Source Schematic Sandbox</span>
                    <div className="border border-slate-200 rounded-lg bg-slate-950 font-mono text-[11px] text-slate-350 p-4 overflow-x-auto leading-relaxed select-text">
                      <pre>{extra.sourceCode}</pre>
                    </div>
                    <span className="text-[9px] font-mono text-slate-450 uppercase font-bold block">// Technical API & Database Docs</span>
                    <div className="border border-slate-200 rounded-lg bg-white font-mono text-[11px] text-slate-700 p-4 overflow-x-auto leading-relaxed select-text whitespace-pre-wrap">
                      {extra.documentation}
                    </div>
                  </div>
                </div>
              )}

              {activeTabId === "challenges" && (
                <div className="space-y-4">
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider">Technical Challenges Faced & Mitigations</h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                    {activeProject.technicalChallenges || extra.challenges}
                  </p>
                  <div className="p-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-lg">
                    <span className="text-[9px] font-mono text-amber-800 uppercase font-bold block mb-1">Automated Safeguard Controls</span>
                    <p className="text-xs text-slate-750 font-sans">
                      Enforced strict validation checks, loop breaker detection algorithms, and timeout recovery rules at the core pipeline levels to ensure rock-solid SLA compliance.
                    </p>
                  </div>
                </div>
              )}

              {activeTabId === "outcome" && (
                <div className="space-y-4">
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-2">Verified Production SLA Outcomes & Metrics</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {extra.metrics.map((m, idx) => (
                      <div key={idx} className="p-4 bg-white border border-slate-200 rounded-lg text-center shadow-sm">
                        <span className="text-[9px] font-mono text-slate-440 font-bold uppercase block mb-1">{m.label}</span>
                        <div className="text-xl font-bold text-slate-900 font-sans tracking-tight mb-1">{m.value}</div>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-sans">{m.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border border-slate-200 bg-white rounded-lg">
                    <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1">Measurable Business Returns</h4>
                    <p className="text-xs text-slate-800 font-sans font-semibold">
                      {activeProject.results || extra.results} — {activeProject.businessValue}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Meta panel on dashboard context */}
            <div className="border-t border-slate-200 pt-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase mb-1">Stack Deployed</span>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.technologies.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-800 font-mono text-[10px] font-bold shadow-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct anchor links */}
              <a
                href="#architecture"
                className="px-3.5 py-1.5 rounded bg-slate-900 hover:bg-slate-800 hover:text-white border border-slate-750 text-white font-mono text-[11px] font-bold text-center tracking-tight transition-all flex items-center gap-1 shrink-0 shadow-sm"
              >
                Inspect Network Blueprint <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
