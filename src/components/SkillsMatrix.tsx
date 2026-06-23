import { useState } from "react";
import { Grid, Search, Filter } from "lucide-react";
import { SKILL_ITEMS } from "../data/portfolioData";

type CategoryFilter = "All" | "AI Engineering" | "Backend Engineering" | "Data Engineering" | "Cloud & DevOps" | "Data Science" | "Tools & Platforms";

const CATEGORIES: CategoryFilter[] = ["All", "AI Engineering", "Backend Engineering", "Data Engineering", "Cloud & DevOps", "Data Science", "Tools & Platforms"];

export default function SkillsMatrix() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSkills = SKILL_ITEMS.filter((skill) => {
    const matchesCategory = activeCategory === "All" || skill.category === activeCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-800 text-xs font-mono font-bold mb-4">
              <Grid className="w-3.5 h-3.5" /> CAN THIS COMPILER/ENGINEER DELIVER TECHNICALLY?
            </div>
            <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
              Verified Technical Competence Matrix
            </h2>
            <p className="mt-3 text-slate-500 font-sans text-sm max-w-xl">
              An exhaustive breakdown of engineering capabilities, programming models, database systems, MLOps orchestration stacks, and framework depths.
            </p>
          </div>

          {/* Search bar inside right */}
          <div className="w-full md:w-72 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. LangGraph)..."
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded text-xs focus:outline-none focus:border-slate-900 bg-slate-50 focus:bg-white transition-all font-sans"
            />
          </div>
        </div>

        {/* Tab filters */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-4 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded text-xs font-mono font-medium transition-all ${
                activeCategory === cat
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid matching skills */}
        {filteredSkills.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex flex-col justify-between hover:bg-white hover:border-slate-400 hover:shadow-xs transition-all duration-250 cursor-default"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-widest text-[9px]">
                      {skill.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-700">
                      {skill.proficiency}%
                    </span>
                  </div>
                  <h4 className="text-sm font-sans font-bold text-slate-900">
                    {skill.name}
                  </h4>
                </div>

                {/* Simulated proficiency bar index */}
                <div className="mt-4">
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-900 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center border border-dashed border-slate-200 rounded-lg text-slate-400 font-mono text-xs">
            No matching technical skills located in the active matrix query.
          </div>
        )}

      </div>
    </section>
  );
}
