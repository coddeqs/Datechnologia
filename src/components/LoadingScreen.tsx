import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Wordmark } from './Wordmark';

interface LoadingScreenProps {
  minDuration?: number;
  onComplete?: () => void;
}

// Assinatura de movimento: chapa de metal é rígida, então desacelera sem quique
const EASE_IN = [0.2, 0, 0, 1] as const;
const EASE_OUT = [0.3, 0, 1, 1] as const;

/**
 * Encenação: o poste sobe, a placa principal é encaixada, o logo acende,
 * as lâminas-seta entram em cascata e um reflexo corre pela chapa esmaltada.
 * Na saída o concreto é recolhido para cima, revelando a página.
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({ minDuration = 1900, onComplete }) => {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const duration = reduce ? 500 : minDuration;

  useEffect(() => {
    const t = setTimeout(() => setDone(true), duration);
    return () => clearTimeout(t);
  }, [duration]);

  const a = (delay: number, from: Record<string, number>, dur = 0.5) =>
    reduce
      ? { initial: false as const }
      : { initial: from, animate: { x: 0, y: 0, opacity: 1, scaleY: 1, scale: 1 }, transition: { duration: dur, ease: EASE_IN, delay } };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          key="carregamento"
          role="status"
          aria-label="Carregando datechnologia"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-concreto"
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          <motion.div
            className="relative flex w-[min(86vw,440px)] flex-col items-start"
            exit={reduce ? undefined : { y: -40, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            {/* Poste */}
            <motion.div
              aria-hidden
              {...a(0, { scaleY: 0 }, 0.45)}
              style={{ originY: 1 }}
              className="absolute left-6 top-4 h-[150%] w-3 rounded-t-sm bg-gradient-to-r from-[#8d929c] via-[#d5d8de] to-[#7d828c]"
            />

            {/* Placa principal */}
            <motion.div {...a(0.3, { x: -48, opacity: 0 }, 0.5)} className="placa relative w-full overflow-hidden px-7 py-7">
              <motion.div {...a(0.62, { scale: 0.85, opacity: 0 }, 0.35)}>
                <Wordmark markSize={56} className="text-[1.7rem] sm:text-3xl" />
              </motion.div>

              {/* Reflexo da chapa esmaltada (camada ambiente) */}
              {!reduce && (
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  initial={{ x: '0%' }}
                  animate={{ x: '450%' }}
                  transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1], delay: 0.85 }}
                />
              )}

              {/* Progresso */}
              <motion.span
                aria-hidden
                className="absolute bottom-0 left-0 h-1.5 bg-ciano"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: duration / 1000, ease: 'linear' }}
              />
            </motion.div>

            {/* Lâminas-seta */}
            {['Sites e sistemas', 'Aplicativos', 'Automação'].map((label, i) => (
              <motion.div
                key={label}
                {...a(0.78 + i * 0.09, { x: -32, opacity: 0 }, 0.4)}
                className="placa lamina mt-2.5 flex h-12 items-center gap-3 pl-5 pr-10 font-semibold"
                style={{ width: `${78 - i * 9}%` }}
              >
                <span className="truncate">{label}</span>
                <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-ciano" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
