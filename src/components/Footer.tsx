import { motion } from 'motion/react';
import { Instagram, Twitter, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-20 px-6 md:px-12 bg-black border-t border-white/5 relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-accent/40 shadow-[0_0_15px_#8b00ff]" />
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-3xl tracking-[0.5em] font-light italic font-serif">NOCTURN</div>
          <div className="flex gap-8">
             <Instagram className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
             <Twitter className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
             <Youtube className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
             <Facebook className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
        <div className="text-center text-[10px] tracking-[0.4em] text-white/20 uppercase">
          © 2026 NOCTURN RECORDS. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
