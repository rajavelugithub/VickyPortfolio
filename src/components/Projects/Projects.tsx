import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData } from '../../data';
import { Github, ArrowUpRight } from 'lucide-react';
import { Project } from '../../types';

type Category = 'All' | 'Cloud & DevOps' | 'Web Development';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Cloud & DevOps', 'Web Development'];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="relative w-full py-24 px-8 md:px-16 max-w-[1200px] mx-auto border-t border-neutral-900">
      
      {/* Title block */}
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
              Selected Projects
            </h2>
          </div>
          <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-white font-sans">
            Technical Architecture
          </h3>
        </motion.div>

        {/* Categories filters */}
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

      {/* Grid of project cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 w-full">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((p, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              key={p.id}
              className="group flex flex-col justify-between rounded-2xl bg-[#060606] border border-neutral-800/50 hover:border-neutral-700/60 transition-all duration-300 relative p-8 h-full hover:translate-y-[-2px] w-full"
            >
              {/* Card visual ambient glow inside */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.015] to-transparent pointer-events-none rounded-2xl" />

              {/* Card Header information */}
              <div className="relative z-10 w-full">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] tracking-widest font-mono text-neutral-500 uppercase">
                    / {p.category}
                  </span>
                  <div className="flex items-center gap-3">
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-neutral-400 hover:text-white cursor-pointer transition-colors duration-200"
                        title="View GitHub Repository"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-neutral-400 hover:text-white cursor-pointer transition-colors duration-200"
                        title="Live Endpoint"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <h4 className="text-xl md:text-2xl font-semibold text-white tracking-tight group-hover:text-neutral-200 transition-colors mb-3">
                  {p.title}
                </h4>

                <p className="text-sm text-neutral-400 leading-relaxed font-sans font-light mb-6 text-justify">
                  {p.description}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-3 mb-8">
                  {p.bulletPoints.map((bp, bpIdx) => (
                    <li key={bpIdx} className="flex items-start gap-2.5 text-xs text-neutral-400 leading-relaxed font-sans">
                      <span className="text-neutral-600 mt-1.5 shrink-0 select-none">•</span>
                      <span className="text-justify">{bp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies footer strip */}
              <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-neutral-900 relative z-10 w-full">
                {p.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded text-[10px] font-mono tracking-wider font-semibold text-neutral-400 bg-neutral-950 border border-neutral-800/80 uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </section>
  );
}
