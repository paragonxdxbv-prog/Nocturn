import { motion } from 'motion/react';
import { Button } from './ui/Button';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 z-10" />
      <img 
        src="https://img.freepik.com/free-photo/liquid-marbling-paint-texture-background-fluid-painting-abstract-texture-intensive-color-mix-wallpaper_1258-82940.jpg?semt=ais_hybrid&w=740&q=80" 
        alt="Artist Background" 
        className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 z-0"
      />

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        className="relative z-20 text-center flex flex-col items-center max-w-4xl px-6"
      >
        <div className="mb-4 inline-block px-4 py-1.5 bg-accent/10 border border-accent/30 rounded text-[9px] md:text-[10px] tracking-[0.3em] text-accent font-bold uppercase shadow-[0_0_15px_#8b00ff44]">
          [ NEW ALBUM OUT NOW ]
        </div>
        
        <h1 className="text-6xl md:text-9xl leading-[0.9] tracking-tighter mb-8 font-serif">
          MUSIC BORN<br />IN DARKNESS.
        </h1>
        
        <p className="text-white/50 text-sm md:text-base tracking-[0.1em] font-light mb-12 max-w-lg">
          An exploration of the spaces between midnight and dawn.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <Button>STREAM NOW</Button>
          <Button variant="outline">WATCH VIDEO</Button>
        </div>
      </motion.div>
    </section>
  );
};
