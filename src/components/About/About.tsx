import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="relative w-full py-24 md:py-32 px-8 md:px-16 max-w-[1200px] mx-auto flex flex-col gap-12">
      
      {/* 1. ABOUT ME CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="p-8 md:p-12 rounded-[2rem] bg-gradient-to-r from-neutral-950 to-neutral-900 border border-neutral-800/40 relative overflow-hidden flex flex-col justify-between w-full"
      >
        <div className="w-full">
          {/* Header */}
          <h2 className="text-xs tracking-widest text-neutral-500 uppercase font-bold mb-6 font-sans">
            ABOUT ME
          </h2>
          {/* Description */}
          <p className="text-lg md:text-xl text-neutral-300 leading-relaxed font-sans font-light text-justify">
            Computer Science & Design graduate of Karpagam College of Engineering. Consistently maintained above 80% from school through college. Seeking a full-time role to apply strong cloud infrastructure and modern web development knowledge in real-world scenarios. Consistently learning new technologies with a modern approach to bridge system architectures and user experiences.
          </p>
        </div>
      </motion.div>

      {/* 2. PROFESSIONAL STANCE CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="p-8 md:p-12 rounded-[2rem] bg-gradient-to-r from-neutral-950 to-neutral-900 border border-neutral-800/40 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 justify-between w-full"
      >
        <div className="w-full lg:max-w-4xl">
          <p className="text-xs tracking-widest text-neutral-500 uppercase font-bold mb-3 font-sans">Professional Stance</p>
          <p className="text-lg md:text-xl text-neutral-300 leading-relaxed font-sans italic font-normal text-justify">
            "Consistently learning new technologies with a modern approach to bridge system architectures and user experiences."
          </p>
        </div>
        <div className="text-neutral-500 font-sans text-xs tracking-wider select-none shrink-0 self-end md:self-center">
          / RAJA VELU, 2026
        </div>
      </motion.div>

    </section>
  );
}
