import React from "react";
import { motion } from "motion/react";
import { skills } from "../data/portfolio";
import { Code2, Smartphone, Database, Server } from "lucide-react";
import { GitHubActivity } from "./GitHubActivity";
import { HackerRankActivity } from "./HackerRankActivity";
import { UdemyActivity } from "./UdemyActivity";

export function Skills() {
  return (
    <section id="about" className="py-20 bg-bg-app border-y border-border-app">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong mb-4 tracking-tight">Core Competencies</h2>
          <p className="text-lg text-text-muted">
            A comprehensive toolkit built over 10+ years of solving complex engineering challenges and leading product development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <SkillCard 
            icon={<Smartphone className="text-blue-400" size={24}/>}
            title="Mobile Development"
            skills={["Flutter (Dart)", "Android (Kotlin/Java)", "iOS (Swift)", "Cross-platform"]}
            delay={0}
          />
          <SkillCard 
            icon={<Code2 className="text-blue-400" size={24}/>}
            title="Architecture"
            skills={["Clean Architecture", "MVVM / MVP / MVC", "SOLID Principles", "Design Patterns"]}
            delay={0.1}
          />
          <SkillCard 
            icon={<Server className="text-blue-400" size={24}/>}
            title="Backend & Services"
            skills={["Firebase / Supabase", "REST APIs", "Laravel", "Web Services"]}
            delay={0.2}
          />
          <SkillCard 
            icon={<Database className="text-blue-400" size={24}/>}
            title="Database & Tools"
            skills={["SQL / SQLite / MySQL", "Git / GitHub / Bitbucket", "Agile / Scrum / JIRA", "CI/CD"]}
            delay={0.3}
          />
        </div>

        <div className="bg-bg-card rounded-2xl p-8 border border-border-app">
          <h3 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-6 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
            Technical Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.tags.map((tag) => (
              <span 
                key={tag} 
                className="px-3 py-1.5 bg-white/5 border border-border-hover text-text-secondary rounded font-mono text-[11px] hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400 transition-colors cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <GitHubActivity />
        <HackerRankActivity />
        <UdemyActivity />
      </div>
    </section>
  );
}

function SkillCard({ icon, title, skills, delay }: { icon: React.ReactNode, title: string, skills: string[], delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      className="bg-bg-card p-6 rounded-2xl border border-border-app hover:border-blue-500/30 transition-all flex flex-col"
    >
      <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-sm uppercase tracking-widest font-bold text-text-strong mb-5">{title}</h3>
      <ul className="space-y-3 mt-auto">
        {skills.map((skill) => (
          <li key={skill} className="flex items-center gap-3 text-xs text-text-muted font-medium">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></div>
            {skill}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
