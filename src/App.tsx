import { useEffect, useRef } from 'react';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Footer from './components/Footer/Footer';

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const glowTimeoutsRef = useRef<Map<HTMLElement, number>>(new Map());

  useEffect(() => {
    // Ensure video is playing even on battery savings modes if possible
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.log("Autoplay was prevented by browser restrictions", err);
      });
    }

    let isTouch = false;
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      /Mobi|Android|iPhone|iPad|Tablet/i.test(navigator.userAgent)
    ) {
      isTouch = true;
    }

    let animationFrameId: number;
    let lastTargetTime = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currX = targetX;
    let currY = targetY;

    // Initialize position at screen center
    document.documentElement.style.setProperty('--mouse-x', `${currX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${currY}px`);

    const updateWander = (time: number) => {
      // Every 4 seconds, pick a new random spot on the screen
      if (time - lastTargetTime > 4000) {
        targetX = Math.random() * window.innerWidth;
        targetY = Math.random() * window.innerHeight;
        lastTargetTime = time;
      }

      // Linear interpolation (lerp) for premium slow gliding movement
      currX += (targetX - currX) * 0.015;
      currY += (targetY - currY) * 0.015;

      // Keep coordinates safely bounded to prevent layout overflow on screen size change
      currX = Math.max(0, Math.min(currX, window.innerWidth));
      currY = Math.max(0, Math.min(currY, window.innerHeight));

      document.documentElement.style.setProperty('--mouse-x', `${currX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${currY}px`);

      animationFrameId = requestAnimationFrame(updateWander);
    };

    const handleMouseMove = (e: MouseEvent) => {
      // If mouse is moved on a device that was marked as touch, cancel the wandering animation
      if (isTouch) {
        cancelAnimationFrame(animationFrameId);
        isTouch = false;
      }
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    if (isTouch) {
      animationFrameId = requestAnimationFrame(updateWander);
    }

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target || target === document.body || target === document.documentElement) return;

      // Restrict glow to child elements (buttons, links, headings, paragraphs, spans, icons) and omit generic containers
      const element = (target.closest('button, a, [role="button"], h1, h2, h3, h4, p, img, li, span, svg') || target) as HTMLElement;
      if (!element) return;

      // Exclude generic div containers from receiving glow animations
      if (element.tagName.toLowerCase() === 'div') return;

      // Prevent duplicating glow on parent elements
      if (element.parentElement?.closest('.glowing-bulb-active')) return;

      // Clear any existing active timeout on this specific element to reset the timer on rapid clicking
      const existingTimeout = glowTimeoutsRef.current.get(element);
      if (existingTimeout) {
        clearTimeout(existingTimeout);
      }

      element.classList.add('glowing-bulb-active');

      const timeoutId = window.setTimeout(() => {
        element.classList.remove('glowing-bulb-active');
        glowTimeoutsRef.current.delete(element);
      }, 6000); // Click glow lasts 6 seconds now

      glowTimeoutsRef.current.set(element, timeoutId);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      // Clean up all active timers to avoid leaks on unmount
      glowTimeoutsRef.current.forEach((timeoutId) => clearTimeout(timeoutId));
      glowTimeoutsRef.current.clear();
    };
  }, []);

  const handleScrollToExplore = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#030303] text-white overflow-x-hidden selection:bg-neutral-800 selection:text-white">
      
      {/* Torch spotlight effect overlay */}
      <div className="torch-overlay" />

      {/* 1. BACKGROUND VIDEO LAYER */}
      <div className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none">
        <video
          ref={videoRef}
          src="https://res.cloudinary.com/dfrgrqili/video/upload/v1781957477/final_Video_kvgig2.mp4"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.38]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        {/* Deep, rich dark overlay for absolute readability and minimalist aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/75 to-black" />
      </div>

      {/* 2. MAIN SCROLLABLE CONTENT */}
      <div className="relative z-10 w-full flex flex-col min-h-screen">
        
        {/* Hero Canvas Page */}
        <Hero 
          onScrollToExplore={handleScrollToExplore} 
          onNavigateSection={handleNavigateSection} 
        />

        {/* Narrative Biography Profile */}
        <About />

        {/* Dynamic Interactive Arsenal Grid */}
        <Skills />

        {/* Premium Portfolio Works Cases */}
        <Projects />

        {/* Minimal Footer */}
        <Footer />
        
      </div>
    </div>
  );
}
