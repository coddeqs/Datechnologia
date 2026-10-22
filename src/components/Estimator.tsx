import React, { useMemo } from 'react';
import { Globe, Smartphone, Monitor, Cpu, Layers, Check, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ESTIMATOR_SERVICES, ESTIMATOR_FEATURES } from '../data/content';
import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappLink } from '../lib';

const ICONS = { Globe, Smartphone, Monitor, Cpu, Layers } as const;

interface EstimatorProps {
  serviceId: string;
  onServiceChange: (id: string) => void;
  features: string[];
  onFeaturesChange: (ids: string[]) => void;
}

export const Estimator: React.FC<EstimatorProps> = ({ serviceId, onServiceChange, features, onFeaturesChange }) => {
  const reduce = useReducedMotion();
  const service = ESTIMATOR_SERVICES.find((s) => s.id === serviceId) ?? ESTIMATOR_SERVICES[0];
  const chosen = ESTIMATOR_FEATURES.filter((f) => features.includes(f.id));

  const days = useMemo(
    () => Math.round(chosen.reduce((acc, f) => acc * f.factor, service.baseDays)),
    [chosen, service],
  );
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
    <section id="prazo" className="border-t-2 border-junta py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-12">
          <h2 className="text-4xl font-black leading-[1.02] tracking-[-0.025em] text-placa sm:text-5xl lg:col-span-5">
            Quanto tempo leva?
          </h2>
          <p className="max-w-[60ch] text-lg leading-relaxed text-grafite-suave lg:col-span-7 lg:pt-2">
            Escolha o tipo de projeto e o que ele precisa ter. O prazo aparece na hora e você pode mandar o resumo pelo WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <fieldset>
              <legend className="text-xl font-extrabold text-placa">1. Tipo de projeto</legend>
              <div className="mt-4 grid gap-2.5">
                {ESTIMATOR_SERVICES.map((s) => {
                  const Icon = ICONS[s.icon as keyof typeof ICONS];
                  const active = s.id === service.id;
                  return (
                    <label
                      key={s.id}
                      className={`flex min-h-14 cursor-pointer items-center gap-3.5 rounded-[10px] border-2 px-4 py-3 transition-colors duration-150 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-direcao has-[:focus-visible]:outline-offset-2 ${
                        active ? 'border-placa bg-placa text-placa-texto' : 'border-junta bg-concreto-claro text-grafite hover:border-placa/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="servico"
                        value={s.id}
                        checked={active}
                        onChange={() => onServiceChange(s.id)}
                        className="sr-only"
                      />
                      <Icon className={`h-5 w-5 shrink-0 ${active ? 'text-ciano' : 'text-placa'}`} aria-hidden />
                      <span className="font-semibold leading-snug">{s.name}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-xl font-extrabold text-placa">2. O que ele precisa ter</legend>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {ESTIMATOR_FEATURES.map((f) => {
                  const on = features.includes(f.id);
                  return (
                    <label
                      key={f.id}
                      className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-[10px] border-2 px-4 py-3 transition-colors duration-150 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-direcao has-[:focus-visible]:outline-offset-2 ${
                        on ? 'border-direcao bg-direcao-clara text-direcao-funda' : 'border-junta bg-concreto-claro text-grafite hover:border-direcao/50'
                      }`}
                    >
                      <input type="checkbox" checked={on} onChange={() => toggle(f.id)} className="sr-only" />
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${
                          on ? 'border-direcao bg-direcao text-white' : 'border-grafite-suave/50 bg-white'
                        }`}
                        aria-hidden
                      >
                        {on && <Check className="h-4 w-4" strokeWidth={3} />}
                      </span>
                      <span className="font-semibold leading-snug">{f.name}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Placa de resultado */}
          <div className="lg:col-span-5">
            <div className="placa sticky top-24 p-7 sm:p-9" aria-live="polite">
              <p className="flex items-baseline gap-3">
                <motion.span
                  key={days}
                  initial={reduce ? false : { y: -10, opacity: 0.2 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
                  className="codigo text-7xl font-bold leading-none text-ciano sm:text-8xl"
                >
                  {days}
                </motion.span>
                <span className="text-2xl font-extrabold">dias úteis de prazo estimado</span>
              </p>
              <p className="codigo mt-2 text-placa-suave">≈ {weeks} {weeks === 1 ? 'semana' : 'semanas'}</p>

              <dl className="mt-7 space-y-3 border-t-2 border-white/15 pt-6 text-[15px]">
                <div>
                  <dt className="text-placa-suave">Projeto</dt>
                  <dd className="font-semibold">{service.name}</dd>
                </div>
                <div>
                  <dt className="text-placa-suave">Recursos</dt>
                  <dd className="font-semibold">{chosen.length ? chosen.map((f) => f.name).join(', ') : 'Só o essencial'}</dd>
                </div>
              </dl>

              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex h-14 items-center justify-center gap-2.5 rounded-[10px] bg-direcao px-5 text-lg font-bold text-white ring-2 ring-white/80 transition-colors duration-150 hover:bg-direcao-funda"
              >
                <WhatsAppIcon className="h-6 w-6" size={24} />
                Enviar no WhatsApp
                <ArrowUpRight className="h-5 w-5" aria-hidden />
              </a>
              <p className="mt-4 text-sm leading-relaxed text-placa-suave">
                É uma estimativa inicial. O prazo final é combinado depois de entender o seu projeto em detalhe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
