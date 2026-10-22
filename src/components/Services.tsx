import React, { useEffect, useState } from 'react';
import { Layout, Smartphone, Cpu, Wrench, ArrowUpRight, Timer } from 'lucide-react';
import { SERVICES } from '../data/content';
import { SERVICE_TO_ESTIMATOR, SERVICE_PINS, whatsappLink, DEFAULT_MESSAGE } from '../lib';
import { ChipDiagram } from './ChipDiagram';

const ICONS = { Layout, Smartphone, Cpu, Wrench };

interface ServicesProps {
  onEstimate: (estimatorId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onEstimate }) => {
  const [active, setActive] = useState<string>(SERVICES[0].id);

  // A pinagem lateral acompanha a folha que está no centro da tela
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id.replace('servico-', ''));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SERVICES.forEach((s) => {
      const el = document.getElementById(`servico-${s.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <section id="servicos" className="border-b border-cota py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="regua text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">Serviços</h2>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-texto-suave">
          Quatro frentes de trabalho, do site ao sensor. Cada uma com o que entrega, para quem serve e como começar.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Pinagem que acompanha o scroll */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <ChipDiagram pins={SERVICE_PINS} outHref={whatsappLink(DEFAULT_MESSAGE)} activeId={active} className="w-full" />
            </div>
          </div>

          <ol className="space-y-6 lg:col-span-7">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[s.iconName];
              const estimatorId = SERVICE_TO_ESTIMATOR[s.id];
              const on = active === s.id;
              return (
                <li
                  key={s.id}
                  id={`servico-${s.id}`}
                  className={`folha scroll-mt-24 p-6 transition-colors duration-300 sm:p-8 ${on ? 'border-cota-forte' : ''}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-cota-forte text-sinal">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <span className={`mono text-[13px] ${on ? 'text-sinal' : 'text-texto-fraco'}`}>PINO 0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold tracking-[-0.02em] sm:text-[1.75rem]">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-texto-suave">{s.description}</p>

                  {/* Especificação em tabela, como num datasheet */}
                  <table className="mt-6 w-full border-collapse text-[15px]">
                    <tbody>
                      {s.features.map((f) => (
                        <tr key={f} className="border-t border-cota">
                          <td className="w-6 py-3 align-top text-sinal" aria-hidden>
                            <span className="mono">+</span>
                          </td>
                          <td className="py-3 leading-snug">{f}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <p className="mt-5 border-t border-cota pt-5 text-[15px] leading-snug text-texto-suave">
                    <span className="mono mr-2 text-violeta">Aplicações:</span>
                    {s.tags.join(' · ')}
                  </p>
                  <p className="mt-2 text-[15px] font-medium leading-snug text-texto">{s.highlight}</p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={whatsappLink(`Olá! Tenho interesse em ${s.title}. Pode me ajudar?`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="botao-sinal h-11 px-5"
                    >
                      Conversar sobre isto
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                    {estimatorId && (
                      <button onClick={() => onEstimate(estimatorId)} className="botao-linha h-11 px-5 cursor-pointer">
                        <Timer className="h-4 w-4" aria-hidden />
                        Estimar prazo
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
