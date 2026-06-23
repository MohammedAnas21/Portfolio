import React, { useState } from "react";
import { 
  Network, 
  Cpu, 
  ArrowRight, 
  Database, 
  CheckCircle, 
  Layers, 
  Settings, 
  ShieldCheck, 
  Workflow, 
  Boxes,
  HelpCircle
} from "lucide-react";

interface SkillNode {
  id: string;
  label: string;
  category: string;
  description: string;
  projects: string[];
  tools: string[];
  experience: string;
  useCases: string[];
  coordinates: { cx: number; cy: number };
}

const SKILL_NODES: SkillNode[] = [
  {
    id: "ai-engineering",
    label: "AI Engineering",
    category: "Core Engine",
    description: "Orchestration of high-performance LLM states, sliding context retrieval architectures, and deterministic processing topologies.",
    projects: ["Multi-Agent Research Platform", "Enterprise RAG System", "AI Voice Receptionist"],
    tools: ["LangGraph", "ChromaDB", "FastAPI", "Gemini", "Claude"],
    experience: "Development of production multi-agent chains, hybrid similarity parsing, and sub-second telephone voice queues.",
    useCases: ["Corporate market research auto-compilation", "Automating compliance risk audits", "Real-time ticket answering"],
    coordinates: { cx: 400, cy: 180 }
  },
  {
    id: "gen-ai",
    label: "Generative AI",
    category: "Generative Layer",
    description: "Mapping of system states onto structuring prompts, securing deterministic XML outputs, and handling token streaming contexts.",
    projects: ["Multi-Agent Research Platform", "Knowledge Assistant"],
    tools: ["Instructor", "Pydantic", "OpenAI APIs", "Google GenAI SDK"],
    experience: "Designing layout parsing systems extracting tabular records from unstructured PDF formats with zero schemas leakage.",
    useCases: ["Form parsing", "Structural diagnostic tracing", "Contract synthesis"],
    coordinates: { cx: 200, cy: 90 }
  },
  {
    id: "agentic-ai",
    label: "Agentic AI",
    category: "Autonomous Logic",
    description: "Definition of cyclic, self-correcting prompt state-machines equipped with step fallback pathways.",
    projects: ["Agentic Workflow Engine", "Multi-Agent Research Platform"],
    tools: ["LangGraph", "Python Asyncio", "Pydantic State serialization"],
    experience: "Asynchronous task orchestration, thread concurrency locking, and manual HITL check intercepts.",
    useCases: ["Recursive workflow automation", "Self-repairing code validators", "Multi-actor debate simulations"],
    coordinates: { cx: 600, cy: 90 }
  },
  {
    id: "rag",
    label: "RAG Systems",
    category: "Retrieval Systems",
    description: "Hybrid keyword and dense vector retrieval, cross-encoder document re-ranking, and dynamic document access controls constraints.",
    projects: ["Enterprise RAG System", "Knowledge Assistant"],
    tools: ["Pgvector", "ChromaDB", "Cross-Encoders", "BM25 Hybrid indexing"],
    experience: "Multi-tenant context extraction pipeline, reducing hallucination vectors by matching exact footnotes database citations.",
    useCases: ["Corporate document QA", "SOP verification tools", "Customer support grounding"],
    coordinates: { cx: 200, cy: 270 }
  },
  {
    id: "llms",
    label: "LLMs Scaling",
    category: "Generative Layer",
    description: "Managing API rate structures, semantic caching filters, context compressions, and multi-model routing protocols.",
    projects: ["Enterprise RAG System", "Multi-Agent Research Platform"],
    tools: ["Gemini 1.5 Pro/2.5 Flash", "Claude 3.5 Sonnet", "GPT-4o-mini", "Semantic Cache models"],
    experience: "Constructing routing policies directed simple entries to lightweight models to save 40%+ token billing costs.",
    useCases: ["Model orchestration", "Token utilization reduction", "Low-latency context splits"],
    coordinates: { cx: 600, cy: 270 }
  },
  {
    id: "fastapi",
    label: "FastAPI",
    category: "Interfaces & Gateways",
    description: "High-performance Python ASGI backend service development, native asyncio scheduling, and streaming response delivery.",
    projects: ["AI Voice Receptionist", "Enterprise RAG System"],
    tools: ["Uvicorn", "Anyio", "SSE standard streaming APIs", "Pydantic validation"],
    experience: "REST pipelines processing base64 audio frames with zero-jitter websocket transfers.",
    useCases: ["JSON payload validation", "Websocket data streams", "Model output proxy interfaces"],
    coordinates: { cx: 120, cy: 180 }
  },
  {
    id: "python",
    label: "Python Core",
    category: "Languages",
    description: "Advanced Python development, multi-thread scheduling optimization, standard script packaging, and computational libraries execution.",
    projects: ["Data Science solutions at Rubixe", "EduTech automations", "Pawar Infotech vision tracking"],
    tools: ["NumPy", "Pandas", "Scikit-Learn", "Git", "Pipenv"],
    experience: "Developing clean, object-oriented operational utilities, batch preprocessing files, and automated unit testing modules.",
    useCases: ["Exploratory data analysis (EDA)", "Mathematical matrix computations", "System task workers"],
    coordinates: { cx: 240, cy: 180 }
  },
  {
    id: "docker",
    label: "Docker",
    category: "MLOps & Systems",
    description: "Packaging complex Python dependencies, OS compilation utilities, and libraries into slim, multi-stage runtime containers.",
    projects: ["Rooman DevOps CI/CD", "Pawar Infotech Model Packaging"],
    tools: ["Alpine Linux images", "Multi-stage builders", "Compose networks"],
    experience: "Standardizing development and live servers packages, achieving perfect running consistency and zero environment drift errors.",
    useCases: ["Model environments sandboxing", "Isolated workflow runs", "Local dev configurations mirroring"],
    coordinates: { cx: 680, cy: 180 }
  },
  {
    id: "kubernetes",
    label: "Kubernetes",
    category: "MLOps & Systems",
    description: "Container orchestration across high-availability clusters, automated scale targets based on queues backlog metrics, and rolling updates.",
    projects: ["AI DevOps Intern at Rooman Technologies", "AI Automation scaling"],
    tools: ["GKE GCloud", "Helm", "HPA Scalers", "Ingress Controllers"],
    experience: "Configuring auto-scaling workers pools connected to queue backlogs, protecting live pods from traffic surges.",
    useCases: ["Dynamic microservices scaling", "Self-healing pod deployment", "Cluster load balance routing"],
    coordinates: { cx: 560, cy: 180 }
  },
  {
    id: "datascience",
    label: "Data Science",
    category: "Languages",
    description: "Exploratory statistics, feature engineering matrices, predictive algorithms, and interactive dashboards compiles.",
    projects: ["Rubixe Data Science Intern", "3Skill Data Analyst Intern"],
    tools: ["SciPy", "Matplotlib", "Seaborn", "PowerBI", "SQL queries"],
    experience: "Applied machine learning pipelines on real datasets to detect trends and output diagnostic metrics dashboards.",
    useCases: ["Business opportunity insights", "Feature dimensional pruning", "Custom model classification"],
    coordinates: { cx: 400, cy: 40 }
  },
  {
    id: "mlops",
    label: "MLOps",
    category: "MLOps & Systems",
    description: "CI/CD automated release chains, server health monitoring telemetry, Prometheus metric collectors logging, and Grafana tracking boards.",
    projects: ["Rooman Technologies AI pipelines", "Enterprise RAG Audit logs"],
    tools: ["Prometheus", "Grafana", "GitHub Actions", "RabbitMQ Engine"],
    experience: "Installing alert logs capturing prompt drift variances, database pool fatigue, and gateway timeouts metrics.",
    useCases: ["Continuous deployments monitoring", "Prompt drift tracking alerts", "System load analysis metrics"],
    coordinates: { cx: 400, cy: 320 }
  }
];

export default function SkillsGraph() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("ai-engineering");

  const activeNode = SKILL_NODES.find((n) => n.id === selectedNodeId) || SKILL_NODES[0];

  return (
    <section id="skills-graph" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-800 text-xs font-mono font-bold mb-4">
            <Network className="w-3.5 h-3.5 text-emerald-600 animate-pulse" /> NETWORK TOPOLOGY DISCIPLINE GRAPH
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            Interactive Skills Graph
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl text-base font-sans">
            Replace static lists with our interactive visual skill map. Explore linked nodes to trace technical depth, utilized toolsets, and implemented use cases.
          </p>
        </div>

        {/* Visual Map Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Interactive Network Canvas (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col border border-slate-200 rounded-xl bg-slate-950 overflow-hidden relative shadow-sm h-[480px]">
            
            {/* Legend Overlay */}
            <div className="absolute top-4 left-4 z-10 bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 backdrop-blur">
              <h4 className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">LEGEND DISCIPLINE CODES</h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-350">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" /> Core Engine
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-350">
                  <span className="w-2 h-2 rounded-full bg-blue-500" /> Generative / AI
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-350">
                  <span className="w-2 h-2 rounded-full bg-fuchsia-500" /> MLOps / Systems
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-350">
                  <span className="w-2 h-2 rounded-full bg-violet-500" /> Core Languages
                </div>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 backdrop-blur pointer-events-none">
              <span className="text-[8px] font-mono text-emerald-400 font-bold block">// TELEMETRY PROTOCOL</span>
              <p className="text-[10px] text-slate-450 mt-0.5 font-sans">
                Click any active network node to expand parameters, associated deployments, toolsets, and corporate use cases.
              </p>
            </div>

            {/* SVG Network Canvas */}
            <div className="flex-1 flex items-center justify-center p-4 select-none">
              <svg viewBox="0 0 800 360" className="w-full h-full">
                {/* Micro dots base grid */}
                <defs>
                  <pattern id="graph-dot" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.2" fill="#475569" opacity="0.45" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#graph-dot)" />

                {/* Connection lines back to central node */}
                <g className="links text-slate-700">
                  {SKILL_NODES.map((node) => {
                    if (node.id === "ai-engineering") return null;
                    const coreNode = SKILL_NODES.find(n => n.id === "ai-engineering")!;
                    return (
                      <line
                        key={`link-${node.id}`}
                        x1={coreNode.coordinates.cx}
                        y1={coreNode.coordinates.cy}
                        x2={node.coordinates.cx}
                        y2={node.coordinates.cy}
                        stroke={selectedNodeId === node.id ? "#10b981" : "#4b5563"}
                        strokeWidth={selectedNodeId === node.id ? "2.5" : "1.2"}
                        strokeDasharray={selectedNodeId === node.id ? "0" : "4 4"}
                        strokeOpacity={selectedNodeId === node.id ? "0.8" : "0.45"}
                        className="transition-all duration-300"
                      />
                    );
                  })}
                </g>

                {/* Draw Nodes */}
                {SKILL_NODES.map((node) => {
                  const isSelected = selectedNodeId === node.id;
                  const isCentral = node.id === "ai-engineering";
                  
                  const nodeColor = 
                    isCentral
                      ? "#10b981" // Emerald
                      : node.category.includes("Generative") || node.id === "rag" || node.id === "agentic-ai"
                      ? "#3b25f0" // Blue
                      : node.category.includes("MLOps")
                      ? "#d946ef" // Fuchsia
                      : "#8b5cf6"; // Violet

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.coordinates.cx}, ${node.coordinates.cy})`}
                      onClick={() => setSelectedNodeId(node.id)}
                      className="cursor-pointer group"
                    >
                      {/* Interactive click zone expansion circle */}
                      <circle
                        r={isSelected ? "34" : isCentral ? "28" : "22"}
                        fill="none"
                        stroke={nodeColor}
                        strokeWidth={isSelected ? "3.5" : "1"}
                        className={`transition-all duration-350 ${
                          isSelected ? "filter drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "group-hover:stroke-slate-350"
                        }`}
                      />
                      {/* Deep backdrop matching theme */}
                      <circle
                        r={isCentral ? "22" : "16"}
                        fill={isSelected ? "#091c15" : "#0f172a"}
                        className="transition-all duration-200"
                      />
                      {/* Node circle center tag dot */}
                      <circle
                        r="5"
                        fill={nodeColor}
                      />
                      {/* Label Text */}
                      <text
                        y={isCentral ? "38" : "32"}
                        textAnchor="middle"
                        fill={isSelected ? "#ffffff" : "#cbd5e1"}
                        fontSize={isCentral ? "10.5" : "9"}
                        fontWeight="700"
                        fontFamily="monospace"
                        className="transition-all group-hover:fill-white"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

          </div>

          {/* Vetting Detail Pane (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-slate-200 rounded-xl bg-slate-50 p-6 shadow-sm">
            
            <div className="space-y-5">
              <div className="border-b border-slate-200 pb-3">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  DISCIPLINE PARAMETERS EXPANSION
                </span>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  <Workflow className="w-4.5 h-4.5 text-slate-800" />
                  {activeNode.label}
                </h3>
                <span className="inline-block mt-1 bg-slate-200 text-slate-800 text-[9.5px] font-mono font-extrabold px-2 py-0.5 rounded uppercase">
                  Category: {activeNode.category}
                </span>
              </div>

              {/* Specs parameters lists */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1">Discipline Capability Narrative</h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                    {activeNode.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-2">Utilized Software Toolset</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeNode.tools.map((t) => (
                      <span key={t} className="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-mono text-slate-700 font-bold shadow-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1.5 flex items-center gap-1">
                     Experience Vector (Internships context)
                  </h4>
                  <p className="text-xs text-slate-650 leading-relaxed font-sans italic">
                    "{activeNode.experience}"
                  </p>
                </div>

                <div>
                  <h4 className="text-[9px] font-mono font-bold uppercase text-emerald-800 tracking-wider mb-2">Active Implemented Use Cases</h4>
                  <ul className="space-y-1.5">
                    {activeNode.useCases.map((uc, i) => (
                      <li key={i} className="text-xs text-slate-700 font-medium font-sans flex items-start gap-1.5">
                        <span className="text-emerald-500 font-bold shrink-0">✓</span>
                        <span>{uc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Link back to relevant active projects */}
            <div className="pt-4 border-t border-slate-200 mt-6 bg-white p-4 rounded-lg border border-slate-150">
              <span className="text-[9px] font-mono font-bold text-slate-405 uppercase tracking-widest block mb-1">
                Linked Associated Project Cases
              </span>
              <div className="flex flex-col gap-1.5 mt-1.5">
                {activeNode.projects.map((proj) => (
                  <a
                    key={proj}
                    href="#projects"
                    className="text-xs font-sans font-bold text-slate-900 hover:text-emerald-600 flex items-center gap-1.5 group transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-slate-450 group-hover:translate-x-0.5 transition-transform" />
                    <span>{proj}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
