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
  <section id="contato" className="border-t-2 border-junta bg-concreto-claro/70 py-16 sm:py-24">
    <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
      <div className="lg:col-span-6">
        <h2 className="text-4xl font-black leading-[1.02] tracking-[-0.025em] text-placa sm:text-5xl">
          Chegou ao destino
        </h2>
        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-grafite-suave">
          Atendimento direto e sem burocracia. Conte sua ideia e receba uma orientação técnica personalizada no WhatsApp.
        </p>

        <a
          href={whatsappLink(DEFAULT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="placa-verde lamina group mt-9 flex items-center gap-4 py-6 pl-7 pr-16 sm:py-7"
        >
          <WhatsAppIcon className="h-11 w-11 shrink-0" size={44} />
          <span className="flex flex-col leading-tight">
            <span className="text-2xl font-black sm:text-3xl">WhatsApp</span>
            <span className="codigo mt-1 text-lg text-direcao-clara sm:text-xl">{PROFILE_INFO.phoneDisplay}</span>
          </span>
          <ArrowUpRight className="ml-auto h-8 w-8 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>

        <ul className="mt-8 flex flex-col gap-3 text-[17px] sm:flex-row sm:gap-8">
          <li>
            <a href={`mailto:${PROFILE_INFO.email}`} className="inline-flex items-center gap-2 font-semibold text-placa underline decoration-2 underline-offset-[5px] decoration-junta hover:decoration-placa">
              <Mail className="h-5 w-5" aria-hidden />
              {PROFILE_INFO.email}
            </a>
          </li>
          <li>
            <a href={PROFILE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-placa underline decoration-2 underline-offset-[5px] decoration-junta hover:decoration-placa">
              <Instagram className="h-5 w-5" aria-hidden />
              {PROFILE_INFO.instagramHandle}
            </a>
          </li>
        </ul>
      </div>

      <div className="lg:col-span-6">
        <h3 className="text-xl font-extrabold text-placa">Ou comece por um assunto</h3>
        <ul className="mt-4 grid gap-2.5">
          {TOPICS.map((t) => (
            <li key={t.label}>
              <a
                href={whatsappLink(t.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center justify-between gap-3 rounded-[10px] border-2 border-junta bg-concreto px-4 py-3 font-semibold text-grafite transition-colors duration-150 hover:border-direcao hover:text-direcao-funda"
              >
                {t.label}
                <ArrowRight className="h-5 w-5 shrink-0 text-direcao transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
              </a>
            </li>
          ))}
        </ul>

        <dl className="mt-10 grid gap-5 border-t-2 border-junta pt-6 sm:grid-cols-3">
          <div>
            <dt className="font-extrabold text-placa">Sigilo</dt>
            <dd className="mt-1 text-[15px] leading-snug text-grafite-suave">Confidencialidade sobre a sua ideia.</dd>
          </div>
          <div>
            <dt className="font-extrabold text-placa">Agilidade</dt>
            <dd className="mt-1 text-[15px] leading-snug text-grafite-suave">Retorno rápido em horário comercial.</dd>
          </div>
          <div>
            <dt className="font-extrabold text-placa">Sem intermediários</dt>
            <dd className="mt-1 text-[15px] leading-snug text-grafite-suave">Fale direto com o desenvolvedor.</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
);
