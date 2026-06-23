import React, { useState } from "react";
import { 
  Compass, 
  Terminal, 
  Layers, 
  Cpu, 
  Workflow, 
  CheckCircle2, 
  ChevronRight, 
  Award,
  ShieldCheck,
  TrendingUp,
  Activity
} from "lucide-react";

interface PillarItem {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  quote: string;
  writeup: string;
  tradeoffs: string;
  scalability: string;
  productionReady: string;
}

const PILLARS: PillarItem[] = [
  {
    id: "deterministic",
    title: "Deterministic AI Infrastructure",
    icon: Cpu,
    quote: "AI is not some mystical oracle; it is structured software. If your prompt triggers non-deterministic hallucinations, it is a software engineering failure.",
    writeup: "Generative LLM prompts must be integrated into strict validation frameworks rather than left to open-ended chat interactions. By leveraging LangGraph cyclic state machines, schema-enforcement systems like Pydantic, and comprehensive DLP sanitizers, we force LLMs to output valid state variables. In case of discrepancies, the system implements automated retries or triggers graceful fallback loops.",
    tradeoffs: "Developing stateful, validation-heavy pipelines adds architectural complexity but yields near-100% reliable structures for core corporate operations.",
    scalability: "Worker queues process planning queries asynchronously, while Redis semantic caches prevent duplicate LLM calls, protecting critical rate limitations.",
    productionReady: "Continuous toxic checking, accuracy scoring, and automated drift alerts ensure responses match safety policies."
  },
  {
    id: "prudent",
    title: "Resilient Systems Architecture",
    icon: Layers,
    quote: "A gorgeous layout is completely useless if the underlying pipeline crashes on heavy database volume surges.",
    writeup: "Designing robust portals requires a separation of concerns, decoupling heavy ingestion processes from low-latency query gateways. We process PDFs of varying lengths using layout-aware coordinate splitters, keeping formatting pristine. Concurrent Sparse BM25 keyword matching and Dense vector pgvector indexes ensure balanced search accuracies across specialized vocabularies.",
    tradeoffs: "Implementing hybrid search and cross-encoder re-ranking stages adds slight processing overhead (~80ms) but yields exceptional candidate matching accuracy.",
    scalability: "Query nodes auto-scale behind elastic load balancers based on active websocket thresholds, while database replica pools manage multi-tenant reads.",
    productionReady: "Enforcing role-based document access checking on metadata levels prevents accidental data leakage across client scopes."
  },
  {
    id: "ops",
    title: "Production-Grade DevOps & MLOps",
    icon: Workflow,
    quote: "If a system cannot be easily built, tested, monitored, and scaled, it simply has no business exiting local staging setups.",
    writeup: "Every analytical microservice must be packaged inside lightweight Docker containers to enable reproducible setups. Orchestration is managed via Kubernetes, allowing seamless rollouts. Prometheus and Grafana dashboards track memory utilization, CPU spikes, websocket queues, and model response times in real time.",
    tradeoffs: "Continuous integration pipelines and containerized microservices require initial setup time but slash staff onboarding and feature release latencies.",
    scalability: "Horizontal container auto-scalers adjust worker cluster counts dynamically based on CPU and memory metrics, avoiding bottlenecks.",
    productionReady: "Pre-stage stress testing audits SLA turnarounds under simulated multi-user volumes before authorizing production releases."
  },
  {
    id: "business",
    title: "Absolute Business ROI Focus",
    icon: TrendingUp,
    quote: "Technology should always exist to translate directly to corporate efficiencies, cost reductions, or revenue streams.",
    writeup: "Engineering decisions should be backed by strategic business assessments. If a specialized mini LLM can solve an isolation task under 200ms for 20% of the cost, we should bypass expensive frontier models. All automations should be designed to yield measurable business savings, decrease labor overhead, and secure customer satisfaction.",
    tradeoffs: "Fine-tuning localized small models requires training, but shields budgets from volatile external service vendor pricing.",
    scalability: "Optimizing input token lengths and leveraging semantic caching holds database query costs flat during volume expansions.",
    productionReady: "A dashboard reports automated savings metrics, and manual fallback metrics continuously, proving direct operational value."
  }
];

export default function TechnicalLeadership() {
  const [activePillarId, setActivePillarId] = useState<string>("deterministic");
  const pillar = PILLARS.find((p) => p.id === activePillarId) || PILLARS[0];
  const IconComponent = pillar.icon;

  return (
    <section id="engineering-philosophy" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Module Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-850 text-xs font-mono font-bold mb-4">
            <Compass className="w-3.5 h-3.5 text-slate-800 animate-pulse" /> TECHNICAL LEADERSHIP
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            Engineering Philosophy
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl text-base font-sans">
            Review the core engineering tenets that guide Mohammed Anas's approach to systems development.
          </p>
        </div>

        {/* Pillar Switcher Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left menu selector (4 Cols) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
              Philosophy Core Pillars
            </span>
            {PILLARS.map((p) => {
              const SelectedIcon = p.icon;
              return (
                <button
                  key={p.id}
                  id={`pillar-btn-${p.id}`}
                  onClick={() => setActivePillarId(p.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-4 ${
                    activePillarId === p.id
                      ? "bg-slate-900 border-slate-900 text-white shadow-md translate-x-1"
                      : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <SelectedIcon className={`w-5 h-5 shrink-0 ${
                      activePillarId === p.id ? "text-emerald-400 animate-pulse" : "text-slate-400"
                    }`} />
                    <span className="font-sans text-[13px] font-semibold tracking-tight block">
                      {p.title}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0" />
                </button>
              );
            })}
          </div>

          {/* Right Pillar InDepth Boardroom Sheet (8 Cols) */}
          <div className="lg:col-span-8 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg relative min-h-[500px]">
            
            <div className="space-y-6 select-text">
              
              {/* Pillar Title block */}
              <div className="border-b border-slate-200 pb-4">
                <span className="text-[9px] font-mono font-bold text-emerald-600 uppercase tracking-widest block">
                  TECHNICAL STANDARDS MANUAL // ANAS-PHIL-0{pillar.id.toUpperCase().charCodeAt(0)}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-1 font-sans flex items-center gap-2">
                  <IconComponent className="w-6 h-6 text-slate-800 shrink-0" />
                  {pillar.title}
                </h3>
              </div>

              {/* Editorial Quote card */}
              <div className="p-4 bg-white border-l-4 border-emerald-500 rounded-r-xl shadow-sm italic text-slate-705 text-xs font-serif leading-relaxed">
                "{pillar.quote}"
              </div>

              {/* Main Writeup Column */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider">// Core Strategy Assessment</span>
                <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                  {pillar.writeup}
                </p>
              </div>

              {/* Specifications Subdivisions details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-slate-200 pt-5 text-xs font-sans">
                <div className="space-y-1">
                  <span className="block text-[9px] font-bold text-slate-405 uppercase font-mono">Systems Tradeoffs</span>
                  <p className="text-slate-600 leading-relaxed text-xs">{pillar.tradeoffs}</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-[9px] font-bold text-slate-405 uppercase font-mono">Scalability Model</span>
                  <p className="text-slate-600 leading-relaxed text-xs">{pillar.scalability}</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-[9px] font-bold text-slate-405 uppercase font-mono">Production Readiness</span>
                  <p className="text-slate-600 leading-relaxed text-xs">{pillar.productionReady}</p>
                </div>
              </div>

            </div>

            {/* Bottom compliance checks stamp */}
            <div className="border-t border-slate-200 pt-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-slate-500 text-[10px] font-mono">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Philosophical standards aligned with enterprise SOC2 and HIPAA specifications.</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white font-mono text-[10px] font-bold tracking-tight shrink-0 shadow-sm">
                TENET STATUS: INTEGRAL
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
