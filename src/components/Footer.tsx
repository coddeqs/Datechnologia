import React from 'react';
import { PROFILE_INFO } from '../data/content';
import { Mail, Instagram } from 'lucide-react';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#03050e] border-t border-slate-800/80 pt-16 pb-12 overflow-hidden text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid Centered and Balanced */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80 items-start justify-center">
          
          {/* Col 1: Brand info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Logo size={40} />
              <div className="font-extrabold text-xl text-white tracking-tight font-['Space_Grotesk']">
                da<span className="text-cyan-400">technologia</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Desenvolvimento de sites, aplicativos para celular, automações e softwares sob medida para impulsionar seu negócio com rapidez e confiabilidade.
            </p>
            <div className="text-xs font-mono text-cyan-400/80 flex items-center gap-2 pt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>datechnologia © {new Date().getFullYear()} • Soluções em Tecnologia</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-3 sm:pl-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
              Navegação
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-cyan-300 transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-cyan-300 transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-cyan-300 transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-cyan-300 transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
              Contato & Redes
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={PROFILE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-emerald-400 transition-colors group"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" size={16} />
                <span className="font-mono">{PROFILE_INFO.phoneDisplay}</span>
              </a>

              <a
                href={PROFILE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-pink-400 transition-colors group"
              >
                <Instagram className="w-4 h-4 text-pink-400 shrink-0" />
                <span className="font-mono">{PROFILE_INFO.instagramHandle}</span>
              </a>

              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-400 transition-colors group"
              >
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="font-mono">{PROFILE_INFO.email}</span>
              </a>

              <div className="text-xs text-slate-400 pt-1 leading-relaxed">
                Brasília - DF • Atendimento para todo o Brasil
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Centered Copyright */}
        <div className="pt-8 text-center text-xs font-mono text-slate-400">
          <div>
            Todos os direitos reservados © {new Date().getFullYear()} datechnologia.
          </div>
        </div>
      </div>
    </footer>
  );
};
