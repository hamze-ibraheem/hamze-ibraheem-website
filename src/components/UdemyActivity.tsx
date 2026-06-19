import { motion } from 'motion/react';
import { personalInfo } from '../data/portfolio';
import { BookOpen, Award, PlayCircle, Star } from 'lucide-react';

export function UdemyActivity() {
  const username = personalInfo.socialLinks.udemy.split('/').filter(Boolean).pop() || "hamze-sarsour";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="mt-8 bg-bg-card rounded-2xl p-8 border border-border-app relative overflow-hidden"
    >
      <h3 className="text-[10px] uppercase tracking-widest text-purple-500 font-bold mb-6 flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
        Udemy Learning Profile
      </h3>

      <div className="flex flex-col md:flex-row gap-8 items-center bg-bg-app rounded-xl p-6 border border-border-hover">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500">
              <BookOpen size={32} />
            </div>
            <div>
              <h4 className="text-text-main font-bold text-xl">{username}</h4>
              <p className="text-text-muted text-sm">Continuous Learning & Upskilling</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-bg-card border border-border-app rounded-lg p-3 flex items-center gap-3">
              <PlayCircle className="text-purple-500" size={20} />
              <div className="text-sm font-medium text-text-secondary">Course Completion</div>
            </div>
            <div className="bg-bg-card border border-border-app rounded-lg p-3 flex items-center gap-3">
              <Award className="text-purple-500" size={20} />
              <div className="text-sm font-medium text-text-secondary">Certifications</div>
            </div>
            <div className="bg-bg-card border border-border-app rounded-lg p-3 flex items-center gap-3">
              <Star className="text-purple-500" size={20} />
              <div className="text-sm font-medium text-text-secondary">Top Ratings</div>
            </div>
          </div>

          <div className="mt-8">
            <a 
              href={personalInfo.socialLinks.udemy} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-purple-500/10 text-purple-500 border border-purple-500/20 hover:bg-purple-500 hover:text-white transition-all rounded-full text-sm font-bold tracking-wide uppercase"
            >
              View Learning Profile
            </a>
          </div>
        </div>

        <div className="flex-1 w-full flex justify-center items-center opacity-80 hover:opacity-100 transition-opacity">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-[150px] h-[150px] md:w-[200px] md:h-[200px]" fill="none">
             <rect width="100" height="100" rx="20" fill="#a855f7" fillOpacity="0.05" />
             <path d="M50 20 L80 40 L50 60 L20 40 Z" stroke="#a855f7" strokeWidth="2" fill="#a855f7" fillOpacity="0.1" className="animate-pulse" />
             <path d="M30 47 L30 70 L50 80 L70 70 L70 47" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
             <circle cx="50" cy="50" r="10" fill="#a855f7" />
           </svg>
        </div>
      </div>
    </motion.div>
  );
}
