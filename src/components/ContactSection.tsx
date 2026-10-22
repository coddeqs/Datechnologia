import React from 'react';
import { Mail, Instagram, ArrowUpRight, ArrowRight } from 'lucide-react';
import { PROFILE_INFO } from '../data/content';
import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappLink, DEFAULT_MESSAGE } from '../lib';

const TOPICS = [
  { label: 'Orçamento de aplicativo', msg: 'Olá! Gostaria de um orçamento para desenvolvimento de aplicativo.' },
  { label: 'Criação de site ou plataforma web', msg: 'Olá! Gostaria de um orçamento para criação de site ou plataforma web.' },
  { label: 'Automação com sensores e equipamentos', msg: 'Olá! Tenho um projeto de automação com sensores e equipamentos.' },
  { label: 'Corrigir ou melhorar um sistema', msg: 'Olá! Preciso de ajuda para corrigir ou melhorar um sistema que já uso.' },
];

export const ContactSection: React.FC = () => (
  <section id="contato" className="py-20 sm:py-28">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="folha grid gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
        <div className="lg:col-span-6">
          <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-6xl">
            Vamos tirar sua ideia <span className="text-sinal">do papel</span>
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-texto-suave">
            Atendimento direto e sem burocracia. Conte o que você precisa e receba uma orientação técnica no WhatsApp.
          </p>
          <a href={whatsappLink(DEFAULT_MESSAGE)} target="_blank" rel="noopener noreferrer" className="botao-sinal mt-9 h-16 px-7 text-xl">
            <WhatsAppIcon className="h-7 w-7" size={28} />
            <span className="flex flex-col items-start leading-tight">
              <span className="font-extrabold">Falar no WhatsApp</span>
              <span className="mono text-sm font-normal">{PROFILE_INFO.phoneDisplay}</span>
            </span>
            <ArrowUpRight className="ml-2 h-6 w-6" aria-hidden />
          </a>
          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-8">
            <li>
              <a href={`mailto:${PROFILE_INFO.email}`} className="inline-flex items-center gap-2 text-texto-suave transition-colors hover:text-sinal">
                <Mail className="h-4 w-4" aria-hidden />
                <span className="mono text-[15px]">{PROFILE_INFO.email}</span>
              </a>
            </li>
            <li>
              <a href={PROFILE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-texto-suave transition-colors hover:text-sinal">
                <Instagram className="h-4 w-4" aria-hidden />
                <span className="mono text-[15px]">{PROFILE_INFO.instagramHandle}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <h3 className="text-lg font-semibold">Ou comece por um assunto</h3>
          <ul className="mt-3 border-t border-cota">
            {TOPICS.map((t) => (
              <li key={t.label}>
                <a
                  href={whatsappLink(t.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center justify-between gap-3 border-b border-cota px-1 py-3 text-lg font-medium transition-colors duration-150 hover:text-sinal"
                >
                  {t.label}
                  <ArrowRight className="h-5 w-5 shrink-0 text-texto-fraco transition-all duration-150 group-hover:translate-x-1 group-hover:text-sinal" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid gap-5 sm:grid-cols-3">
            {[
              ['Sigilo', 'Confidencialidade sobre a sua ideia.'],
              ['Agilidade', 'Retorno rápido em horário comercial.'],
              ['Sem intermediários', 'Fale direto com o desenvolvedor.'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-semibold">{k}</dt>
                <dd className="mt-1 text-[15px] leading-snug text-texto-suave">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);
