import { testimonials } from "../data/portfolio";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-bg-main relative overflow-hidden">
      <div className="absolute top-0 end-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 start-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] -z-0 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20 relative z-10">
          <div className="inline-block text-[10px] uppercase tracking-widest font-bold text-blue-500 mb-3 px-3 py-1 border border-blue-500/20 rounded bg-blue-500/10">Endorsements</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-text-strong">Professional Recommendations</h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            What colleagues and peers say about my work ethic, expertise, and collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-bg-card border border-border-hover rounded-2xl p-8 hover:border-white/20 transition-all flex flex-col h-full group relative">
              <Quote className="absolute top-8 end-8 text-text-strong/5 group-hover:text-blue-500/10 transition-colors" size={64} />
              <div className="mb-8 relative z-10 flex-grow">
                <p className="text-text-secondary leading-loose italic text-sm md:text-base">
                  "{testimonial.content}"
                </p>
              </div>
              <div className="mt-auto pt-6 border-t border-border-app flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-border-hover bg-black flex items-center justify-center text-lg font-bold text-text-secondary shadow-inner">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-text-strong text-sm uppercase tracking-wider">{testimonial.name}</h4>
                  <p className="text-[10px] text-blue-400 uppercase tracking-widest font-bold mt-1">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
