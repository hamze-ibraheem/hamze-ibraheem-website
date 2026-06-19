import { personalInfo } from "../data/portfolio";
import { Github, Linkedin, ExternalLink, Code2, Presentation, Briefcase, Globe, GraduationCap, UserCircle2 } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-border-hover pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-text-strong mb-6 tracking-tight">Hamza Ibrahim</h3>
            <p className="text-text-muted leading-relaxed max-w-sm mb-8 text-sm">
              Senior Mobile Developer & Founder focusing on clean architecture, robust scalable systems, and exceptional user experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={personalInfo.socialLinks.linkedin} title="LinkedIn" className="w-10 h-10 rounded border border-border-hover bg-bg-card flex items-center justify-center text-text-muted hover:text-text-strong hover:border-blue-500/50 hover:bg-blue-600/10 transition-all">
                <Linkedin size={18} />
              </a>
              <a href={personalInfo.socialLinks.github} title="GitHub" className="w-10 h-10 rounded border border-border-hover bg-bg-card flex items-center justify-center text-text-muted hover:text-text-strong hover:border-white/30 hover:bg-white/5 transition-all">
                <Github size={18} />
              </a>
              <a href={personalInfo.socialLinks.hackerrank} title="HackerRank" className="w-10 h-10 rounded border border-border-hover bg-bg-card flex items-center justify-center text-text-muted hover:text-text-strong hover:border-[#00EA64]/50 hover:bg-[#00EA64]/10 transition-all">
                <Code2 size={18} />
              </a>
              <a href={personalInfo.socialLinks.upwork} title="Upwork" className="w-10 h-10 rounded border border-border-hover bg-bg-card flex items-center justify-center text-text-muted hover:text-text-strong hover:border-[#14A800]/50 hover:bg-[#14A800]/10 transition-all">
                <Briefcase size={18} />
              </a>
              <a href={personalInfo.socialLinks.mostaql} title="Mostaql" className="w-10 h-10 rounded border border-border-hover bg-bg-card flex items-center justify-center text-text-muted hover:text-text-strong hover:border-blue-400/50 hover:bg-blue-600/10 transition-all">
                <Globe size={18} />
              </a>
              <a href={personalInfo.socialLinks.udemy} title="Udemy" className="w-10 h-10 rounded border border-border-hover bg-bg-card flex items-center justify-center text-text-muted hover:text-text-strong hover:border-purple-400/50 hover:bg-purple-600/10 transition-all">
                <GraduationCap size={18} />
              </a>
              <a href={personalInfo.socialLinks.portfolioSlides} title="Portfolio Slides" className="w-10 h-10 rounded border border-border-hover bg-bg-card flex items-center justify-center text-text-muted hover:text-text-strong hover:border-yellow-400/50 hover:bg-yellow-600/10 transition-all">
                <Presentation size={18} />
              </a>
              <a href={personalInfo.socialLinks.w3profile} title="W3Profile" className="w-10 h-10 rounded border border-border-hover bg-bg-card flex items-center justify-center text-text-muted hover:text-text-strong hover:border-green-400/50 hover:bg-green-600/10 transition-all">
                <UserCircle2 size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-sm font-medium text-text-secondary hover:text-blue-400 transition-colors">About</a></li>
              <li><a href="#experience" className="text-sm font-medium text-text-secondary hover:text-blue-400 transition-colors">Experience</a></li>
              <li><a href="#projects" className="text-sm font-medium text-text-secondary hover:text-blue-400 transition-colors">Projects</a></li>
              <li><a href="#contact" className="text-sm font-medium text-text-secondary hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-6">Business</h4>
            <ul className="space-y-4">
              <li>
                <a href={personalInfo.socialLinks.website} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary hover:text-text-strong transition-colors flex items-center gap-2 group">
                  Task Foundation LLC
                  <ExternalLink size={14} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
                </a>
              </li>
              <li className="text-slate-500 text-xs leading-relaxed italic">
                Providing top-notch SaaS solutions and premium development services globally.
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-border-app flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500">
          <p>© {currentYear} Hamza Ibrahim Ahmad Alsarsour. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            Remote (Global) | Amman, Jordan
          </p>
        </div>
      </div>
    </footer>
  );
}
