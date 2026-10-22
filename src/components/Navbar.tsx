import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappLink, DEFAULT_MESSAGE } from '../lib';

const LINKS = [
  { id: 'servicos', label: 'Serviços' },
  { id: 'prazo', label: 'Estimar prazo' },
  { id: 'sobre', label: 'Quem somos' },
  { id: 'contato', label: 'Contato' },
];

interface NavbarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [open, setOpen] = useState(false);
  const go = (id: string) => {
    setOpen(false);
    setActiveTab(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-cota bg-base/95">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Principal">
        <button onClick={() => go('home')} className="flex items-center gap-2.5 cursor-pointer" aria-label="datechnologia, voltar ao início">
          <img src="/logo.svg" alt="" width={30} height={30} draggable={false} />
          <span className="mono text-[17px] font-medium tracking-tight">
            da<span className="text-sinal">technologia</span>
          </span>
        </button>

        <ul className="hidden items-center md:flex">
          {LINKS.map((l) => {
            const on = activeTab === l.id;
            return (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => { e.preventDefault(); go(l.id); }}
                  aria-current={on ? 'location' : undefined}
                  className={`relative flex h-16 items-center px-4 text-[15px] font-medium transition-colors duration-150 ${
                    on ? 'text-texto' : 'text-texto-suave hover:text-texto'
                  }`}
                >
                  {l.label}
                  <span className={`absolute inset-x-4 bottom-0 h-0.5 bg-sinal transition-transform duration-200 ${on ? 'scale-x-100' : 'scale-x-0'}`} aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a href={whatsappLink(DEFAULT_MESSAGE)} target="_blank" rel="noopener noreferrer" className="botao-sinal hidden h-10 px-4 text-[15px] sm:inline-flex">
            <WhatsAppIcon className="h-[18px] w-[18px]" size={18} />
            WhatsApp
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center border border-cota-forte md:hidden cursor-pointer"
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="menu-movel" className="border-t border-cota bg-base px-4 pb-4 md:hidden">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); go(l.id); }} className="block border-b border-cota py-4 text-lg font-medium">
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a href={whatsappLink(DEFAULT_MESSAGE)} target="_blank" rel="noopener noreferrer" className="botao-sinal h-12 w-full justify-center">
              <WhatsAppIcon className="h-5 w-5" size={20} />
              Falar no WhatsApp
            </a>
          </li>
        </ul>
      )}
    </header>
  );
};
