import { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence } from 'motion/react';

// Components
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LatestRelease from './components/LatestRelease';
import Tracks from './components/Tracks';
import Videos from './components/Videos';
import TourDates from './components/TourDates';
import Press from './components/Press';
import Merch from './components/Merch';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import GrainOverlay from './components/GrainOverlay';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Initial load animations
    gsap.from('nav', {
      y: -100,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: 'power3.out'
    });

    // Scroll trigger animations
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      gsap.from(section, {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [loading]);

  return (
    <div className="bg-black text-white selection:bg-accent selection:text-white scrollbar-hide flex flex-col min-h-screen relative overflow-x-hidden font-sans">
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader-comp" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div ref={containerRef} className="relative w-full">
          <GrainOverlay />
          <CustomCursor />
          
          {/* Background Atmospheric Theme */}
          <div className="fixed inset-0 pointer-events-none opacity-20 z-[1]" 
               style={{ 
                 backgroundImage: 'radial-gradient(#8B00FF 1px, transparent 1px)', 
                 backgroundSize: '24px 24px' 
               }} 
          />
          <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-[0.15] blur-[120px] bg-accent pointer-events-none z-[1]" />
          <div className="fixed bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full opacity-[0.1] blur-[100px] bg-accent pointer-events-none z-[1]" />

          <Navbar />
          
          <main className="relative z-10 w-full">
            <Hero />
            <Press />
            <LatestRelease />
            <Tracks />
            <Videos />
            <TourDates />
            <Merch />
            <Contact />
          </main>
          
          <Footer />
        </div>
      )}
    </div>
  );
}
