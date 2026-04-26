import { useEffect, useState } from 'react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-6 flex items-center justify-between",
      scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent"
    )}>
      <div className="text-xl md:text-2xl font-serif tracking-[0.4em] font-light cursor-pointer">
        NOCTURN
      </div>

      <div className="hidden lg:flex items-center gap-12 text-[10px] uppercase tracking-[0.3em] font-medium text-white/50">
        <a href="#music" className="hover:text-white transition-colors">Music</a>
        <a href="#video" className="hover:text-white transition-colors">Videos</a>
        <a href="#tour" className="hover:text-white transition-colors">Tour</a>
        <a href="#merch" className="hover:text-white transition-colors">Merch</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>

      <button className="px-6 py-2 border border-white/20 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(139,0,255,0.2)]">
        Stream Now
      </button>
    </nav>
  );
}
