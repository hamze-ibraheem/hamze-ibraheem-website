import { motion } from "motion/react";
import { projects } from "../data/portfolio";
import { ExternalLink, ExternalLinkIcon, Filter, ArrowUpDown } from "lucide-react";
import React, { useState, useMemo } from "react";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"Default" | "Year">("Default");

  // Extract unique categories (tags)
  const categories = useMemo(() => {
    const tags = new Set<string>(["All"]);
    projects.forEach(p => {
      if (p.tags) {
        p.tags.forEach((t: string) => tags.add(t));
      }
    });
    return Array.from(tags);
  }, []);

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    let result = [...projects];
    
    // Filter
    if (activeFilter !== "All") {
      result = result.filter(p => p.tags && p.tags.includes(activeFilter));
    }

    // Sort
    if (sortBy === "Year") {
      result.sort((a, b) => {
        const yearA = parseInt(a.duration?.match(/\d{4}/)?.[0] || "0");
        const yearB = parseInt(b.duration?.match(/\d{4}/)?.[0] || "0");
        return yearB - yearA;
      });
    }

    return result;
  }, [activeFilter, sortBy]);

  return (
    <section id="projects" className="py-24 bg-bg-app border-y border-border-app">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="text-[10px] uppercase tracking-widest font-bold text-blue-500 mb-3">Portfolio</div>
            <h2 className="text-3xl md:text-5xl font-bold text-text-strong mb-6 tracking-tight">Featured Projects</h2>
            <p className="text-lg text-text-muted leading-relaxed">
              A selection of mobile applications and platforms I've developed, focusing on performance, UX, and robust architectures.
            </p>
          </div>
          <a href="https://taskfoundation.net" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-secondary hover:text-text-strong transition-colors shrink-0 group">
            View Task Foundation <ExternalLinkIcon size={16} className="text-blue-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        {/* Filter & Sort Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 mb-10 border-t border-b border-border-app gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-text-secondary mr-2">
              <Filter size={16} />
              <span className="text-sm font-medium">Filter:</span>
            </div>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === category 
                    ? "bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]" 
                    : "bg-bg-card border border-border-hover text-text-secondary hover:text-text-strong hover:border-blue-500/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 text-text-secondary">
              <ArrowUpDown size={16} />
              <span className="text-sm font-medium">Sort by:</span>
            </div>
            <div className="flex bg-bg-card rounded-lg border border-border-hover overflow-hidden">
              <button 
                onClick={() => setSortBy("Default")}
                className={`px-4 py-2 text-xs font-bold uppercase transition-colors ${sortBy === "Default" ? "bg-white/10 text-text-strong" : "text-text-secondary hover:bg-white/5"}`}
              >
                Default
              </button>
              <div className="w-[1px] bg-border-hover"></div>
              <button 
                onClick={() => setSortBy("Year")}
                className={`px-4 py-2 text-xs font-bold uppercase transition-colors ${sortBy === "Year" ? "bg-white/10 text-text-strong" : "text-text-secondary hover:bg-white/5"}`}
              >
                Year
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="bg-bg-card rounded-2xl overflow-hidden border border-border-app hover:border-blue-500/30 transition-all duration-300 group flex flex-col h-full hover:shadow-2xl hover:shadow-blue-900/10"
            >
                {project.gallery ? (
                  <div className="relative h-56 w-full flex overflow-x-auto snap-x snap-mandatory scrollbar-hide border-b border-border-app">
                    {project.gallery.map((img: string, i: number) => (
                      <div key={i} className="min-w-full h-full relative snap-center shrink-0">
                        <img 
                          src={img} 
                          alt={`${project.name} screenshot ${i + 1}`} 
                          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                      </div>
                    ))}
                    <div className="absolute top-4 end-4 bg-black/60 backdrop-blur-md border border-border-hover px-3 py-1.5 rounded text-[10px] uppercase font-bold tracking-widest text-text-secondary z-10 pointer-events-none">
                      {project.duration?.split(' ')[2] || project.duration}
                    </div>
                  </div>
                ) : (
                  <div className="relative h-56 overflow-hidden bg-black/50 border-b border-border-app">
                    <img 
                      src={project.image} 
                      alt={project.name} 
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
                    
                    {/* Year/Duration badge floating on image */}
                    <div className="absolute top-4 end-4 bg-black/60 backdrop-blur-md border border-border-hover px-3 py-1.5 rounded text-[10px] uppercase font-bold tracking-widest text-text-secondary z-10 pointer-events-none">
                      {project.duration?.split(' ')[2] || project.duration}
                    </div>
                  </div>
                )}
                
                <div className="p-8 flex flex-col flex-grow">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-text-strong group-hover:text-blue-400 transition-colors">
                    {project.name}
                  </h3>
                </div>
                
                <p className="text-text-muted text-sm mb-8 flex-grow leading-relaxed">
                  {project.description}
                </p>
                
                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags?.map((tag: string) => (
                      <span key={tag} className="text-[10px] font-mono bg-white/5 border border-border-hover text-text-secondary px-2.5 py-1 rounded">
                        #{tag.replace(/\s+/g, '')}
                      </span>
                    ))}
                  </div>
                  
                  {project.links && project.links.length > 0 ? (
                    <div className="pt-5 border-t border-border-app flex flex-col gap-2">
                      {project.links.map((link: any, i: number) => (
                        <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between group/link">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 group-hover/link:text-blue-300 flex items-center gap-2 transition-colors">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span>
                            {link.label}
                          </span>
                          <ExternalLink size={14} className="text-slate-500 group-hover/link:text-text-main transition-colors" />
                        </a>
                      ))}
                    </div>
                  ) : project.liveString ? (
                    <div className="pt-5 border-t border-border-app flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
                        {project.liveString}
                      </span>
                      <ExternalLink size={16} className="text-slate-500 group-hover:text-text-strong transition-colors" />
                    </div>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
