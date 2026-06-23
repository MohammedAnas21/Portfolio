import React, { useState } from "react";
import { 
  Building, 
  Workflow, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  Clock, 
  Activity, 
  TrendingUp, 
  ChevronDown, 
  ExternalLink,
  ChevronRight,
  Database
} from "lucide-react";

interface SolutionItem {
  id: string;
  name: string;
  industry: string;
  problem: string;
  architecture: string;
  techStack: string[];
  roi: string;
  complexity: "Medium" | "High" | "Enterprise Extreme";
  deployment: string;
  scalability: string;
  security: string;
  timeToBuild: string;
}

const SOLUTIONS: SolutionItem[] = [
  {
    id: "support-platform",
    name: "AI Customer Support Platform",
    industry: "eCommerce & SaaS Operations",
    problem: "High support headcount overhead paired with high queue latencies, which causes customer attrition rates of up to 18% over consecutive fiscal cycles.",
    architecture: "Stateful routing pipeline incorporating an initial semantic cache layer to check historic records. If missed, passes prompt to a classifier model to gauge intent. Routes requests to specialized agents with dynamic context pulling (hybrid pgvector collections), and streams structured replies to live-chat APIs (Zendesk, Intercom). Only spawns human fallback tickets when confidence bounds drop <85%.",
    techStack: ["FastAPI Asyncio", "OpenAI GPT-4o-mini", "Pgvector on PostgreSQL", "Redis Semantic Cache", "React"],
    roi: "65% reductions in ticket routing labor, shaving support operating budgets by $120k annually while maintaining SLAs.",
    complexity: "High",
    deployment: "Fully stateless Docker images routed automatically through Google Cloud Run with API gateways throttling.",
    scalability: "Elastic load balancers scaling nodes concurrently based on active websocket threads backpressures.",
    security: "Data-loss-prevention (DLP) layer masking customer emails and credit cards prior to sending payloads to frontier vendor APIs.",
    timeToBuild: "4-6 Weeks to production deployment"
  },
  {
    id: "voice-receptionist",
    name: "AI Voice Receptionist (VoIP SIP Gateway)",
    industry: "Automotive, Dental, & Healthcare Booking",
    problem: "Out-of-office inbound consumer call loss depleting prospective client bookings pipeline conversion metrics by 40% over active campaigns.",
    architecture: "Low-latency streaming socket orchestration system. Bridges callers via Twilio Elastic SIP Trunk. Transfers direct bidirectional G.711 stream files to Deepgram's streaming speech-to-text API. Conversation manager computes state turns and schedules calendar writes. Sends synthesis strings concurrently to ElevenLabs' websockets interface, funneling binary files immediately back to Twilio gateways.",
    techStack: ["Python WebSockets", "Deepgram Streaming API", "GPT-4o-mini (Fine-tuned commands)", "ElevenLabs Voice Streams", "Redis Lock", "Schedules API"],
    roi: "34% increases in off-hours corporate bookings, converting 400+ supplementary prospective leads in first fiscal months under zero manual call audits.",
    complexity: "Enterprise Extreme",
    deployment: "Container microservices on dedicated AWS ECS Clusters behind low-overhead UDP socket connections.",
    scalability: "Active cluster load splitting mapping websocket pipelines statically to dedicated CPU threads, guaranteeing sub-800ms dialogue SLAs.",
    security: "HIPAA-compliant client profile fields parsing, scrubbing personal records, and using TLS 1.3 transport tunnels.",
    timeToBuild: "6-8 Weeks down to staging metrics"
  },
  {
    id: "knowledge-assistant",
    name: "Enterprise Knowledge Assistant (Multi-Tenant RAG)",
    industry: "Legal, Internal Compliance, & SOP Governance",
    problem: "Consulting staff wasting 15+ hours weekly inspecting split text dossiers, internal legacy wikis, and legal guidelines to formulate reviews.",
    architecture: "Advanced chunking ingestion engine parsing OCR tables. Uses recursive text splitters to preserve contextual hierarchies, vectorizing arrays via Cohere v3 text embeddings. Stores results inside multi-tenant namespaces (Pinecone indexes). Pipeline triggers joint sparse BM25 and dense embedding lookups, re-ranking candidate chunks with cross-encoder layers, before prompting contextual model synthesis.",
    techStack: ["LangChain", "Pinecone Multi-tenant Collections", "Cohere Embeddings v3", "BGE-Reranker-Large", "FastAPI API Router"],
    roi: "Slashes manual report search-to-brief timelines by 90% (down to sub-seconds) while ensuring direct footnotes verification mapping.",
    complexity: "High",
    deployment: "stateless AWS ECS microservice, leveraging Helm charts to deploy and manage environments.",
    scalability: "Stateless nodes auto-scaled via custom query-per-second signals and vector cluster memory capacities.",
    security: "Metadata role checks matched dynamically against AD/Okta JWT elements prior to extracting document references.",
    timeToBuild: "4 Weeks to corporate rollout"
  },
  {
    id: "multi-agent-research",
    name: "Multi-Agent Research System (LangGraph Orchestrated)",
    industry: "Investment Banking & Competitive Intelligence",
    problem: "Financial analysts spending days checking market trends, auditing competitor reports, and compiling multi-page intelligence briefings manually.",
    architecture: "Stateful agent alliance platform written over LangGraph. A core orchestrator planner parses input specifications into parallel sub-tasks. Dispatches jobs to custom-trained sub-agents (Search, Analyst, Critic). Sub-agents pass information asynchronously. Critic audits factual alignment, sending revisions back to state machines if discrepancies are identified. Writer agent outputs rich markdown briefings.",
    techStack: ["LangGraph", "Python Async State Machine", "Gemini 2.5 Flash", "Tavily Search API", "Pydantic validator"],
    roi: "85% reduction in research preparation times (from 10 hours down to 45 seconds) while drastically expanding strategic data coverage.",
    complexity: "Enterprise Extreme",
    deployment: "Stateless microservices deployed securely inside secure virtual private clouds (VPCs).",
    scalability: "Redis lock queues handling multi-user planning requests, preventing DB serialization issues across state machines.",
    security: "VPC networking isolation, encrypted storage-at-rest, and absolute key management via Cloud Secret Manager.",
    timeToBuild: "5-7 Weeks of target iteration"
  },
  {
    id: "recruitment-platform",
    name: "AI Recruitment & ATS System Design",
    industry: "HR Tech & Strategic Talent Sourcing",
    problem: "Traditional keyword recruiters miss highly qualified staff, while reviewers spend months manually sorting through thousand-resume pipelines.",
    architecture: "OCR parsing system designed to handle multi-format portfolios. Text splits are converted into semantic representations and compared against job specifications. A custom evaluation model outputs analytical scoring in structural JSON schema (hard skills, soft alignment, custom behavioral questions), matching candidates using a structured database ranking.",
    techStack: ["Python", "FastAPI", "Claude 3.5 Sonnet", "Pydantic Validation Guard", "React Front-end"],
    roi: "90% reductions in manual candidate screening friction, allowing HR coordinators to source top-tier profiles inside minutes.",
    complexity: "Medium",
    deployment: "Deployed using multi-container Kubernetes pods on Google Kubernetes Engine (GKE).",
    scalability: "Serverless functions executing OCR operations in parallel, preventing API timeouts under heavy volume surges.",
    security: "Fully anonymized applicant parsing masks indicators of age, sex, and ethnicity, promoting unbiased recruitment standards.",
    timeToBuild: "3-4 Weeks of rapid implementation"
  },
  {
    id: "document-intelligence",
    name: "Document Intelligence System (SOP & Audit Analytics)",
    industry: "Insurance Claims & Healthcare Audit Compliance",
    problem: "Manual auditors take days assessing lengthy claims documents for compliance discrepancies, creating large backlogs of pending requests.",
    architecture: "A computer vision and text parsing pipeline extracting key information from complex documents. Formats spatial bounding layouts, maps table headers onto JSON arrays, and validates extracted claims files against structured insurance guidelines using deterministic business rules paired with LLM grading.",
    techStack: ["Azure Form Recognizer", "Python FastAPI", "Claude 3.5 Sonnet", "Pandas", "JSON validation schema"],
    roi: "Cuts claims audit turnaround durations from 7 days down to 10 seconds, enhancing operations SLA metrics by 8.5x.",
    complexity: "High",
    deployment: "Fully cloud-native app hosted on secure Azure App Services.",
    scalability: "Message-queue architecture dividing document files into background workers, scaling up based on queue lengths.",
    security: "GDPR & HIPAA compliant document handling, masking personal identification records instantly on ingest.",
    timeToBuild: "5-6 Weeks to live staging"
  },
  {
    id: "workflow-automation",
    name: "Workflow Automation Engine (Adaptive Logic Router)",
    industry: "Logistics, Supply Chain, & Back-Office ERP",
    problem: "Brittle, standard automation scripts frequently break when third-party ERP interfaces push unexpected layout or API payload modifications.",
    architecture: "Intelligent workflow pipeline converting user goals into JSON step trees. Uses self-healing code blocks to correct unexpected API change patterns. If an API call fails due to restructured parameters, an agentic retry model analyzes the schema change, generates corrected payloads, and executes successfully.",
    techStack: ["LangGraph State Machine", "FastAPI", "Python", "GPT-4o API", "PostgreSQL Workflow Logs"],
    roi: "95% reductions in critical workflow outages, maintaining secure execution chains across millions of back-office logistics records.",
    complexity: "High",
    deployment: "Containerized Microservices orchestrating distributed workers, monitored through Prometheus metric collectors.",
    scalability: "Asynchronous task workers sharing Redis caching nodes, ensuring smooth operations under heavy volume cycles.",
    security: "Role-based workspace scopes, protecting enterprise operations credentials behind multi-layer encryption keys.",
    timeToBuild: "5-6 Weeks to deployment"
  }
];

export default function EnterpriseSolutions() {
  const [expandedId, setExpandedId] = useState<string | null>("support-platform");

  return (
    <section id="enterprise-solutions" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Module Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-850 text-xs font-mono font-bold mb-4">
            <Building className="w-3.5 h-3.5 text-slate-800 animate-pulse" /> ENTERPRISE SOLUTIONS MATRIX
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            Enterprise AI Solutions Center
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl text-base font-sans">
            Consulting-grade blueprint directories mapping complex corporate problems onto high-availability systems architectures. These cards present scalable solutions with target performance margins.
          </p>
        </div>

        {/* Bento Grid layout with detailed expansion panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Solution selection rail (5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
              SELECT ENTERPRISE USE-CASE
            </span>
            {SOLUTIONS.map((sol) => {
              const isSelected = expandedId === sol.id;
              return (
                <button
                  key={sol.id}
                  id={`sol-btn-${sol.id}`}
                  onClick={() => setExpandedId(sol.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-4 ${
                    isSelected 
                      ? "bg-slate-900 border-slate-900 text-white shadow-md translate-x-1" 
                      : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800 hover:border-slate-300"
                  }`}
                >
                  <div className="space-y-1 truncate">
                    <span className={`text-[9px] font-mono uppercase tracking-wider block ${
                      isSelected ? "text-emerald-400" : "text-slate-500"
                    }`}>
                      {sol.industry}
                    </span>
                    <span className="font-sans text-[13px] font-semibold tracking-tight block">
                      {sol.name}
                    </span>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${
                    isSelected ? "text-emerald-400 rotate-90" : "text-slate-400"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Solution Spec sheet Main Panel (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg relative min-h-[500px]">
            {expandedId ? (
              (() => {
                const sol = SOLUTIONS.find((s) => s.id === expandedId)!;
                return (
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-5">
                      <div className="border-b border-slate-200 pb-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-widest block">
                            ENTERPRISE SPECIFICATION SHEET // {sol.id.toUpperCase()}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                            sol.complexity === "Enterprise Extreme" 
                              ? "bg-red-50 text-red-800 border border-red-200"
                              : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                          }`}>
                            Complexity: {sol.complexity}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-1 font-sans">
                          {sol.name}
                        </h3>
                        <span className="text-xs font-mono text-slate-500 block mt-0.5">Target Domain: {sol.industry}</span>
                      </div>

                      {/* Problem and ROI Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="p-4 bg-white border border-slate-150 rounded-xl">
                          <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider mb-1">// Business Problem</span>
                          <p className="text-xs text-slate-705 leading-relaxed font-sans italic font-medium">
                            "{sol.problem}"
                          </p>
                        </div>
                        <div className="p-4 bg-emerald-50 border border-emerald-150 rounded-xl">
                          <span className="text-[9px] font-mono text-emerald-800 font-bold block uppercase tracking-wider mb-1">// Expected Business ROI</span>
                          <p className="text-xs text-[#065F46] leading-relaxed font-sans font-bold">
                            {sol.roi}
                          </p>
                        </div>
                      </div>

                      {/* Architecture Pipeline */}
                      <div className="space-y-2">
                        <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider">// High-Availability Pipeline Architecture</span>
                        <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                          {sol.architecture}
                        </p>
                      </div>

                      {/* Grid for Dev and Scalability details */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200/80 pt-4 text-xs font-mono">
                        <div>
                          <span className="block text-[9px] font-bold text-slate-500 uppercase">Deployment Strat</span>
                          <span className="text-slate-800 font-bold font-sans mt-0.5 block leading-normal">{sol.deployment}</span>
                        </div>
                        <div>
                          <span className="block text-[9px] font-bold text-slate-500 uppercase">Scalability approach</span>
                          <span className="text-slate-800 font-bold font-sans mt-0.5 block leading-normal">{sol.scalability}</span>
                        </div>
                        <div>
                          <span className="block text-[9px] font-bold text-slate-500 uppercase">Security compliance</span>
                          <span className="text-slate-800 font-bold font-sans mt-0.5 block leading-normal">{sol.security}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom strip */}
                    <div className="border-t border-slate-200 pt-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div>
                        <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase mb-1">DEPLOYED TECH STACK</span>
                        <div className="flex flex-wrap gap-1.5">
                          {sol.techStack.map((tech) => (
                            <span key={tech} className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-800 font-mono text-[10px] font-bold shadow-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-mono font-bold border border-slate-800 shrink-0 shadow-sm">
                        <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>EST. BUILD TIME: {sol.timeToBuild}</span>
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-8 absolute inset-0">
                <Workflow className="w-12 h-12 text-slate-300 animate-bounce mb-4" />
                <h4 className="text-sm font-sans font-bold text-slate-700">No active specification loaded</h4>
                <p className="text-xs text-slate-500 max-w-xs mt-1">Select any of the enterprise solutions from the left panel to load its complete system architecture blueprints.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
