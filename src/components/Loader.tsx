import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play } from 'lucide-react';
import { Button } from './ui/Button';

interface LoaderProps {
  onComplete: () => void;
  [key: string]: any;
}

export default function Loader({ onComplete }: LoaderProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black"
    >
      <div className="flex flex-col items-center gap-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-4xl md:text-7xl tracking-[0.5em] font-light text-white italic font-serif"
          style={{ textShadow: '0 0 20px rgba(139, 0, 255, 0.5)' }}
        >
          NOCTURN
        </motion.div>
        
        <div className="flex gap-2 items-center h-12">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: [4, 32, 12, 40, 4],
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity, 
                delay: i * 0.1,
                ease: "easeInOut"
              }}
              className="w-1.5 bg-accent rounded-full"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
