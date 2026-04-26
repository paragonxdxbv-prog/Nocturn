import { motion } from 'motion/react';

export const GrainOverlay = () => {
  return (
    <div className="grain pointer-events-none fixed inset-0 z-[9999] opacity-[0.05]" />
  );
};

export default GrainOverlay;
