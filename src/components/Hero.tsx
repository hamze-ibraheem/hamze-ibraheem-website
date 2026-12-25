import { motion } from "motion/react";
import { ArrowRight, Download, MapPin, Building2, Users, Briefcase } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-tr from-[#050505] to-[#0d1117]">
      {/* Background decoration */}
      <div className="absolute top-[-10%] start-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-[-10%] end-[-10%] w-[40%] h-[40%] bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-card border border-blue-500/20 text-blue-400 text-[10px] uppercase tracking-widest font-bold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Available for new opportunities
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-text-strong leading-tight mb-6 tracking-tight">
                Hi, I'm {personalInfo.name.split(' ')[0]} <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
                  {personalInfo.title}
                </span>
              </h1>
              
              <p className="text-xl text-text-muted mb-8 max-w-2xl leading-relaxed">
                {personalInfo.summary}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a href="#projects" className="px-6 py-3 bg-blue-600 text-text-strong rounded-lg font-bold hover:bg-blue-500 transition-colors flex items-center gap-2 shadow-lg shadow-blue-900/20 text-xs uppercase tracking-widest">
                  View My Work
                  <ArrowRight size={18} />
                </a>
                <button onClick={(e) => { e.preventDefault(); import('../utils/generatePDF').then(m => m.generateCV()); }} className="px-6 py-3 bg-bg-card border border-border-hover text-text-secondary rounded-lg font-bold hover:bg-white/5 disabled:opacity-50 transition-colors flex items-center gap-2 text-xs uppercase tracking-widest cursor-pointer">
                  <Download size={18} />
                  Download CV
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-border-hover">
                <div>
                  <div className="text-2xl font-bold text-text-strong">{personalInfo.highlights.experience}</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Experience</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-text-strong">{personalInfo.highlights.linkedinFollowers}</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Followers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-text-strong">10+</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Projects Shipped</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center items-center py-12 lg:py-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-full overflow-hidden shadow-[0_0_80px_rgba(59,130,246,0.35)] hover:shadow-[0_0_100px_rgba(6,182,212,0.45)] transition-shadow duration-700 border-2 border-blue-400/40 w-72 h-72 lg:w-[400px] lg:h-[400px] bg-gradient-to-tr from-[#06122e] via-[#0c2754] to-[#0891b2] flex items-center justify-center ring-4 ring-blue-500/20"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.35),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(59,130,246,0.4),transparent_55%)] pointer-events-none z-10 mix-blend-screen"></div>
              <img 
                src="/profile.jpg" 
                alt="Hamza Ibrahim" 
                className="w-full h-full object-cover object-top contrast-110 saturate-110 brightness-105 mix-blend-luminosity opacity-95"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-blue-950/70 via-transparent to-cyan-500/15 pointer-events-none z-10"></div>
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_45px_rgba(6,18,46,0.85)] pointer-events-none z-10"></div>
            </motion.div>
            
            {/* Floating badge 1: Current role */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
               className="absolute start-1/2 -translate-x-1/2 -bottom-6 lg:-bottom-8 bg-bg-card/90 backdrop-blur-md p-4 lg:p-5 rounded-2xl shadow-2xl border border-border-hover hidden sm:block z-10"
            >
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 lg:w-12 lg:h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
                   <Briefcase size={20} />
                 </div>
                 <div>
                   <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Currently</p>
                   <p className="text-xs lg:text-sm font-bold text-text-strong whitespace-nowrap">Senior Dev @ Nextwo</p>
                 </div>
               </div>
            </motion.div>

            {/* Floating badge 2: Location */}
            <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
               className="absolute -start-2 lg:-start-6 bottom-1/4 bg-bg-card/90 backdrop-blur-md p-4 lg:p-5 rounded-2xl shadow-2xl border border-border-hover hidden sm:block z-10"
            >
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 lg:w-12 lg:h-12 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400">
                   <MapPin size={20} />
                 </div>
                 <div>
                   <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Location</p>
                   <p className="text-xs lg:text-sm font-bold text-text-strong whitespace-nowrap">{personalInfo.location.split('(')[0].trim()}</p>
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
