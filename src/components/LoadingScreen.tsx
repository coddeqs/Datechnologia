import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface LoadingScreenProps {
  minDuration?: number;
}

const EASE = [0.16, 1, 0.3, 1] as const;
const EXIT = [0.7, 0, 0.84, 0] as const;

// Trilhas saindo do chip para as quatro direções, a 90° e 45°
const TRACES = [
  'M 60 80 H 30 L 10 60 H -60',
  'M 60 120 H 30 L 10 140 H -60',
  'M 140 80 H 170 L 190 60 H 260',
  'M 140 120 H 170 L 190 140 H 260',
  'M 100 140 V 175 L 115 190 V 240',
  'M 100 60 V 25 L 85 10 V -40',
];

/**
 * Encenação "o chip liga": o contorno se desenha, as trilhas saem em cascata,
 * o logo acende e um pulso de sinal corre por cada trilha. Na saída, desfoca e some.
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({ minDuration = 1900 }) => {
  const reduce = useReducedMotion();
  // ?semcarga pula a encenação (capturas de tela e testes)
  const [done, setDone] = useState(() => new URLSearchParams(window.location.search).has('semcarga'));
  const duration = reduce ? 500 : minDuration;

  useEffect(() => {
    const t = setTimeout(() => setDone(true), duration);
    return () => clearTimeout(t);
  }, [duration]);

  const draw = (delay: number, dur = 0.5) =>
    reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: dur, ease: EASE, delay } };

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="carregamento"
          role="status"
          aria-label="Carregando datechnologia"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base"
          style={{
            backgroundImage:
              'linear-gradient(rgb(30 39 51 / 0.5) 1px, transparent 1px), linear-gradient(90deg, rgb(30 39 51 / 0.5) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)', scale: 1.03 }}
          transition={{ duration: 0.45, ease: EXIT }}
        >
          <svg viewBox="-70 -50 340 300" className="w-[min(78vw,380px)] overflow-visible" aria-hidden>
            {TRACES.map((d, i) => (
              <g key={d}>
                <motion.path d={d} fill="none" stroke="#2c3847" strokeWidth="1.5" {...draw(0.45 + i * 0.06, 0.55)} />
                {!reduce && (
                  <circle r="2.5" fill="#00f5ff">
                    <animateMotion dur="0.9s" begin={`${0.9 + i * 0.07}s`} fill="freeze" path={d} />
                  </circle>
                )}
              </g>
            ))}

            {/* Pernas do encapsulamento */}
            {Array.from({ length: 5 }).map((_, k) => (
              <g key={k} fill="#2c3847">
                <motion.rect x={52} y={66 + k * 17} width="8" height="5" initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} style={{ originX: 1 }} transition={{ duration: 0.25, delay: 0.3 + k * 0.03 }} />
                <motion.rect x={140} y={66 + k * 17} width="8" height="5" initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} style={{ originX: 0 }} transition={{ duration: 0.25, delay: 0.3 + k * 0.03 }} />
              </g>
            ))}

            <motion.rect x="60" y="60" width="80" height="80" fill="#0f141c" stroke="#00f5ff" strokeWidth="1.5" {...draw(0, 0.45)} />
            <motion.circle cx="68" cy="68" r="2.5" fill="#ff6b1a" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} />
            <motion.image
              href="/logo.svg"
              x="72"
              y="72"
              width="56"
              height="56"
              initial={reduce ? false : { opacity: 0, filter: 'blur(6px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.7 }}
            />
          </svg>

          <div className="mt-8 w-[min(78vw,280px)]">
            <div className="mono flex justify-between text-[12px] text-texto-suave">
              <span>
                da<span className="text-sinal">technologia</span>
              </span>
              <span>iniciando</span>
            </div>
            <div className="mt-2 h-px w-full bg-cota">
              <motion.div
                className="h-px bg-sinal"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: duration / 1000, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
