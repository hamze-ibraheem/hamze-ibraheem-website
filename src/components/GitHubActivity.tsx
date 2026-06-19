import { motion } from 'motion/react';
import { personalInfo } from '../data/portfolio';

export function GitHubActivity() {
  // Extract username from github link
  const githubUrlParts = personalInfo.socialLinks.github.split('/');
  const username = githubUrlParts[githubUrlParts.length - 1] || "hamze-ibraheem";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="mt-8 bg-bg-card rounded-2xl p-8 border border-border-app relative overflow-hidden"
    >
      <h3 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-6 flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-[#3fb950] shadow-[0_0_10px_rgba(63,185,80,0.5)]"></span>
        GitHub Activity
      </h3>
      
      <div className="flex flex-col xl:flex-row gap-6 justify-center items-center">
        {/* GitHub Stats Card */}
        <a href={personalInfo.socialLinks.github} target="_blank" rel="noopener noreferrer" className="block w-full max-w-[450px]">
          <img 
            src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=transparent&hide_border=true&title_color=3b82f6&text_color=94a3b8&icon_color=3b82f6`}
            alt={`${username}'s GitHub Stats`} 
            className="w-full opacity-90 hover:opacity-100 transition-opacity"
          />
        </a>

        {/* GitHub Top Languages */}
        <a href={personalInfo.socialLinks.github} target="_blank" rel="noopener noreferrer" className="block w-full max-w-[350px]">
          <img 
            src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=transparent&hide_border=true&title_color=3b82f6&text_color=94a3b8`}
            alt="Top Languages"
            className="w-full opacity-90 hover:opacity-100 transition-opacity"
          />
        </a>
      </div>
      
      {/* GitHub Contribution Graph */}
      <div className="mt-8 pt-8 border-t border-border-app">
        <h4 className="text-xs text-slate-500 font-medium mb-4 text-center">Contributions Graph</h4>
        <div className="w-full overflow-x-auto pb-2 flex justify-start md:justify-center">
          <img 
            src={`https://ghchart.rshah.org/3b82f6/${username}`} 
            alt="GitHub Contributions" 
            className="min-w-[700px] h-auto opacity-80 hover:opacity-100 transition-opacity invert-[.05]"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-4 justify-center md:hidden">
            <p className="text-xs text-slate-500">Scroll horizontally to view more</p>
        </div>
      </div>
    </motion.div>
  );
}
