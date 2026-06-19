import { motion } from 'motion/react';
import { personalInfo } from '../data/portfolio';
import { Terminal, Award, Code, Trophy } from 'lucide-react';

export function HackerRankActivity() {
  const hrUrlParts = personalInfo.socialLinks.hackerrank.split('/');
  const username = hrUrlParts[hrUrlParts.length - 1] || "hamze_85";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="mt-8 bg-bg-card rounded-2xl p-8 border border-border-app relative overflow-hidden"
    >
      <h3 className="text-[10px] uppercase tracking-widest text-[#00EA64] font-bold mb-6 flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-[#00EA64] shadow-[0_0_10px_rgba(0,234,100,0.5)]"></span>
        HackerRank Profile
      </h3>

      <div className="flex flex-col md:flex-row gap-8 items-center bg-bg-app rounded-xl p-6 border border-border-app">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-lg bg-[#00EA64]/10 border border-[#00EA64]/20 flex items-center justify-center text-[#00EA64]">
              <Terminal size={32} />
            </div>
            <div>
              <h4 className="text-text-strong font-bold text-xl">{username}</h4>
              <p className="text-text-muted text-sm">Competitive Programming & Algorithm Challenges</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-bg-card border border-border-app rounded-lg p-3 flex items-center gap-3">
              <Award className="text-[#00EA64]" size={20} />
              <div className="text-sm font-medium text-text-secondary">Problem Solving</div>
            </div>
            <div className="bg-bg-card border border-border-app rounded-lg p-3 flex items-center gap-3">
              <Code className="text-[#00EA64]" size={20} />
              <div className="text-sm font-medium text-text-secondary">Data Structures</div>
            </div>
            <div className="bg-bg-card border border-border-app rounded-lg p-3 flex items-center gap-3">
              <Trophy className="text-[#00EA64]" size={20} />
              <div className="text-sm font-medium text-text-secondary">Algorithms</div>
            </div>
          </div>

          <div className="mt-8">
            <a 
              href={personalInfo.socialLinks.hackerrank} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#00EA64]/10 text-[#00EA64] border border-[#00EA64]/20 hover:bg-[#00EA64] hover:text-[#111] transition-all rounded-full text-sm font-bold tracking-wide uppercase"
            >
              View Full Profile
            </a>
          </div>
        </div>

        <div className="flex-1 w-full flex justify-center items-center opacity-80 hover:opacity-100 transition-opacity">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-[150px] h-[150px] md:w-[200px] md:h-[200px]" fill="none">
             <rect width="100" height="100" rx="20" fill="#0EA5E9" fillOpacity="0.05" />
             <path d="M50 20 L80 80 L20 80 Z" stroke="#00EA64" strokeWidth="2" fill="#00EA64" fillOpacity="0.1" className="animate-pulse" />
             <circle cx="50" cy="50" r="10" fill="#00EA64" />
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="#00EA64" d="M30 50h40M40 40l10 10 10-10M50 50v20" />
           </svg>
        </div>
      </div>
    </motion.div>
  );
}
