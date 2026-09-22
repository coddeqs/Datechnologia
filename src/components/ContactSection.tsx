import React from 'react';
import { PROFILE_INFO } from '../data/content';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Mail, ArrowUpRight, Clock, Shield, UserCheck, Instagram } from 'lucide-react';

interface ContactSectionProps {
  initialService?: string;
  initialMessage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialMessage = '',
}) => {
  const handleQuickWhatsApp = (presetMsg?: string) => {
    const message = presetMsg || initialMessage || `Olá! Vim através do site datechnologia e gostaria de conversar sobre um projeto de tecnologia.`;
    window.open(`${PROFILE_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="contato" className="relative py-16 sm:py-24 border-t border-slate-800/80">
      {/* Glow ambient background */}
      <div className="glow-ambient w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-cyan-600/10 -top-20 -right-20" />
      <div className="glow-ambient w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-emerald-600/10 -bottom-20 -left-20" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3 sm:mb-4">
            Entre em <span className="text-gradient-cyan">Contato</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base lg:text-lg leading-relaxed">
            Atendimento direto e sem burocracia. Tire suas dúvidas, apresente sua ideia e receba uma orientação técnica personalizada diretamente no WhatsApp.
          </p>
        </div>

        {/* Centralized WhatsApp Container */}
        <div className="glass-panel p-5 sm:p-10 rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-[#061a14]/90 via-slate-900/90 to-[#04120e] shadow-2xl text-center flex flex-col items-center">
          
          {/* WhatsApp Pulsing Icon */}
          <div className="relative mb-5 sm:mb-6 mt-2">
            <div className="w-18 h-18 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-2xl shadow-emerald-950">
              <WhatsAppIcon className="w-9 h-9 sm:w-12 sm:h-12 text-emerald-400" size={44} />
            </div>
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-emerald-400 ring-4 ring-[#050714] animate-pulse"></span>
          </div>

          <h3 className="text-xl sm:text-3xl font-bold text-white mb-2">
            Atendimento Direto no WhatsApp
          </h3>
          
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mb-6 sm:mb-8 leading-relaxed px-1">
            Clique no botão abaixo para iniciar uma conversa imediata e formalizar seu projeto com agilidade e clareza.
          </p>

          {/* Quick Preset Buttons */}
          <div className="w-full max-w-lg space-y-2.5 mb-6 sm:mb-8">
            <div className="text-[11px] font-mono text-slate-400 text-left uppercase tracking-wider px-1">
              Assuntos frequentes para iniciar:
            </div>
            <button
              onClick={() => handleQuickWhatsApp('Olá! Gostaria de um orçamento para desenvolvimento de Aplicativo Mobile.')}
              className="w-full py-3 px-3.5 sm:px-4 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-mono text-left transition-all flex items-center justify-between cursor-pointer active:scale-[0.99]"
            >
              <span className="truncate mr-2">Orçamento para Aplicativo Mobile</span>
              <ArrowUpRight className="w-4 h-4 opacity-70 shrink-0" />
            </button>
            <button
              onClick={() => handleQuickWhatsApp('Olá! Gostaria de um orçamento para Criação de Site ou Plataforma Web.')}
              className="w-full py-3 px-3.5 sm:px-4 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-mono text-left transition-all flex items-center justify-between cursor-pointer active:scale-[0.99]"
            >
              <span className="truncate mr-2">Criação de Site ou Plataforma Web</span>
              <ArrowUpRight className="w-4 h-4 opacity-70 shrink-0" />
            </button>
            <button
              onClick={() => handleQuickWhatsApp('Olá! Tenho um projeto de Automação com Sensores e Equipamentos para desenvolver.')}
              className="w-full py-3 px-3.5 sm:px-4 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-mono text-left transition-all flex items-center justify-between cursor-pointer active:scale-[0.99]"
            >
              <span className="truncate mr-2">Automação com Sensores e Equipamentos</span>
              <ArrowUpRight className="w-4 h-4 opacity-70 shrink-0" />
            </button>
          </div>

          {/* Main WhatsApp CTA Button - Perfectly adjusted for Mobile & Desktop */}
          <a
            href={PROFILE_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full max-w-lg px-4 sm:px-6 py-3.5 sm:py-4.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-all shadow-xl shadow-emerald-950/60 hover:shadow-emerald-500/40 flex items-center justify-between sm:justify-center gap-3 cursor-pointer group active:scale-[0.98]"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-950/10 flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 text-slate-950" size={24} />
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center sm:gap-2 text-left sm:text-center flex-1 sm:flex-initial leading-tight">
              <span className="text-sm sm:text-base font-extrabold tracking-tight">Falar no WhatsApp</span>
              <span className="hidden sm:inline text-slate-950/40 font-bold">•</span>
              <span className="text-xs sm:text-base font-mono sm:font-sans font-semibold text-slate-950/90">{PROFILE_INFO.phoneDisplay}</span>
            </div>

            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-auto sm:ml-0" />
          </a>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-emerald-400/90 mt-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Atendimento Online
            </span>
            <span>•</span>
            <span>Resposta Rápida</span>
          </div>

          {/* Direct Email & Instagram fallbacks */}
          <div className="mt-6 pt-6 border-t border-slate-800/80 w-full max-w-lg flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400">
            <a
              href={PROFILE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors font-mono"
            >
              <Instagram className="w-4 h-4" />
              <span>{PROFILE_INFO.instagramHandle}</span>
            </a>

            <span className="hidden sm:inline text-slate-700">•</span>

            <a
              href={`mailto:${PROFILE_INFO.email}`}
              className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200 transition-colors font-mono"
            >
              <Mail className="w-4 h-4" />
              <span>{PROFILE_INFO.email}</span>
            </a>
          </div>

        </div>

        {/* Quality & Trust Badges Card */}
        <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-800/80 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
            <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
            <span><strong className="text-white">Sigilo & NDA</strong>: Confidencialidade garantida.</span>
          </div>
          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
            <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
            <span><strong className="text-white">Agilidade</strong>: Retorno rápido em horário comercial.</span>
          </div>
          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
            <UserCheck className="w-4 h-4 text-cyan-400 shrink-0" />
            <span><strong className="text-white">Sem Intermediários</strong>: Fale direto com o desenvolvedor.</span>
          </div>
        </div>

      </div>
    </section>
  );
};
