import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROFILE_INFO, SERVICES, TYPEWRITER_PHRASES } from '../data/content';
import { Wordmark } from './Wordmark';
import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappLink, DEFAULT_MESSAGE, BLOCK_LETTERS } from '../lib';

const SHORT_TITLES: Record<string, string> = {
  'web-pc': 'Sites e sistemas web',
  mobile: 'Aplicativos Android e iPhone',
  'iot-hardware': 'Automação e IoT',
  'eng-refactor': 'Manutenção e correções',
};

const EASE = [0.2, 0, 0, 1] as const;

interface HeroProps {
  onNavigate: (id: string) => void;
  /** atraso para a encenação começar depois da tela de carregamento */
  delay?: number;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, delay = 0 }) => {
  const reduce = useReducedMotion();
  const [phrase, setPhrase] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setPhrase((p) => (p + 1) % TYPEWRITER_PHRASES.length), 2800);
    return () => clearInterval(t);
  }, []);

  // As placas são encaixadas no poste uma vez: deslizam da esquerda, sem quique (chapa de metal é rígida)
  const blade = (i: number) =>
    reduce
      ? {}
      : {
          initial: { x: -36, opacity: 0 },
          animate: { x: 0, opacity: 1 },
          transition: { duration: 0.45, ease: EASE, delay: delay + 0.12 + i * 0.07 },
        };

  return (
    <section id="home" className="relative overflow-hidden pt-8 pb-16 sm:pt-12 lg:pb-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* O poste com as placas */}
        <div className="relative lg:col-span-8">
          <div
            aria-hidden
            className="absolute left-5 top-0 -bottom-16 w-3 rounded-t-sm bg-gradient-to-r from-[#8d929c] via-[#d5d8de] to-[#7d828c] sm:left-7 lg:-bottom-24"
          />

          <div className="relative space-y-3 pl-0">
            <motion.div {...blade(0)} className="placa px-6 pb-7 pt-6 sm:px-10 sm:pb-10 sm:pt-9">
              <div className="flex items-center justify-between gap-4">
                <Wordmark markSize={52} className="text-2xl sm:text-3xl" />
                <span className="hidden gap-2 sm:flex" aria-hidden>
                  <span className="parafuso" />
                  <span className="parafuso" />
                </span>
              </div>

              <h1 className="mt-7 max-w-[15ch] text-[2.6rem] font-black leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-[4.75rem]">
                Sites, aplicativos e sistemas sob medida
              </h1>

              <p className="mt-5 flex h-9 items-center overflow-hidden text-xl font-extrabold text-ciano sm:text-2xl" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={phrase}
                    initial={reduce ? false : { y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduce ? undefined : { y: -16, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="truncate"
                  >
                    → {TYPEWRITER_PHRASES[phrase]}
                  </motion.span>
                </AnimatePresence>
              </p>

              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-placa-suave">{PROFILE_INFO.motto}</p>
            </motion.div>

            <nav aria-label="Serviços" className="grid gap-2.5 sm:grid-cols-2">
              {SERVICES.map((s, i) => (
                <motion.a
                  key={s.id}
                  {...blade(i + 1)}
                  href={`#servico-${s.id}`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`servico-${s.id}`); }}
                  className="placa lamina group flex min-h-16 items-center gap-3.5 py-3 pl-5 pr-10 transition-colors duration-150 hover:bg-placa-funda"
                >
                  <span className="codigo flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-placa-texto text-lg font-bold text-placa">
                    {BLOCK_LETTERS[i]}
                  </span>
                  <span className="text-[17px] font-semibold leading-tight">{SHORT_TITLES[s.id]}</span>
                  <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-ciano transition-transform duration-150 group-hover:translate-x-1" />
                </motion.a>
              ))}
            </nav>

            <motion.a
              {...blade(5)}
              href={whatsappLink(DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="placa-verde lamina group flex items-center gap-4 py-5 pl-6 pr-14 sm:py-6 sm:pl-8"
            >
              <WhatsAppIcon className="h-9 w-9 shrink-0" size={36} />
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="text-xl font-black sm:text-2xl">Falar direto com quem desenvolve</span>
                <span className="codigo mt-1 whitespace-nowrap text-[15px] text-direcao-clara sm:text-lg"><span className="hidden sm:inline">WhatsApp </span>{PROFILE_INFO.phoneDisplay}</span>
              </span>
              <ArrowUpRight className="ml-auto h-7 w-7 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.a>
          </div>
        </div>

        {/* Coluna de apoio */}
        <motion.aside
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: delay + 0.6 }}
          className="flex flex-col justify-end gap-6 lg:col-span-4 lg:pb-2"
        >
          <div className="placa self-start px-5 py-4">
            <p className="text-sm font-semibold text-placa-suave">Você está aqui</p>
            <p className="mt-1 text-lg font-extrabold leading-snug">Brasília · DF</p>
            <p className="text-[15px] text-placa-suave">Atendimento para todo o Brasil</p>
          </div>
          <div className="border-t-2 border-junta pt-5">
            <p className="text-lg leading-relaxed text-grafite">Escolha o tipo de projeto e veja quanto tempo leva.</p>
            <button
              onClick={() => onNavigate('prazo')}
              className="mt-3 inline-flex items-center gap-2 text-lg font-bold text-placa underline decoration-2 underline-offset-[6px] decoration-ciano hover:decoration-placa cursor-pointer"
            >
              Estimar o prazo do seu projeto
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};
