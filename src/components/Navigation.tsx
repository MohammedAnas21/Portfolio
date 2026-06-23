import { useState } from "react";
import { Menu, X, ArrowUpRight, CheckCircle, MapPin } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Identity & Status */}
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-sm bg-slate-900 text-white flex items-center justify-center font-mono font-bold text-sm tracking-tight">
              MA
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-sans font-bold tracking-tight text-slate-900 uppercase">
                {PROFILE.name}
              </span>
              <span className="text-[10px] font-mono text-slate-500 font-medium leading-none">
                {PROFILE.title}
              </span>
            </div>
          </a>

          {/* Availability Pillar - Shows Enterprise Ready Status */}
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[10px] font-mono font-semibold border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            ENTERPRISE CONTRACTS OPEN
          </span>
        </div>

        {/* Desktop Anchor Links */}
        <nav className="hidden xl:flex items-center gap-5">
          <a href="#expertise" className="text-[11px] font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase">
            Capabilities
          </a>
          <a href="#projects" className="text-[11px] font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase">
            Command Center
          </a>
          <a href="#architecture" className="text-[11px] font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase">
            Explorer
          </a>
          <a href="#system-design" className="text-[11px] font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase">
            Sys Design
          </a>
          <a href="#adr-hub" className="text-[11px] font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase">
            ADR Logs
          </a>
          <a href="#skills-graph" className="text-[11px] font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase">
            Skills Topology
          </a>
          <a href="#insights" className="text-[11px] font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase">
            Insights
          </a>
          <a href="#recruiter-hub" className="text-[11px] font-mono font-medium text-slate-650 hover:text-emerald-700 transition-colors font-bold uppercase">
            ★ Recruiter Hub
          </a>
        </nav>

        {/* Contact CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500">
            <MapPin className="w-3.5 h-3.5" /> Karnataka, India
          </div>
          <a
            href="#contact"
            className="px-3 py-1.5 rounded bg-slate-900 text-white font-mono text-[11px] font-medium tracking-tight hover:bg-slate-800 transition-all flex items-center gap-1 border border-slate-700 shadow-sm"
          >
            Inquire Now <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-slate-600 hover:text-slate-950 md:hidden"
          aria-label="Toggle menu"
          id="nav-menu-toggle"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white p-6 space-y-4 shadow-lg absolute top-16 left-0 w-full z-50">
          <nav className="flex flex-col gap-4">
            <a
              href="#expertise"
              onClick={() => setIsOpen(false)}
              className="text-xs font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase"
            >
              01. Capabilites
            </a>
            <a
              href="#projects"
              onClick={() => setIsOpen(false)}
              className="text-xs font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase"
            >
              02. Command Center
            </a>
            <a
              href="#architecture"
              onClick={() => setIsOpen(false)}
              className="text-xs font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase"
            >
              03. Arch Explorer
            </a>
            <a
              href="#system-design"
              onClick={() => setIsOpen(false)}
              className="text-xs font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase"
            >
              04. Sys Design
            </a>
            <a
              href="#adr-hub"
              onClick={() => setIsOpen(false)}
              className="text-xs font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase"
            >
              05. ADR Logs
            </a>
            <a
              href="#skills-graph"
              onClick={() => setIsOpen(false)}
              className="text-xs font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase"
            >
              06. Skills Topology
            </a>
            <a
              href="#insights"
              onClick={() => setIsOpen(false)}
              className="text-xs font-mono font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase"
            >
              07. Insights
            </a>
            <a
              href="#recruiter-hub"
              onClick={() => setIsOpen(false)}
              className="text-xs font-mono font-bold text-emerald-700 hover:text-emerald-900 transition-colors uppercase"
            >
              ★ 08. Recruiter Hub
            </a>
          </nav>
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500">
              <MapPin className="w-4 h-4" /> Karnataka, India
            </div>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-2 rounded bg-slate-900 text-white font-mono text-xs font-medium hover:bg-slate-800 transition-all block"
            >
              Inquire Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
