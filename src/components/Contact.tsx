import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-widest font-bold text-blue-500 mb-3">Connect</div>
            <h2 className="text-3xl md:text-5xl font-bold text-text-strong mb-6 tracking-tight">Get In Touch</h2>
            <p className="text-lg text-text-muted mb-10 leading-relaxed">
              Whether you have a mobile app idea, need architectural guidance, or are looking for a senior developer for your team, I'd love to hear from you.
            </p>

            <div className="space-y-6">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-5 p-5 rounded-xl border border-border-app bg-bg-card hover:bg-bg-card-hover hover:border-border-hover transition-all group">
                <div className="w-14 h-14 bg-black border border-border-hover text-text-secondary rounded-lg flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:text-blue-400 group-hover:border-blue-500/30 transition-all">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1">Email Me</h4>
                  <p className="font-bold text-slate-200">{personalInfo.email}</p>
                </div>
              </a>
              
              <a href={personalInfo.whatsapp.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 p-5 rounded-xl border border-emerald-500/30 bg-bg-card hover:bg-emerald-500/10 hover:border-emerald-400/60 transition-all group">
                <div className="w-14 h-14 bg-black border border-emerald-500/30 text-emerald-400 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:text-emerald-300 group-hover:border-emerald-400 transition-all">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-emerald-400 mb-1">WhatsApp — One Click</h4>
                  <p className="font-bold text-slate-200">{personalInfo.whatsapp.number}</p>
                </div>
              </a>

              <div className="flex items-center gap-5 p-5 rounded-xl border border-border-app bg-bg-card hover:bg-bg-card-hover hover:border-border-hover transition-all group">
                <div className="w-14 h-14 bg-black border border-border-hover text-text-secondary rounded-lg flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:text-blue-400 group-hover:border-blue-500/30 transition-all">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1">Location</h4>
                  <p className="font-bold text-slate-200">{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-bg-card rounded-2xl border border-border-app p-8 lg:p-10">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-3">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full px-4 py-3 bg-black border border-border-hover rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-600 text-text-strong text-sm"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-3">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-3 bg-black border border-border-hover rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-600 text-text-strong text-sm"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-3">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    className="w-full px-4 py-3 bg-black border border-border-hover rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-600 text-text-strong text-sm"
                    placeholder="Project Inquiry"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-3">Message</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full px-4 py-3 bg-black border border-border-hover rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-600 text-text-strong text-sm resize-none"
                    placeholder="Tell me about your project or opportunity..."
                  ></textarea>
                </div>
                
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-text-strong font-bold py-4 px-6 rounded transition-colors flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest mt-4">
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
