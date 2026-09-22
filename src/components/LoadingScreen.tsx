import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

interface LoadingScreenProps {
  onComplete?: () => void;
  minDuration?: number; // duration in milliseconds
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onComplete,
  minDuration = 2200,
}) => {
  const [progress, setProgress] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const calculated = Math.min(100, Math.floor((elapsed / minDuration) * 100));

      setProgress(calculated);

      if (elapsed >= minDuration) {
        clearInterval(interval);
        setTimeout(() => {
          setIsFinished(true);
          if (onComplete) onComplete();
        }, 300);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [minDuration, onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#030712] overflow-hidden select-none"
        >
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none -top-10 -left-10" />
          <div className="absolute w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[130px] pointer-events-none -bottom-10 -right-10" />

          {/* Background Grid Accent */}
          <div 
            className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"
          />

          <div className="relative flex flex-col items-center z-10">
            
            {/* Logo Container with Orbiting Rings */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center mb-8">
              
              {/* Outer Glowing Pulsing Aura */}
              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.35, 0.6, 0.35],
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-blue-500/20 blur-xl"
              />

              {/* Orbiting Ring 1 (Clockwise Cyan Gradient with glowing head) */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-2 rounded-full p-[2px]"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 0%, #00f5ff 70%, #9333ea 95%, transparent 100%)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />

              {/* Orbiting Ring 2 (Counter-Clockwise Dashed Ring) */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-5 rounded-full border border-dashed border-purple-400/40"
              />

              {/* Orbiting Dot 1 */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-2 flex items-start justify-center"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#00f5ff]" />
              </motion.div>

              {/* Orbiting Dot 2 */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-6 flex items-end justify-center"
              >
                <div className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
              </motion.div>

              {/* Centered Brand Logo */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="relative z-10 flex items-center justify-center"
              >
                <Logo size={104} glow={true} />
              </motion.div>
            </div>

            {/* Brand Title */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-2xl font-extrabold tracking-wider text-white font-mono flex items-center justify-center gap-1">
                <span>datechnologia</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse ml-0.5"></span>
              </div>
              <div className="text-xs font-mono text-cyan-400/80 mt-1 uppercase tracking-widest">
                Soluções em Tecnologia
              </div>
            </motion.div>

            {/* Progress Bar & Percentage */}
            <div className="w-64 sm:w-72 mt-7 flex flex-col items-center gap-2">
              <div className="w-full h-1.5 bg-slate-900/90 rounded-full p-[1px] border border-slate-800 overflow-hidden shadow-inner">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full shadow-[0_0_12px_rgba(6,182,212,0.8)]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="w-full flex items-center justify-between text-[11px] font-mono text-slate-400 pt-0.5">
                <span className="text-cyan-400 flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Carregando sistemas...
                </span>
                <span className="text-slate-300 font-bold">{progress}%</span>
              </div>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
