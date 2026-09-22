import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE_INFO } from '../data/content';
import { WhatsAppIcon } from './WhatsAppIcon';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setIsOpen(true);
    }, 120); // Smooth intentional hover threshold
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 350); // Graceful delay before closing so user can smoothly interact
  };

  const toggleOpen = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      {/* MOBILE VIEW (< 640px): Ultra-compact unobtrusive bubble */}
      <div className="sm:hidden fixed bottom-4 right-4 z-40">
        <a
          href={PROFILE_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-xl shadow-black/60 border border-emerald-300/40 active:scale-95 transition-transform"
          aria-label="Abrir WhatsApp"
        >
          <WhatsAppIcon className="w-6 h-6 text-white" size={24} />
          <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-emerald-300 ring-2 ring-[#050714] animate-ping" />
          <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-emerald-300 ring-2 ring-[#050714]" />
        </a>
      </div>

      {/* DESKTOP VIEW (>= 640px): Hidden/docked in the edge by default, opens smoothly on hover/click */}
      <div
        className="hidden sm:block fixed bottom-6 right-0 z-40 select-none"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="flex items-center justify-end">
          <AnimatePresence initial={false} mode="wait">
            {!isOpen ? (
              /* DOCKED / TAB STATE - Fixed cleanly to the right viewport border */
              <motion.button
                key="docked-tab"
                onClick={toggleOpen}
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 30, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2 pl-3.5 pr-2.5 py-2.5 bg-gradient-to-l from-emerald-600 via-emerald-600/95 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white rounded-l-full border-y border-l border-emerald-400/40 shadow-2xl shadow-black/70 cursor-pointer group transition-colors"
                title="Abrir WhatsApp"
                aria-label="Expandir WhatsApp"
              >
                <ChevronLeft className="w-4 h-4 text-emerald-200 group-hover:-translate-x-0.5 transition-transform" />
                <div className="relative flex items-center justify-center">
                  <WhatsAppIcon className="w-5 h-5 text-white" size={20} />
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                </div>
              </motion.button>
            ) : (
              /* EXPANDED STATE - Slides out smoothly into the viewport */
              <motion.div
                key="expanded-card"
                initial={{ x: 120, opacity: 0, scale: 0.95 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                exit={{ x: 120, opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mr-6 flex items-center gap-2"
              >
                <a
                  href={PROFILE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-full bg-emerald-600/95 hover:bg-emerald-500 text-white font-bold text-sm shadow-2xl shadow-black/70 border border-emerald-400/40 hover:scale-[1.02] transition-all duration-300 backdrop-blur-md group"
                  aria-label="Falar no WhatsApp"
                >
                  <div className="relative flex items-center justify-center">
                    <WhatsAppIcon className="w-5 h-5 text-white" size={20} />
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                  </div>
                  <span className="font-mono tracking-tight text-white font-medium">
                    WhatsApp (61) 99948-7325
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                {/* Close/Dock Button */}
                <button
                  onClick={toggleOpen}
                  className="p-2 rounded-full bg-slate-900/90 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700/60 shadow-lg cursor-pointer transition-colors"
                  title="Recolher para o canto"
                  aria-label="Recolher para o canto"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};
