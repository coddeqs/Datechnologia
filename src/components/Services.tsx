import React from 'react';
import { SERVICES } from '../data/content';
import { PROFILE_INFO } from '../data/content';
import { Layout, Smartphone, Cpu, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-6 h-6 sm:w-7 sm:h-7 text-cyan-400" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 sm:w-7 sm:h-7 text-blue-400" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 sm:w-7 sm:h-7 text-purple-400" />;
      case 'Wrench':
      default:
        return <Wrench className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-400" />;
    }
  };

  return (
    <section id="servicos" className="relative py-16 sm:py-24 border-t border-slate-800/80">
      {/* Glow ambient */}
      <div className="glow-ambient w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-cyan-600/10 top-1/3 -left-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3 sm:mb-4">
            Serviços & <span className="text-gradient-blue">Soluções</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed">
            Criação de sites profissionais, aplicativos para celular, automações com equipamentos e melhorias em sistemas existentes. Soluções diretas e funcionais para impulsionar seu negócio.
          </p>
        </div>

        {/* Services Grid - Optimized for Mobile and Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="glass-panel p-5 sm:p-7 md:p-8 flex flex-col justify-between rounded-2xl border border-slate-800/90 hover:border-cyan-500/40 transition-all duration-300 group bg-slate-900/60"
            >
              <div>
                {/* Header Icon + Title */}
                <div className="flex items-center justify-between gap-3 mb-4 sm:mb-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-slate-900/95 border border-slate-700/80 flex items-center justify-center shadow-lg group-hover:scale-105 group-hover:border-cyan-500/50 transition-all shrink-0">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-colors">
                    {service.id.toUpperCase()}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5">
                  {service.description}
                </p>

                {/* Features list */}
                <div className="space-y-2 sm:space-y-2.5 mb-4 sm:mb-6 pt-3 sm:pt-4 border-t border-slate-800/80">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 sm:gap-2.5 text-xs text-slate-300 leading-snug">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4 sm:mb-6">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-slate-950/80 border border-slate-800 text-[10px] sm:text-[11px] font-mono text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button - WhatsApp direct */}
              <div className="pt-3 sm:pt-4 border-t border-slate-800/80 mt-2">
                <button
                  onClick={() => onSelectService(service.title)}
                  className="w-full inline-flex items-center justify-center gap-2 sm:gap-2.5 py-3 sm:py-3.5 px-4 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 hover:border-emerald-400 text-emerald-300 text-xs sm:text-sm font-semibold transition-all cursor-pointer group/btn active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400" size={16} />
                  <span>Conversar sobre esse serviço</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

