import React, { useState, useEffect, useRef } from "react";
import { 
  Search, 
  Terminal, 
  Compass, 
  BookOpen, 
  Bookmark, 
  Printer, 
  Copy, 
  Cpu, 
  Navigation,
  Globe,
  HelpCircle,
  X,
  FileCheck
} from "lucide-react";

interface SearchResult {
  title: string;
  category: string;
  anchor: string;
  desc: string;
}

const SEARCHABLE_ITEMS: SearchResult[] = [
  { title: "Resilient AI Production Architectures", category: "Core Expertise", anchor: "#expertise", desc: "Enterprise capabilities, agentic and generative layouts." },
  { title: "Multi-Agent Research Platform", category: "Project Case", anchor: "#projects", desc: "LangGraph prompt-state coordinate cooperator." },
  { title: "Enterprise RAG System", category: "Project Case", anchor: "#projects", desc: "Low-overhead pgvector hybrid lookup tool." },
  { title: "AI Voice Receptionist", category: "Architecture", anchor: "#architecture", desc: "Real-time bi-directional cellular audio stream bridge." },
  { title: "System Design Interview Mode", category: "Engineering Deep Dive", anchor: "#system-design", desc: "Staff-level design interview blueprints, schema codes." },
  { title: "Architecture Decision Records (ADR)", category: "Engineering Logs & Tradeoffs", anchor: "#adr-hub", desc: "FastAPI vs Django, ChromaDB, LangGraph selections." },
  { title: "Building Production RAG Systems", category: "Whitepaper Insights", anchor: "#insights", desc: "Sliding token layout parsing algorithms." },
  { title: "Interactive Skills Graph", category: "Technology Topology", anchor: "#skills-graph", desc: "Coordinate linked map tracing core competencies." },
  { title: "Recruiter Analytics Talent Brief", category: "Talent Dashboard", anchor: "#recruiter-hub", desc: "Vetted certifications, education summary, brief profile." }
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("portfolio_bookmarks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [scrollProgress, setScrollProgress] = useState(0);

  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Calculate Reading progress scroll bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.pageYOffset / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Listen for shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle Command Palette: Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      
      // Close modal on Escape
      if (e.key === "Escape") {
        setIsOpen(false);
      }

      // Quick navigation shortcuts
      if (e.altKey && e.key === "p") {
        e.preventDefault();
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      }
      if (e.altKey && e.key === "a") {
        e.preventDefault();
        document.getElementById("architecture")?.scrollIntoView({ behavior: "smooth" });
      }
      if (e.altKey && e.key === "s") {
        e.preventDefault();
        document.getElementById("system-design")?.scrollIntoView({ behavior: "smooth" });
      }
      if (e.altKey && e.key === "r") {
        e.preventDefault();
        document.getElementById("recruiter-hub")?.scrollIntoView({ behavior: "smooth" });
      }
      if (e.altKey && e.key === "i") {
        e.preventDefault();
        document.getElementById("insights")?.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Focus input when palette opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleToggleBookmark = (itemTitle: string) => {
    setBookmarks(prev => {
      const idx = prev.indexOf(itemTitle);
      let updated;
      if (idx > -1) {
        updated = prev.filter(t => t !== itemTitle);
      } else {
        updated = [...prev, itemTitle];
      }
      localStorage.setItem("portfolio_bookmarks", JSON.stringify(updated));
      return updated;
    });
  };

  const handleCommandClick = (anchor: string) => {
    setIsOpen(false);
    const elem = document.querySelector(anchor);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredItems = searchQuery.trim() === "" 
    ? SEARCHABLE_ITEMS 
    : SEARCHABLE_ITEMS.filter(it => 
        it.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        it.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        it.desc.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <>
      {/* Scroll Reading Progress Ceiling Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-emerald-500 z-50 transition-all duration-100 ease-out" 
        style={{ width: `${scrollProgress}%` }}
        title="Page scroll progress"
      />

      {/* Floating Utilities Launcher Bar in Bottom Corner */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2 items-end">
        
        {/* Bookmarked Ledger items list */}
        {bookmarks.length > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 w-56 text-white shadow-xl max-h-40 overflow-y-auto mb-1">
            <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-widest block mb-1.5 flex items-center gap-1">
              <Bookmark className="w-3 h-3 text-emerald-400 fill-emerald-400" /> Bookmarked Briefs ({bookmarks.length})
            </span>
            <div className="space-y-1">
              {bookmarks.map((b) => (
                <div key={b} className="flex items-center justify-between gap-1.5 border-b border-slate-800 pb-1">
                  <span className="text-[10px] font-mono truncate text-slate-300">{b}</span>
                  <button 
                    onClick={() => handleToggleBookmark(b)}
                    className="text-slate-400 hover:text-emerald-400 text-[10px] font-bold"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Toggle Launcher button */}
        <div className="flex gap-2">
          {/* Quick Command Launcher button */}
          <button
            onClick={() => setIsOpen(true)}
            id="cmd-palette-launcher"
            className="flex items-center gap-2 px-3 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-mono text-xs rounded-lg shadow-lg hover:shadow-xl transition-all"
          >
            <Search className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline font-bold">CMD/CTRL + K</span>
          </button>
        </div>
      </div>

      {/* Command Palette Overlay Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-start justify-center pt-24 px-4 select-none">
          <div 
            ref={modalRef}
            className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Input Search layer */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-950">
              <div className="flex items-center gap-2 flex-1">
                <Search className="w-5 h-5 text-emerald-400 shrink-0" />
                <input
                  ref={inputRef}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Query system files, architectures, or writing logs..."
                  className="bg-transparent border-none text-white text-sm focus:outline-none focus:ring-0 w-full placeholder:text-slate-500"
                />
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 text-slate-405 hover:text-white rounded hover:bg-slate-800 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* In-palette shortcut instructions bar */}
            <div className="px-4 py-2 bg-slate-950 border-b border-slate-855 text-[9.5px] font-mono text-slate-450 uppercase flex justify-between flex-wrap gap-x-4">
              <span>Shortcut: Alt+P [Projects]</span>
              <span>Alt+A [Arch]</span>
              <span>Alt+S [Sys Design]</span>
              <span>Alt+R [Recruiter]</span>
            </div>

            {/* List entries */}
            <div className="flex-1 max-h-96 overflow-y-auto p-2 space-y-1">
              {filteredItems.length === 0 ? (
                <div className="p-4 text-center text-slate-500 text-xs font-mono">// Search parameters missed. File not indexed.</div>
              ) : (
                filteredItems.map((item, idx) => {
                  const isBookmarked = bookmarks.includes(item.title);
                  return (
                    <div 
                      key={idx}
                      className="p-3 hover:bg-slate-850/85 rounded-lg flex items-center justify-between gap-3 group cursor-pointer transition-colors"
                      onClick={() => handleCommandClick(item.anchor)}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono text-emerald-400 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 font-bold uppercase tracking-wider">
                            {item.category}
                          </span>
                          <span className="text-xs font-mono font-bold text-white group-hover:text-emerald-300 transition-colors">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-sans mt-1 line-clamp-1 leading-normal font-medium">{item.desc}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {/* Bookmark Button inside palette */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleBookmark(item.title);
                          }}
                          className={`p-1 rounded bg-slate-950 border border-slate-800 hover:border-slate-400 text-slate-400 group-hover:text-white transition-all`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "text-emerald-400 fill-emerald-400" : ""}`} />
                        </button>
                        
                        <span className="text-[9px] font-mono text-slate-500 group-hover:text-emerald-400 font-semibold uppercase">GO ↵</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
