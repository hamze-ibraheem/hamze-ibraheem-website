import { certifications, services } from "../data/portfolio";
import { Award, CheckCircle2 } from "lucide-react";

export function CertificationsServices() {
  return (
    <section id="certifications" className="py-24 bg-bg-app border-y border-border-app">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Certifications */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
                <Award size={24} />
              </div>
              <h2 className="text-3xl font-bold text-text-strong tracking-tight">Certifications</h2>
            </div>
            
            <div className="space-y-4">
              {certifications.slice(0, 8).map((cert, index) => (
                <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-xl border border-border-app bg-bg-card hover:border-blue-500/30 hover:bg-bg-card-hover transition-all group">
                  <div>
                    <h4 className="font-bold text-slate-200 group-hover:text-text-strong transition-colors">{cert.name}</h4>
                    <p className="text-[11px] uppercase tracking-widest text-slate-500 mt-2 font-bold">{cert.source}</p>
                  </div>
                  <div className="mt-4 sm:mt-0 text-[10px] uppercase font-bold tracking-widest text-text-muted bg-black border border-border-hover px-3 py-1.5 rounded w-fit">
                    {cert.date}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400">
                <CheckCircle2 size={24} />
              </div>
              <h2 className="text-3xl font-bold text-text-strong tracking-tight">Services Offered</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-center gap-4 p-5 rounded-xl border border-border-app bg-bg-card hover:bg-bg-card-hover hover:border-border-hover transition-all">
                  <div className="w-8 h-8 rounded border border-border-hover bg-black text-cyan-500 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="font-bold text-text-secondary text-sm uppercase tracking-wider">{service.name}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-gradient-to-br from-blue-900/40 to-[#111] rounded-2xl p-8 border border-blue-500/20 relative overflow-hidden">
               <div className="absolute top-0 end-0 w-48 h-48 bg-blue-500/10 rounded-full blur-[60px] pointer-events-none"></div>
               <div className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-3 relative z-10">Availability</div>
               <h3 className="text-2xl font-bold mb-4 text-text-strong relative z-10 tracking-tight">Looking for a custom solution?</h3>
               <p className="text-text-secondary mb-8 relative z-10 max-w-sm leading-relaxed text-sm">
                 I'm currently accepting new projects through Task Foundation LLC and open to remote full-time opportunities.
               </p>
               <a href="#contact" className="inline-flex py-3 px-6 bg-blue-600 text-text-strong rounded font-bold hover:bg-blue-500 transition-colors relative z-10 text-[10px] uppercase tracking-widest shadow-lg shadow-blue-900/20">
                 Let's Discuss
               </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
