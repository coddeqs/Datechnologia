import React from 'react';
import { Check, Layout, Smartphone, Cpu, Wrench, ArrowUpRight, Timer } from 'lucide-react';
import { SERVICES } from '../data/content';
import { BLOCK_LETTERS, SERVICE_TO_ESTIMATOR, whatsappLink } from '../lib';

const ICONS = { Layout, Smartphone, Cpu, Wrench };

interface ServicesProps {
  onEstimate: (estimatorId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onEstimate }) => (
  <section id="servicos" className="border-t-2 border-junta bg-concreto-claro/70 py-16 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-4 lg:grid-cols-12">
        <h2 className="text-4xl font-black leading-[1.02] tracking-[-0.025em] text-placa sm:text-5xl lg:col-span-5">
          Quatro blocos, um endereço
        </h2>
        <p className="max-w-[60ch] text-lg leading-relaxed text-grafite-suave lg:col-span-7 lg:pt-2">
          Encontre o bloco do seu problema. Cada um diz o que é feito, para quem serve e como começar.
        </p>
      </div>

      <ol className="mt-12 divide-y-2 divide-junta border-y-2 border-junta">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.iconName];
          const estimatorId = SERVICE_TO_ESTIMATOR[s.id];
          return (
            <li key={s.id} id={`servico-${s.id}`} className="relative grid scroll-mt-24 gap-8 py-10 sm:py-14 lg:grid-cols-12">
              {/* Placa do bloco */}
              <div className="lg:col-span-5">
                <div className="placa flex items-stretch gap-0 overflow-hidden">
                  <div className="flex w-24 shrink-0 flex-col items-center justify-center border-r-2 border-white/15 py-5 sm:w-28">
                    <span className="codigo text-5xl font-bold leading-none sm:text-6xl" aria-label={`Bloco ${BLOCK_LETTERS[i]}`}>
                      <span className="text-2xl text-placa-suave sm:text-3xl">BL</span>{BLOCK_LETTERS[i]}
                    </span>
                  </div>
                  <div className="flex flex-col justify-center gap-3 px-5 py-5 sm:px-6">
                    <Icon className="h-6 w-6 text-ciano" aria-hidden />
                    <h3 className="text-xl font-extrabold leading-tight sm:text-2xl">{s.title}</h3>
                  </div>
                </div>
                <p className="mt-5 text-[15px] font-semibold leading-snug text-direcao-funda">{s.highlight}</p>
              </div>

              {/* Conteúdo */}
              <div className="lg:col-span-7">
                <p className="text-lg leading-relaxed text-grafite">{s.description}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex gap-3 leading-snug text-grafite">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-direcao" strokeWidth={3} aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Exemplos">
                  {s.tags.map((t) => (
                    <li key={t} className="rounded border-2 border-placa/20 px-2.5 py-1 text-sm font-semibold text-placa">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {estimatorId && (
                    <button
                      onClick={() => onEstimate(estimatorId)}
                      className="inline-flex h-12 items-center gap-2 rounded-[10px] border-2 border-placa px-5 font-bold text-placa transition-colors duration-150 hover:bg-placa hover:text-placa-texto cursor-pointer"
                    >
                      <Timer className="h-5 w-5" aria-hidden />
                      Estimar prazo
                    </button>
                  )}
                  <a
                    href={whatsappLink(`Olá! Tenho interesse em ${s.title}. Pode me ajudar?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-direcao px-5 font-bold text-white transition-colors duration-150 hover:bg-direcao-funda"
                  >
                    Conversar sobre isto
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);
