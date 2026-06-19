import { motion } from 'motion/react';
import { Globe2, MapPin, Activity, Zap } from 'lucide-react';

export function GlobalMapGraphic() {
  const locations = [
    { name: "Amman, Jordan", type: "On-site Hub", x: 60, y: 35, delay: 0.2 },
    { name: "US-based", type: "Remote HQ", x: 22, y: 30, delay: 0.4 },
    { name: "Global Clients", type: "Remote Network", x: 45, y: 25, delay: 0.6 },
    { name: "Europe", type: "Collaboration", x: 50, y: 22, delay: 0.8 },
  ];

  return (
    <div className="relative w-full h-[300px] md:h-[400px] mt-16 rounded-3xl overflow-hidden bg-gradient-to-tr from-[#0a0a0a] to-[#111] border border-border-app group">
      {/* Background World Graphic Abstract */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="none" />
              <circle cx="2" cy="2" r="1.5" fill="#ffffff" opacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gridPattern)" />
        </svg>
      </div>

      <div className="absolute inset-0 bg-blue-500/5 mix-blend-screen mix-blend-overlay"></div>
      
      {/* Title */}
      <div className="absolute top-6 left-6 md:top-8 md:left-8 z-10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
          <Globe2 size={20} />
        </div>
        <div>
          <h4 className="text-text-strong font-bold text-lg leading-tight">Global Reach</h4>
          <p className="text-xs text-text-muted font-medium tracking-wide uppercase">Remote & On-site Excellence</p>
        </div>
      </div>

      {/* Map Nodes and Connections */}
      <div className="absolute inset-0 mt-12 md:mt-0">
        <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            {/* Animated dashed line style pattern */}
          </defs>

          {/* Connections (Curves) */}
          <motion.path 
            d="M 22% 30% Q 40% 15% 60% 35%" 
            fill="transparent" 
            stroke="url(#grad1)" 
            strokeWidth="2" 
            strokeDasharray="4 6"
            className="text-blue-500/30"
          />
          <motion.path 
            d="M 22% 30% Q 35% 20% 45% 25%" 
            fill="transparent" 
            stroke="url(#grad1)" 
            strokeWidth="1.5" 
            strokeDasharray="4 8"
            className="text-blue-500/20"
          />
          <motion.path 
            d="M 60% 35% Q 55% 25% 50% 22%" 
            fill="transparent" 
            stroke="url(#grad1)" 
            strokeWidth="1.5" 
            strokeDasharray="4 8"
            className="text-text-strong/10"
          />
           <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
             <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
             <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.1" />
           </linearGradient>
        </svg>

        {/* Pulsing Nodes */}
        {locations.map((loc, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: loc.delay }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
            style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
          >
            <div className="relative">
              {/* Pulse effect */}
              <motion.div 
                 animate={{ scale: [1, 2, 2.5], opacity: [0.5, 0.2, 0] }}
                 transition={{ repeat: Infinity, duration: 2, ease: "easeOut", delay: i * 0.5 }}
                 className="absolute inset-0 rounded-full bg-blue-500"
              ></motion.div>
              
              {/* Pin */}
              <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-blue-500 border-2 border-[#111] shadow-[0_0_15px_rgba(59,130,246,0.6)] relative z-10 flex items-center justify-center">
                 <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
              </div>
            </div>
            
            {/* Tooltip / Label */}
            <div className={`absolute top-full mt-2 w-max bg-bg-card/90 backdrop-blur-sm border border-border-hover rounded-lg px-3 py-2 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20`}>
              <div className="text-text-strong font-bold text-xs">{loc.name}</div>
              <div className="text-[10px] text-blue-400 mt-0.5">{loc.type}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Overlay styling elements */}
      <div className="absolute bottom-6 right-6 flex gap-3 opacity-60">
         <div className="flex items-center gap-2 text-[10px] text-text-muted uppercase tracking-wider font-bold">
            <Zap size={12} className="text-yellow-500" /> Continuous Delivery
         </div>
         <div className="hidden md:flex items-center gap-2 text-[10px] text-text-muted uppercase tracking-wider font-bold border-l border-border-hover pl-3">
            <Activity size={12} className="text-green-500" /> Active Globally
         </div>
      </div>
    </div>
  );
}
