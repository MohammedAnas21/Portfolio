import { Briefcase, Calendar, Award, ExternalLink, ShieldCheck } from "lucide-react";
import { EXPERIENCES, CERTIFICATIONS } from "../data/portfolioData";

export default function ExperiencesSection() {
  return (
    <section id="experience" className="py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-200 text-slate-800 text-xs font-mono font-bold mb-4">
            <Briefcase className="w-3.5 h-3.5" /> CAN THIS ENGINEER DELIVER IN INTELLECTUAL ENVIRONMENTS?
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            Rigorous Timeline of Professional Production Delivery
          </h2>
          <p className="mt-3 text-sm text-slate-500 font-sans max-w-2xl text-left">
            Chronological records of key internship contributions, analytical data pre-processing pipelines, container deployments, and quantified enterprise value.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-slate-200 pl-6 space-y-12 ml-4">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative group">
              
              {/* Circle Indicator on line */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-slate-300 bg-slate-50 group-hover:border-slate-900 group-hover:bg-slate-900 transition-colors" />

              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                <div>
                  <h3 className="text-lg font-sans font-semibold text-slate-900 leading-tight">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-sans font-medium text-slate-900 mt-0.5">
                    {exp.company} <span className="text-slate-400 font-normal">| {exp.location}</span>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500 bg-white border border-slate-200 rounded px-2.5 py-1 w-fit">
                  <Calendar className="w-3.5 h-3.5" /> {exp.period}
                </div>
              </div>

              {/* Body Content */}
              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-5">
                
                {/* Responsibilities */}
                <div>
                  <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-2">Core Responsibilities</h4>
                  <ul className="space-y-2 text-xs text-slate-705 leading-relaxed font-sans">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex gap-2 items-start">
                        <span className="text-slate-900 font-semibold">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievements */}
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-2">Achievements and Solutions</h4>
                  <ul className="space-y-2 text-xs text-slate-800 leading-relaxed font-sans font-medium">
                    {exp.achievements.map((ach, idx) => (
                      <li key={idx} className="flex gap-2 items-start">
                        <span className="text-emerald-700 font-bold">✓</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Business Outcomes */}
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="text-[10px] font-mono font-bold uppercase text-emerald-800 tracking-wider mb-2">Quantifiable Business Outcomes</h4>
                  <ul className="space-y-2 text-xs text-emerald-850 leading-relaxed font-sans">
                    {exp.businessOutcomes.map((out, idx) => (
                      <li key={idx} className="flex gap-2 items-start font-medium text-emerald-800 bg-emerald-50 rounded px-3 py-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack pills */}
                <div className="pt-3 border-t border-slate-100">
                  <h4 className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider mb-1.5">Stack Deployed</h4>
                  <div className="flex flex-wrap gap-1">
                    {exp.technologies.map((t) => (
                      <span key={t} className="px-2.5 py-0.5 bg-slate-100 border border-slate-200 text-[#334155] rounded text-[9px] font-mono font-semibold">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
