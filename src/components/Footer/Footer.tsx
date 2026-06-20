import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowUp, Code2 } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="w-full bg-[#030303] border-t border-neutral-900 py-12 md:py-16 px-8 md:px-16 mt-12">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Side: Brand and Copyright */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <div className="text-lg font-bold tracking-tight text-white select-none">
            Raja<span className="text-neutral-500">.</span>
          </div>
          <p className="text-xs text-neutral-500 font-sans tracking-wide">
            &copy; {currentYear} Raja Velu. All rights reserved.
          </p>
        </div>

        {/* Center/Right Side: Elegant Social icons */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-neutral-500 hover:text-white transition-colors duration-200 p-2"
            title="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-neutral-500 hover:text-white transition-colors duration-200 p-2"
            title="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://leetcode.com"
            target="_blank"
            rel="noreferrer"
            className="text-neutral-500 hover:text-white transition-colors duration-200 p-2"
            title="LeetCode"
          >
            <Code2 size={18} />
          </a>
          <a
            href="mailto:rajavelujansi@gmail.com"
            className="text-neutral-500 hover:text-white transition-colors duration-200 p-2"
            title="Email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Back to top dynamic button */}
        <button
          onClick={scrollToTop}
          className="category-pill group flex items-center justify-center gap-2 px-4 py-2 border border-neutral-800 rounded-full text-xs text-neutral-400 hover:text-white hover:border-neutral-600 transition-all duration-300 cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp size={12} className="transform group-hover:-translate-y-0.5 transition-transform duration-300" />
        </button>
      </div>

      <div className="max-w-[1200px] mx-auto text-center mt-8 pt-8 border-t border-neutral-900">
        <p className="text-[10px] text-neutral-600 font-mono tracking-widest uppercase">
          Minimalist Luxury Aesthetic • Designed in Cupertino
        </p>
      </div>
    </footer>
  );
}
