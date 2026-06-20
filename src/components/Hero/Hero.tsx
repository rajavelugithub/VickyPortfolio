import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Code2, MousePointerClick } from 'lucide-react';

interface HeroProps {
  onScrollToExplore: () => void;
  onNavigateSection: (section: string) => void;
}

export default function Hero({ onScrollToExplore, onNavigateSection }: HeroProps) {
  return (
    <div className="relative w-full min-h-[96vh] md:min-h-screen flex items-center justify-center p-4 md:p-6 lg:p-8">
      {/* Premium rounded container - Framed transparent background overlay to let video play behind it */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-[88vh] md:h-[90vh] max-w-7xl rounded-[2rem] bg-black/20 border border-white/10 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col justify-between p-8 md:p-12 lg:p-16 backdrop-blur-[4px]"
      >
        {/* Subtle glow edge inside */}
        <div className="absolute inset-0 rounded-[2rem] border border-white/[0.04] pointer-events-none" />

        {/* 1. TOP HEADER (Navigation) */}
        <div className="flex items-center justify-between z-10">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-2xl font-bold tracking-tight text-white select-none cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Raja<span className="text-neutral-500">.</span>
          </motion.div>

          {/* Links */}
          <nav className="flex items-center gap-8 z-10">
            <button 
              onClick={() => onNavigateSection('projects')}
              className="text-sm font-medium text-neutral-400 hover:text-white transition-all duration-300 hover:translate-y-[-1px] cursor-pointer"
            >
              Projects
            </button>
            <button 
              onClick={() => onNavigateSection('skills')}
              className="text-sm font-medium text-neutral-400 hover:text-white transition-all duration-300 hover:translate-y-[-1px] cursor-pointer"
            >
              Skills
            </button>
          </nav>
        </div>

        {/* 2. BODY CONTENT (Split Left / Right Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center my-auto z-10">
          
          {/* LEFT SIDE (Reserved for Portrait Image - Intentionally Empty) */}
          <div className="hidden md:flex md:col-span-6 h-full flex-col justify-between min-h-[300px] relative">
            {/* Left side remains empty for black and white portrait, but has the bottom description */}
            <div className="flex-1" />
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="max-w-xs text-xs md:text-sm text-neutral-300 leading-relaxed font-sans"
            >
              Building scalable web applications, cloud solutions and AI-powered experiences that solve real world problems.
            </motion.div>
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div className="col-span-1 md:col-span-6 flex flex-col items-start md:items-end justify-center text-left md:text-right h-full">
            {/* Availability Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 border border-white/10 mb-6 self-start md:self-end"
            >
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>
              <span className="text-[10px] tracking-widest text-[#bbb] uppercase font-sans font-medium">
                LOOKING FOR OPPORTUNITIES
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-sans tracking-tight font-semibold text-white leading-tight mb-2"
            >
              Raja Velu
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-xl md:text-2xl text-neutral-300 font-sans tracking-tight font-medium mb-6"
            >
              Web Developer & <span className="text-white font-semibold">AI Enthusiast</span>
            </motion.p>

            {/* Right side Description */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-sm md:text-base text-neutral-400 leading-relaxed font-sans max-w-sm mb-8"
            >
              Building scalable web applications, cloud solutions that solve real world problems.
            </motion.p>

            {/* Social Links Block */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-neutral-400 font-sans border-t border-white/10 pt-6 w-full justify-start md:justify-end"
            >
              <a 
                href="https://github.com/rajavelugithub" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors duration-300 group"
              >
                <Github size={14} className="group-hover:scale-110 transition-transform duration-300" />
                GitHub
              </a>
              <span className="text-neutral-800 select-none">|</span>
              <a 
                href="https://www.linkedin.com/in/raja-velu-0b8992269" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors duration-300 group"
              >
                <Linkedin size={14} className="group-hover:scale-110 transition-transform duration-300" />
                LinkedIn
              </a>
              <span className="text-neutral-800 select-none">|</span>
              <a 
                href="https://leetcode.com/u/rajaveluleetcode/" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors duration-300 group"
              >
                <Code2 size={14} className="group-hover:scale-110 transition-transform duration-300" />
                LeetCode
              </a>
              <span className="text-neutral-800 select-none">|</span>
              <a 
                href="mailto:rajavelujansi@gmail.com"
                className="flex items-center gap-1.5 hover:text-white transition-colors duration-300 group"
              >
                <Mail size={14} className="group-hover:scale-110 transition-transform duration-300" />
                Email
              </a>
            </motion.div>
          </div>
        </div>

        {/* 3. BOTTOM FOOTER (Scroll Indicator) */}
        <div className="flex items-center justify-end z-10">
          <motion.button 
            onClick={onScrollToExplore}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex items-center gap-3 group text-neutral-400 hover:text-white transition-colors duration-300 py-2 cursor-pointer"
          >
            {/* Custom Mouse Scroll Icon */}
            <div className="relative w-5 h-8 border-2 border-neutral-600 group-hover:border-white rounded-full flex justify-center p-1 transition-colors duration-300">
              <motion.div 
                animate={{ 
                  y: [0, 8, 0],
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="w-1.5 h-1.5 bg-neutral-400 group-hover:bg-white rounded-full"
              />
            </div>
            <span className="text-xs tracking-wider uppercase font-medium">
              Scroll to explore
            </span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
