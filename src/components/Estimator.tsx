import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ESTIMATOR_SERVICES, ESTIMATOR_FEATURES } from '../data/content';
import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappLink } from '../lib';

interface EstimatorProps {
  serviceId: string;
  onServiceChange: (id: string) => void;
  features: string[];
  onFeaturesChange: (ids: string[]) => void;
}

const W = 520;
const H = 220;
const PAD = { l: 40, r: 16, t: 16, b: 28 };

/** Curva característica: como cada recurso escolhido empurra o prazo */
const Curve: React.FC<{ points: number[]; ghost: number[]; max: number }> = ({ points, ghost, max }) => {
  const reduce = useReducedMotion();
  const n = points.length;
  const x = (i: number) => PAD.l + (i / Math.max(1, n - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => H - PAD.b - (v / max) * (H - PAD.t - PAD.b);
  const path = (vs: number[]) => vs.map((v, i) => (i === 0 ? `M ${x(0)} ${y(v)}` : `H ${x(i)} V ${y(v)}`)).join(' ');
  const d = path(points);
  const ticks = [0, Math.round(max / 2), max];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Prazo: ${points[n - 1]} de até ${max} dias úteis`}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke="#1e2733" />
          <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#8592a3" className="mono">
            {t}
          </text>
        </g>
      ))}
      <path d={path(ghost)} fill="none" stroke="#2c3847" strokeWidth="1.5" strokeDasharray="4 4" />
      <motion.path
        key={d}
        d={d}
        fill="none"
        stroke="#00f5ff"
        strokeWidth="2"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
      <rect x={x(n - 1) - 4} y={y(points[n - 1]) - 4} width="8" height="8" fill="#00f5ff" />
      <text x={W - PAD.r} y={H - 8} textAnchor="end" fontSize="11" fill="#8592a3" className="mono">
        todos os recursos →
      </text>
    </svg>
  );
};

export const Estimator: React.FC<EstimatorProps> = ({ serviceId, onServiceChange, features, onFeaturesChange }) => {
  const reduce = useReducedMotion();
  const service = ESTIMATOR_SERVICES.find((s) => s.id === serviceId) ?? ESTIMATOR_SERVICES[0];
  const chosen = ESTIMATOR_FEATURES.filter((f) => features.includes(f.id));

  // Eixo x: todos os recursos na ordem da lista; os não escolhidos mantêm o prazo (degrau plano)
  const ghost = ESTIMATOR_FEATURES.reduce<number[]>((acc, f) => [...acc, acc[acc.length - 1] * f.factor], [service.baseDays]).map(Math.round);
  const points = ESTIMATOR_FEATURES.reduce<number[]>(
    (acc, f) => [...acc, acc[acc.length - 1] * (features.includes(f.id) ? f.factor : 1)],
    [service.baseDays],
  ).map(Math.round);
  const days = points[points.length - 1];
  const maxPossible = ghost[ghost.length - 1];
  const weeks = Math.max(1, Math.round(days / 5));

  const toggle = (id: string) =>
    onFeaturesChange(features.includes(id) ? features.filter((f) => f !== id) : [...features, id]);

  const message = [
    'Olá! Montei uma estimativa no site da datechnologia:',
    `• Projeto: ${service.name}`,
    chosen.length ? `• Recursos: ${chosen.map((f) => f.name).join('; ')}` : '• Recursos: só o essencial',
    `• Prazo estimado: cerca de ${days} dias úteis`,
    'Podemos conversar?',
  ].join('\n');

  return (
    <section id="prazo" className="border-b border-cota py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="regua text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">Quanto tempo leva?</h2>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-texto-suave">
          Ajuste os parâmetros do seu projeto e veja a curva de prazo responder. Depois é só mandar o resumo pelo WhatsApp.
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <fieldset>
              <legend className="mono text-[13px] text-texto-suave">TIPO DE PROJETO</legend>
              <div className="mt-3 border-t border-cota">
                {ESTIMATOR_SERVICES.map((s) => {
                  const on = s.id === service.id;
                  return (
                    <label
                      key={s.id}
                      className={`flex min-h-14 cursor-pointer items-center justify-between gap-4 border-b border-cota px-3 py-3 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sinal ${
                        on ? 'bg-sinal-fundo/50 text-texto' : 'text-texto-suave hover:bg-folha hover:text-texto'
                      }`}
                    >
                      <input type="radio" name="servico" value={s.id} checked={on} onChange={() => onServiceChange(s.id)} className="sr-only" />
                      <span className="flex items-center gap-3">
                        <span className={`h-3 w-3 shrink-0 border ${on ? 'border-sinal bg-sinal' : 'border-cota-forte'}`} aria-hidden />
                        <span className="font-medium leading-snug">{s.name}</span>
                      </span>
                      <span className={`mono shrink-0 text-[13px] ${on ? 'text-sinal' : 'text-texto-fraco'}`}>{s.baseDays} d</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mono text-[13px] text-texto-suave">RECURSOS</legend>
              <div className="mt-3 border-t border-cota">
                {ESTIMATOR_FEATURES.map((f) => {
                  const on = features.includes(f.id);
                  return (
                    <label
                      key={f.id}
                      className={`flex min-h-14 cursor-pointer items-center justify-between gap-4 border-b border-cota px-3 py-3 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sinal ${
                        on ? 'bg-sinal-fundo/50 text-texto' : 'text-texto-suave hover:bg-folha hover:text-texto'
                      }`}
                    >
                      <input type="checkbox" checked={on} onChange={() => toggle(f.id)} className="sr-only" />
                      <span className="flex items-center gap-3">
                        <span className={`flex h-4 w-4 shrink-0 items-center justify-center border ${on ? 'border-sinal bg-sinal' : 'border-cota-forte'}`} aria-hidden>
                          {on && <span className="h-1.5 w-1.5 bg-base" />}
                        </span>
                        <span className="font-medium leading-snug">{f.name}</span>
                      </span>
                      <span className={`mono shrink-0 text-[13px] ${on ? 'text-sinal' : 'text-texto-fraco'}`}>
                        +{Math.round((f.factor - 1) * 100)}%
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="lg:col-span-5">
            <div className="folha sticky top-24 p-6 sm:p-8" aria-live="polite">
              <p className="flex items-baseline gap-3">
                <motion.span
                  key={days}
                  initial={reduce ? false : { y: -8, opacity: 0.3 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="mono text-7xl font-medium leading-none tracking-[-0.04em] text-sinal sm:text-8xl"
                >
                  {days}
                </motion.span>
                <span className="text-xl font-semibold">dias úteis</span>
              </p>
              <p className="mono mt-2 text-[13px] text-texto-suave">≈ {weeks} {weeks === 1 ? 'semana' : 'semanas'} · estimativa inicial</p>

              <div className="mt-6 border-t border-cota pt-4">
                <Curve points={points} ghost={ghost} max={maxPossible} />
              </div>

              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="botao-sinal mt-6 h-14 w-full justify-center text-lg">
                <WhatsAppIcon className="h-6 w-6" size={24} />
                Enviar no WhatsApp
                <ArrowUpRight className="h-5 w-5" aria-hidden />
              </a>
              <p className="mt-4 text-sm leading-relaxed text-texto-suave">
                O prazo final é combinado depois de entender o seu projeto em detalhe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
