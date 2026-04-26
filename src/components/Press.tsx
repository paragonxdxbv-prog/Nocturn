import { motion } from 'motion/react';

export default function Press() {
  const logos = ["Rolling Stone", "Pitchfork", "NME", "Complex", "Hypebeast"];

  return (
    <section className="py-24 px-6 md:px-12 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto space-y-12">
        <h3 className="text-center text-[10px] uppercase tracking-[0.6em] text-white/30 font-bold">
          AS FEATURED IN
        </h3>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30">
          {logos.map((logo, i) => (
            <motion.div 
              key={logo} 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.3 }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="text-xl md:text-3xl font-serif tracking-widest italic cursor-default transition-all duration-500 text-white"
            >
              {logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
