import { motion } from "motion/react";
import { experience } from "../data/portfolio";
import { Calendar, MapPin } from "lucide-react";
import { GlobalMapGraphic } from "./GlobalMapGraphic";

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-bg-main">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong mb-4 tracking-tight">Professional Journey</h2>
          <p className="text-lg text-text-muted">
            Over a decade of experience building scalable applications and leading development teams.
          </p>
        </div>

        <div className="relative border-s border-border-hover ms-3 md:ms-6 space-y-12 pb-8">
          {experience.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative ps-8 md:ps-12 ${index > 1 ? 'opacity-70 hover:opacity-100 transition-opacity' : ''}`}
            >
              {/* Timeline dot */}
              <div className={`absolute w-3 h-3 rounded-full -start-[6px] top-1.5 shadow-[0_0_10px_rgba(59,130,246,0.5)] ${index === 0 ? 'bg-blue-500' : index === 1 ? 'bg-slate-400' : 'bg-slate-700'}`}></div>
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 mb-2">
                <h3 className="text-lg font-bold text-text-strong">{item.role}</h3>
                <span className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded">
                  <Calendar size={12} />
                  {item.duration}
                </span>
              </div>
              
              <div className="text-sm font-bold uppercase tracking-widest text-text-secondary mb-4 flex flex-wrap items-center gap-3">
                {item.company}
                {item.location && (
                  <>
                    <span className="hidden md:inline text-text-strong/20">|</span>
                    <span className="flex items-center gap-1 text-[10px] text-slate-500">
                      <MapPin size={12} />
                      {item.location}
                    </span>
                  </>
                )}
              </div>
              
              <p className="text-sm text-text-muted leading-relaxed max-w-3xl mb-5">
                {item.description}
              </p>
              
              {item.skills && (
                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span key={skill} className="text-[10px] font-mono border border-border-app bg-bg-card text-text-muted px-2.5 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlobalMapGraphic />
        </motion.div>
      </div>
    </section>
  );
}
