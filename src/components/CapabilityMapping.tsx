import React, { useState } from "react";
import { 
  CheckCircle, 
  HelpCircle, 
  Zap, 
  Layers, 
  Workflow, 
  Cpu, 
  HelpCircle as QuestionIcon,
  XCircle,
  TrendingUp,
  Info
} from "lucide-react";

interface CapabilityRow {
  id: string;
  name: string;
  category: string;
}

interface TechColumn {
  id: string;
  name: string;
  short: string;
}

interface MappingValue {
  rowId: string;
  colId: string;
  strength: "Strong" | "Moderate" | "Indirect" | "None";
  rationale: string;
  metric: string;
}

const ROWS: CapabilityRow[] = [
  { id: "support", name: "Customer Support Automation", category: "Operations SaaS" },
  { id: "sales", name: "Sales & Outreach Scheduling", category: "Customer Acquisition" },
  { id: "legal", name: "Legal Compliance Audits", category: "Risk Management" },
  { id: "market", name: "Competitor Market Benchmarking", category: "Competitive Intel" },
  { id: "search", name: "Corporate Knowledge Search", category: "Knowledge SOPs" },
  { id: "recruitment", name: "Unbiased CV ATS Screening", category: "HR Talent Sourcing" },
  { id: "workflow", name: "Internal Admin Workflow RPA", category: "Back-Office ERP" }
];

const COLS: TechColumn[] = [
  { id: "langgraph", name: "Stateful LangGraph Agents", short: "LangGraph State" },
  { id: "layoutpdf", name: "Layout-Aware Ingestion PDFs", short: "OCR Layout PDF" },
  { id: "vector", name: "Sparse BM25 & Pgvector", short: "Pgvector Hybrid" },
  { id: "reranker", name: "BGE-Reranker Stage Rankers", short: "BGE Cross-Encode" },
  { id: "audio", name: "Sub-150ms Real-Time Audio", short: "Low-Latency Voice" },
  { id: "slms", name: "Fine-Tuned Specialized SLMs", short: "Specialized SLM" }
];

const MAPPING_DATA: MappingValue[] = [
  // Support row
  { rowId: "support", colId: "langgraph", strength: "Strong", rationale: "Orchestrates multi-turn customer chat dialog states determinants with strict context guidelines and fallback triggers.", metric: "-65% manual ticket volume" },
  { rowId: "support", colId: "layoutpdf", strength: "Moderate", rationale: "Processes unstructured policy documents and warranty booklets to load context files.", metric: "95% accuracy scores" },
  { rowId: "support", colId: "vector", strength: "Strong", rationale: "Enables instant multi-tenant semantic searches over customer help booklets.", metric: "<100ms vector scans" },
  { rowId: "support", colId: "reranker", strength: "Strong", rationale: "Isolates top-3 relevant context chunks before synthesis, preventing model halluncinations.", metric: "99% fact verification" },
  { rowId: "support", colId: "audio", strength: "Indirect", rationale: "Powers chat widgets, with capabilities to transition to voice channels.", metric: "Omnichannel readiness" },
  { rowId: "support", colId: "slms", strength: "Strong", rationale: "Fine-tuned models categorize intents under 20ms, saving expensive API fees.", metric: "40% budget reduction" },

  // Sales row
  { rowId: "sales", colId: "langgraph", strength: "Strong", rationale: "Schedules calendar bookings and handles scheduling revisions asynchronously.", metric: "45% booking increases" },
  { rowId: "sales", colId: "layoutpdf", strength: "None", rationale: "No structural document input files required.", metric: "N/A" },
  { rowId: "sales", colId: "vector", strength: "Moderate", rationale: "Retrieves target lead history logs within CRM database namespaces.", metric: "SOP-aligned scoring" },
  { rowId: "sales", colId: "reranker", strength: "None", rationale: "Inquiries do not contain rich multi-page textual references.", metric: "N/A" },
  { rowId: "sales", colId: "audio", strength: "Strong", rationale: "Drives fluid conversational voice calls directly through VoIP SIP networks.", metric: "Sub-800ms dialogue loops" },
  { rowId: "sales", colId: "slms", strength: "Moderate", rationale: "Executes lead qualification checklists based on fine-tuned decision trees.", metric: "Instant qualification checks" },

  // Legal row
  { rowId: "legal", colId: "langgraph", strength: "Moderate", rationale: "Orchestrates step-by-step audit assessments, compiling structured analysis JSON structures.", metric: "10x audit speeds" },
  { rowId: "legal", colId: "layoutpdf", strength: "Strong", rationale: "Identifies and segments multi-column contracts, tables, and clauses with zero row leaks.", metric: "98% row segmentation accuracy" },
  { rowId: "legal", colId: "vector", strength: "Strong", rationale: "Fetches target regulations by mapping questions to multi-tenant namespaces.", metric: "Slashes search times" },
  { rowId: "legal", colId: "reranker", strength: "Strong", rationale: "Isolates exact clauses from massive document packages, maintaining strict clearance validations.", metric: "Zero lost clauses" },
  { rowId: "legal", colId: "audio", strength: "None", rationale: "Regulatory and compliance reviews utilize static files rather than voice channels.", metric: "N/A" },
  { rowId: "legal", colId: "slms", strength: "Strong", rationale: "Trained classification models analyze liability risks and check guidelines securely.", metric: "Local offline parsing" },

  // Market row
  { rowId: "market", colId: "langgraph", strength: "Strong", rationale: "Manages analyst assemblies dispatching parallel Google searches asynchronously.", metric: "85% faster report outputs" },
  { rowId: "market", colId: "layoutpdf", strength: "Strong", rationale: "Parses complex tables from competitor quarterly reports.", metric: "Lossless table reads" },
  { rowId: "market", colId: "vector", strength: "Strong", rationale: "Indexes competitive histories inside local vector spaces.", metric: "Semantic benchmarking models" },
  { rowId: "market", colId: "reranker", strength: "Strong", rationale: "Sorts competitor metrics, prioritizing latest factual updates.", metric: "Eliminates duplicate news" },
  { rowId: "market", colId: "audio", strength: "None", rationale: "Market analysis does not require duplex speech channels.", metric: "N/A" },
  { rowId: "market", colId: "slms", strength: "Moderate", rationale: "Categorizes competitor business actions and tracks pricing trends.", metric: "Trend alert systems" },

  // Search row
  { rowId: "search", colId: "langgraph", strength: "Indirect", rationale: "Routes long-running queries through background tasks worker queues.", metric: "Stable execution loops" },
  { rowId: "search", colId: "layoutpdf", strength: "Strong", rationale: "Extracts text structures from company SOP manuals and wikis.", metric: "Continuous manual ingest" },
  { rowId: "search", colId: "vector", strength: "Strong", rationale: "Executes hybrid BM25 and dense embedding vector matching across documents.", metric: "Milisecond search turnarounds" },
  { rowId: "search", colId: "reranker", strength: "Strong", rationale: "Filters out irrelevant noise, returning exact factual snippets.", metric: "99% reference precision" },
  { rowId: "search", colId: "audio", strength: "None", rationale: "Knowledge lookup interfaces remain text-centric.", metric: "N/A" },
  { rowId: "search", colId: "slms", strength: "Strong", rationale: "Small offline embeddings models scale search platforms efficiently.", metric: "60% server cost reduction" },

  // Recruitment row
  { rowId: "recruitment", colId: "langgraph", strength: "Moderate", rationale: "Manages applicant evaluation workflows, outputting scores.", metric: "90% screening speedups" },
  { rowId: "recruitment", colId: "layoutpdf", strength: "Strong", rationale: "Parses multi-column resume PDF portfolios, preserving timeline coordinates.", metric: "Accurate schema parses" },
  { rowId: "recruitment", colId: "vector", strength: "Strong", rationale: "Maps applicant skillsets against role requirements semantic profiles.", metric: "Surfaces top-tier candidates" },
  { rowId: "recruitment", colId: "reranker", strength: "Moderate", rationale: "Ranks candidate fits according to custom parameters.", metric: "Matches technical depth" },
  { rowId: "recruitment", colId: "audio", strength: "None", rationale: "Vetting uses portfolio texts rather than live speech.", metric: "N/A" },
  { rowId: "recruitment", colId: "slms", strength: "Strong", rationale: "Anonymizes candidate records locally, promoting unbiased evaluations.", metric: "GDPR compliant data storage" },

  // Workflow row
  { rowId: "workflow", colId: "langgraph", strength: "Strong", rationale: "Monitors ERP actions and recovers failing workflow execution paths.", metric: "95% less process downtime" },
  { rowId: "workflow", colId: "layoutpdf", strength: "Moderate", rationale: "Reads spatial elements inside billing invoices, feeding ERP registers.", metric: "Automated billing entries" },
  { rowId: "workflow", colId: "vector", strength: "Indirect", rationale: "Queries structural database schemas to resolve target action parameters.", metric: "System-aligned queries" },
  { rowId: "workflow", colId: "reranker", strength: "None", rationale: "RPA operations rely on structured database tables rather than context blocks.", metric: "N/A" },
  { rowId: "workflow", colId: "audio", strength: "None", rationale: "Operational automations bypass audio requirements.", metric: "N/A" },
  { rowId: "workflow", colId: "slms", strength: "Strong", rationale: "Autonomous classifiers select routing paths, reducing server loads.", metric: "75% database efficiency gains" }
];

export default function CapabilityMapping() {
  const [activeCell, setActiveCell] = useState<{ rId: string; cId: string } | null>({ rId: "support", cId: "langgraph" });

  const getStrengthColor = (strength: "Strong" | "Moderate" | "Indirect" | "None") => {
    switch (strength) {
      case "Strong":
        return "bg-emerald-500 text-emerald-900 border-emerald-600 font-bold hover:scale-[1.03]";
      case "Moderate":
        return "bg-amber-400 text-amber-950 border-amber-500 font-semibold hover:scale-[1.02]";
      case "Indirect":
        return "bg-slate-200 text-slate-700 border-slate-300 font-medium hover:scale-[1.01]";
      default:
        return "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed opacity-40";
    }
  };

  const getActiveMapping = () => {
    if (!activeCell) return null;
    return MAPPING_DATA.find(m => m.rowId === activeCell.rId && m.colId === activeCell.cId) || null;
  };

  const activeMapping = getActiveMapping();
  const activeRow = ROWS.find(r => r.id === activeCell?.rId);
  const activeCol = COLS.find(c => c.id === activeCell?.cId);

  return (
    <section id="capability-mapping" className="py-24 bg-slate-900 text-white border-b border-slate-800 relative overflow-hidden">
      
      {/* Absolute grid background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 text-slate-300 text-xs font-mono font-bold mb-4">
            <Layers className="w-3.5 h-3.5 text-[#10B981] animate-pulse" /> INTERACTIVE MATRIX
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight sm:text-4xl">
            AI Capability Mapping Framework
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-base font-sans">
            Evaluate the convergence of target business units with robust AI technologies. Hover or click core intersection cells to review detailed design patterns and performance indices.
          </p>
        </div>

        {/* Matrix Grid Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Intersection Matrix Table (8 Cols) */}
          <div className="lg:col-span-8 overflow-x-auto bg-slate-950 p-4 rounded-2xl border border-slate-800 shadow-2xl">
            <table className="w-full text-left border-collapse min-w-[650px]">
              
              {/* Columns Header Row */}
              <thead>
                <tr>
                  <th className="p-3 border-b border-slate-800 first:sticky first:left-0 first:z-20 first:bg-slate-950 text-slate-500 font-mono text-[9px] uppercase tracking-wider font-bold">
                    Business Capability
                  </th>
                  {COLS.map(col => (
                    <th key={col.id} className="p-3 border-b border-slate-800 text-center font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold" title={col.name}>
                      {col.short}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Rows */}
              <tbody>
                {ROWS.map(row => (
                  <tr key={row.id} className="hover:bg-slate-900/50 transition-colors">
                    
                    {/* Capability Row descriptor */}
                    <td className="p-3 border-b border-slate-850 sticky left-0 z-20 bg-slate-950/90 font-sans text-xs font-bold text-slate-250 truncate max-w-[170px]" title={row.name}>
                      <span className="block text-[8px] font-mono text-slate-500 uppercase font-bold">{row.category}</span>
                      {row.name}
                    </td>

                    {/* Matrix Cells */}
                    {COLS.map(col => {
                      const mapping = MAPPING_DATA.find(m => m.rowId === row.id && m.colId === col.id);
                      const strength = mapping ? mapping.strength : "None";
                      const isSelected = activeCell?.rId === row.id && activeCell?.cId === col.id;

                      return (
                        <td 
                          key={col.id} 
                          className="p-3 border-b border-slate-850 text-center"
                        >
                          <button
                            id={`matrix-cell-${row.id}-${col.id}`}
                            onClick={() => {
                              if (strength !== "None") {
                                setActiveCell({ rId: row.id, cId: col.id });
                              }
                            }}
                            disabled={strength === "None"}
                            className={`w-20 py-1.5 text-[9px] font-mono uppercase tracking-tight rounded-md border shadow transition-all duration-200 ${
                              getStrengthColor(strength)
                            } ${
                              isSelected ? "ring-2 ring-emerald-400 font-black scale-105" : ""
                            }`}
                          >
                            {strength}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>

            </table>

            {/* Quick legend footer */}
            <div className="flex gap-4 items-center justify-start mt-4 px-2 text-[10px] font-mono text-slate-500">
              <span className="font-bold uppercase">Color Reference Index:</span>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Strong Alignment</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>Moderate Integration</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-200" />
                <span>Indirect Path</span>
              </div>
            </div>
          </div>

          {/* Details Sidebar panel (4 Cols) */}
          <div className="lg:col-span-4 bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between min-h-[400px]">
            {activeCell && activeMapping && activeRow && activeCol ? (
              <div className="space-y-6 flex-1 flex flex-col justify-between select-text">
                
                <div className="space-y-4">
                  {/* Panel Header */}
                  <div className="border-b border-slate-800 pb-3">
                    <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                      CAPABILITY CONVERGENCE ASSESSOR
                    </span>
                    <h4 className="text-sm font-sans font-bold text-slate-100 mt-0.5 whitespace-pre-wrap leading-normal">
                      {activeRow.name}
                    </h4>
                    <span className="text-[11px] font-mono text-slate-400 block mt-1 tracking-tight">
                      via {activeCol.name}
                    </span>
                  </div>

                  {/* Core description rationale */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider block">
                      // Architectural Convergence
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
                      {activeMapping.rationale}
                    </p>
                  </div>

                  {/* Expected metric impact */}
                  <div className="p-3.5 bg-[#022C22] border border-[#047857]/40 rounded-xl space-y-1">
                    <span className="text-[9px] font-mono text-emerald-400 font-bold block uppercase tracking-wider">
                      // Estimated Business Impact
                    </span>
                    <p className="text-xs text-emerald-100 leading-normal font-sans font-bold">
                      {activeMapping.metric}
                    </p>
                  </div>
                </div>

                {/* Footer validation statement */}
                <div className="pt-4 border-t border-slate-850 flex items-center gap-2 text-[10px] font-mono text-slate-500">
                  <Info className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Interactive matrix verified according to standard enterprise benchmarks.</span>
                </div>

              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-8 absolute inset-0">
                <HelpCircle className="w-12 h-12 text-slate-700 animate-pulse mb-3" />
                <h5 className="text-xs font-sans font-bold text-slate-400">Assessor Unloaded</h5>
                <p className="text-[11px] text-slate-500 max-w-[200px] mt-1">Select any highlighted matrix cell button to inspect architectural details and key business outcomes.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
