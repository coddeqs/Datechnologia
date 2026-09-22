import React from 'react';
import { Laptop, Cpu, ShieldCheck, Terminal, Zap, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="sobre" className="relative py-16 sm:py-24 border-t border-slate-800/80">
      {/* Background glow */}
      <div className="glow-ambient w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] bg-blue-600/10 top-1/4 -right-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3 sm:mb-4">
            Sobre a <span className="text-gradient-cyan">datechnologia</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed">
            Compromisso com desenvolvimento de software de alta qualidade, clareza na comunicação e foco em resolver necessidades reais.
          </p>
        </div>

        {/* Grid: Bio + Core Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          
          {/* Left Bio Card */}
          <div className="lg:col-span-7 flex flex-col justify-between glass-panel rounded-2xl p-5 sm:p-8 border border-slate-800 bg-slate-900/60">
            <div className="space-y-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed">
              <p>
                Sou <strong className="text-white font-semibold">Davi Marçal</strong>, desenvolvedor de software e criador da <strong className="text-cyan-400 font-semibold">datechnologia</strong>. Minha missão é ajudar profissionais, comércios e empresas a transformarem ideias e necessidades operacionais em soluções digitais que funcionam de verdade.
              </p>
              <p className="text-slate-400 text-xs sm:text-base">
                Trabalho desde o desenvolvimento visual de sites e aplicativos fáceis de usar até a integração inteligente de sistemas com sensores e automação. Você conta com um profissional dedicado que entende sua meta, planeja a melhor solução e acompanha todo o processo com transparência e agilidade.
              </p>
              <div className="p-3.5 sm:p-4 rounded-xl bg-slate-950/80 border border-cyan-500/20 text-xs sm:text-sm text-cyan-200 font-mono flex items-start gap-3">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  "Atendimento direto, código bem construído e foco total em entregar uma solução que gere retorno e economia de tempo para você."
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-slate-800/80 text-center sm:text-left">
              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="text-lg sm:text-2xl font-extrabold text-white font-mono">100%</div>
                <div className="text-[11px] sm:text-xs text-slate-400">Personalizado</div>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="text-lg sm:text-2xl font-extrabold text-cyan-400 font-mono">Direto</div>
                <div className="text-[11px] sm:text-xs text-slate-400">Sem Repasse</div>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="text-lg sm:text-2xl font-extrabold text-emerald-400 font-mono">Garantia</div>
                <div className="text-[11px] sm:text-xs text-slate-400">Suporte Total</div>
              </div>
            </div>
          </div>

          {/* Right Highlights Bento Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 sm:gap-4">
            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-800 flex-1 flex flex-col justify-center hover:border-slate-700 transition-colors bg-slate-900/60">
              <div className="flex items-center gap-3 mb-2 sm:mb-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                  <Laptop className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">Sites, Sistemas e Apps</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Telas modernas e responsivas que se adaptam perfeitamente a computadores, tablets e smartphones (Android e iOS) para que seus clientes naveguem com conforto.
              </p>
            </div>

            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-800 flex-1 flex flex-col justify-center hover:border-slate-700 transition-colors bg-slate-900/60">
              <div className="flex items-center gap-3 mb-2 sm:mb-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                  <Cpu className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">Automação e Conectividade</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Integração entre sistemas digitais e equipamentos físicos ou sensores para controle à distância, relatórios e eliminação de tarefas manuais.
              </p>
            </div>

            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-800 flex-1 flex flex-col justify-center hover:border-slate-700 transition-colors bg-slate-900/60">
              <div className="flex items-center gap-3 mb-2 sm:mb-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">Segurança e Confiabilidade</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Entrega de soluções protegidas, código organizado para expansões futuras e garantia de assistência para que você nunca fique na mão.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
