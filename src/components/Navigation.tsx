import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

export default function Navigation() {
  const links = ["MUSIC", "VIDEOS", "TOUR", "CONTACT"];

  return (
    <nav className="fixed top-0 left-0 w-full h-20 px-8 md:px-12 flex items-center justify-between z-50 mix-blend-difference">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-serif tracking-[0.4em] font-light cursor-pointer"
      >
        NOCTURN
      </motion.div>

      <div className="hidden md:flex items-center gap-10">
        {links.map((link, i) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.6, y: 0 }}
            whileHover={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ delay: 0.1 * i }}
            className="text-[10px] uppercase tracking-[0.3em] font-medium transition-all"
          >
            {link}
          </motion.a>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="px-6 py-2 border border-white/20 rounded-full text-[10px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all bg-accent text-white border-none"
      >
        STREAM NOW
      </motion.button>
    </nav>
  );
}
