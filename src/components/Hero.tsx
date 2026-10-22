import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROFILE_INFO, TYPEWRITER_PHRASES } from '../data/content';
import { WhatsAppIcon } from './WhatsAppIcon';
import { ChipDiagram } from './ChipDiagram';
import { whatsappLink, DEFAULT_MESSAGE, SERVICE_PINS } from '../lib';

const EASE = [0.16, 1, 0.3, 1] as const;

interface HeroProps {
  onNavigate: (id: string) => void;
  delay?: number;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, delay = 0 }) => {
  const reduce = useReducedMotion();
  const [phrase, setPhrase] = useState(0);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const t = setInterval(() => setPhrase((p) => (p + 1) % TYPEWRITER_PHRASES.length), 2600);
    return () => clearInterval(t);
  }, []);

  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { y: 18, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 0.6, ease: EASE, delay: delay + i * 0.08 },
        };

  return (
    <section id="home" className="relative border-b border-cota">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-6">
          <motion.h1
            {...rise(1)}
            className="text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-[4.5rem]"
          >
            Sites, aplicativos e sistemas <span className="text-sinal">sob medida</span>
          </motion.h1>

          <motion.p {...rise(2)} className="mt-6 flex h-8 items-center gap-3 overflow-hidden text-xl font-semibold" aria-live="polite">
            <span className="h-2 w-2 shrink-0 bg-sinal" aria-hidden />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={phrase}
                initial={reduce ? false : { y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={reduce ? undefined : { y: -12, opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="truncate"
              >
                {TYPEWRITER_PHRASES[phrase]}
              </motion.span>
            </AnimatePresence>
          </motion.p>

          <motion.p {...rise(3)} className="mt-6 max-w-[52ch] text-lg leading-relaxed text-texto-suave">
            {PROFILE_INFO.motto}
          </motion.p>

          <motion.div {...rise(4)} className="mt-9 flex flex-wrap gap-3">
            <a href={whatsappLink(DEFAULT_MESSAGE)} target="_blank" rel="noopener noreferrer" className="botao-sinal h-14 px-6 text-lg">
              <WhatsAppIcon className="h-6 w-6" size={24} />
              Falar no WhatsApp
            </a>
            <button onClick={() => onNavigate('prazo')} className="botao-linha h-14 px-6 text-lg cursor-pointer">
              Estimar prazo
              <ArrowRight className="h-5 w-5" aria-hidden />
            </button>
          </motion.div>

          <motion.p {...rise(5)} className="mono mt-6 text-[13px] text-texto-fraco">
            <span className="block text-sinal">{PROFILE_INFO.availability}</span>
            <span className="whitespace-nowrap">{PROFILE_INFO.phoneDisplay}</span> · {PROFILE_INFO.location}
          </motion.p>
        </div>

        <motion.div
          className="lg:col-span-6"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay }}
        >
          <ChipDiagram
            pins={SERVICE_PINS}
            outHref={whatsappLink(DEFAULT_MESSAGE)}
            activeId={hover}
            onHover={setHover}
            drawIn
            delay={delay}
            className="mx-auto hidden w-full max-w-[600px] sm:block"
          />
          <ul className="grid grid-cols-2 gap-2 sm:hidden">
            {SERVICE_PINS.map((p, i) => (
              <li key={p.id}>
                <a href={p.href} onClick={(e) => { e.preventDefault(); onNavigate(p.href.slice(1)); }} className="flex h-full flex-col gap-1 border border-cota-forte bg-folha p-3">
                  <span className="mono text-[13px] text-texto-fraco">PINO 0{i + 1}</span>
                  <span className="font-semibold leading-tight">{p.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};
