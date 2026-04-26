import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Custom Cursor
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
           x: e.clientX - 10,
           y: e.clientY - 10,
           duration: 0.1,
           ease: "power2.out"
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      lenis.destroy();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden scrollbar-hide">
      <div ref={cursorRef} className="custom-cursor hidden md:block" />
      
      {/* Cinematic Overlays */}
      <div className="fixed inset-0 grain-overlay z-50 pointer-events-none opacity-20" />
      
      {/* Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full opacity-10 blur-[120px] bg-accent pointer-events-none" />
      <div className="fixed bottom-[-5%] right-[-5%] w-[30%] h-[30%] rounded-full opacity-10 blur-[100px] bg-accent pointer-events-none" />

      <main className="relative z-10">
        {children}
      </main>
    </div>
  );
};
