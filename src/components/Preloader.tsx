import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500); // wait for fade out
    }, 2000); // 2 seconds minimum loading time

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible && false) return null; // keep in DOM for exit animation

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0d1117]"
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 border-4 border-transparent border-t-primary rounded-full absolute"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 border-4 border-transparent border-b-primary opacity-50 rounded-full absolute top-2 left-2"
        />
        
        {/* Core Dot */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-4 h-4 bg-primary rounded-full mt-10 shadow-[0_0_15px_rgba(var(--primary),0.8)]"
        />
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-primary font-outfit tracking-[0.3em] text-sm font-medium"
        >
          INITIALIZING
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Preloader;
