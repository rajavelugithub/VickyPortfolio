import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { skillsData } from '../../data';
import { 
  Atom, Cpu, Palette, Globe, Activity, Server, 
  Code, Database, GitMerge, Sparkles, Bot, 
  SearchCode, Layers, Box, Cloud, Workflow, GitBranch, Terminal, Shield
} from 'lucide-react';

const iconMap: Record<string, ReactNode> = {
  Atom: <Atom className="w-4 h-4 text-white" />,
  Cpu: <Cpu className="w-4 h-4 text-white" />,
  Palette: <Palette className="w-4 h-4 text-white" />,
  Globe: <Globe className="w-4 h-4 text-white" />,
  Activity: <Activity className="w-4 h-4 text-white" />,
  Server: <Server className="w-4 h-4 text-white" />,
  Code: <Code className="w-4 h-4 text-white" />,
  Database: <Database className="w-4 h-4 text-white" />,
  GitMerge: <GitMerge className="w-4 h-4 text-white" />,
  Sparkles: <Sparkles className="w-4 h-4 text-white" />,
  Bot: <Bot className="w-4 h-4 text-white" />,
  SearchCode: <SearchCode className="w-4 h-4 text-white" />,
  Layers: <Layers className="w-4 h-4 text-white" />,
  Box: <Box className="w-4 h-4 text-white" />,
  Cloud: <Cloud className="w-4 h-4 text-white" />,
  Workflow: <Workflow className="w-4 h-4 text-white" />,
  GitBranch: <GitBranch className="w-4 h-4 text-white" />,
  Terminal: <Terminal className="w-4 h-4 text-white" />,
  Shield: <Shield className="w-4 h-4 text-white" />,
};

type Category = 'All' | 'Languages' | 'Web Development' | 'Cloud' | 'DevOps & Systems';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Languages', 'Web Development', 'Cloud', 'DevOps & Systems'];

  const filteredSkills = activeCategory === 'All' 
    ? skillsData 
    : skillsData.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="relative w-full py-24 px-8 md:px-16 max-w-[1200px] mx-auto border-t border-neutral-900">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 rounded-full bg-neutral-400" />
            <h2 className="text-sm font-semibold tracking-[0.2em] text-neutral-400 uppercase font-sans">
              Expertise
            </h2>
          </div>
          <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-white font-sans">
            Technical Skills
          </h3>
        </motion.div>

        {/* Categorized Filter Pills */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-2 max-w-full overflow-x-auto pb-2 scrollbar-none"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`category-pill px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategory === cat 
                  ? 'bg-white text-black font-semibold' 
                  : 'bg-neutral-900/60 text-neutral-400 hover:text-white border border-neutral-800/80 hover:border-neutral-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Grid of skills */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((sk, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              key={sk.name}
              className="bg-[#070707] border border-neutral-800/60 rounded-xl p-6 flex flex-col justify-between group hover:border-neutral-700/60 transition-colors duration-300 min-h-[140px]"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                  {iconMap[sk.iconName] || <Code className="w-4 h-4 text-white" />}
                </div>
                <span className="text-xs font-mono text-neutral-500 font-medium tracking-wider uppercase group-hover:text-neutral-300 transition-colors">
                  {sk.level}%
                </span>
              </div>

              <div>
                <h4 className="text-sm font-medium text-white mb-1 select-none">
                  {sk.name}
                </h4>
                {sk.details && (
                  <p className="text-[11px] text-neutral-500 mb-3 font-mono leading-normal select-none group-hover:text-neutral-400 transition-colors">
                    {sk.details}
                  </p>
                )}
                {/* Visual Level indicator */}
                <div className="w-full h-[3px] bg-neutral-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${sk.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full bg-white/70 group-hover:bg-white transition-colors duration-300"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Core values block */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#050505] border border-neutral-800/40 rounded-2xl p-8 w-full"
      >
        <div>
          <h4 className="text-base font-semibold text-white tracking-tight mb-2">Systems Engineering Focus</h4>
          <p className="text-xs md:text-sm text-neutral-400 leading-relaxed font-sans w-full">
            Containerizing environments, provisioning optimized application load balancers, and deploying secure microservice clusters in secure network partitions.
          </p>
        </div>
        <div className="border-t md:border-t-0 md:border-l border-neutral-800 pl-0 md:pl-8 pt-6 md:pt-0">
          <h4 className="text-base font-semibold text-white tracking-tight mb-2">Automated Infrastructure</h4>
          <p className="text-xs md:text-sm text-neutral-400 leading-relaxed font-sans w-full">
            Employing Terraform to code multi-container networks, scale auto-healing EC2 compute topologies, and maintain 100% cloud delivery speeds.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
