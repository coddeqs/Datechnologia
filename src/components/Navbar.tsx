import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Wordmark } from './Wordmark';
import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappLink, DEFAULT_MESSAGE } from '../lib';

const LINKS = [
  { id: 'sobre', label: 'Quem somos' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'prazo', label: 'Estimar prazo' },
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
    <header className="sticky top-0 z-50 bg-concreto-claro/95 border-b-2 border-junta">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Principal">
        <button
          onClick={() => go('home')}
          className="placa flex h-11 items-center px-3.5 text-lg cursor-pointer"
          aria-label="datechnologia, voltar ao início"
        >
          <Wordmark markSize={26} />
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => { e.preventDefault(); go(l.id); }}
                aria-current={activeTab === l.id ? 'location' : undefined}
                className={`rounded-md px-3 py-2 text-[15px] font-semibold transition-colors duration-150 ${
                  activeTab === l.id
                    ? 'bg-placa text-placa-texto'
                    : 'text-grafite-suave hover:bg-concreto-escuro/60 hover:text-grafite'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-11 items-center gap-2 rounded-[10px] bg-direcao px-4 font-bold text-white transition-colors duration-150 hover:bg-direcao-funda"
          >
            <WhatsAppIcon className="h-5 w-5" size={20} />
            WhatsApp
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border-2 border-placa text-placa md:hidden cursor-pointer"
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="menu-movel" className="border-t-2 border-junta bg-concreto-claro px-4 pb-4 pt-2 md:hidden">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => { e.preventDefault(); go(l.id); }}
                className="block border-b border-junta/60 py-3.5 text-lg font-semibold text-grafite"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href={whatsappLink(DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 rounded-[10px] bg-direcao font-bold text-white"
            >
              <WhatsAppIcon className="h-5 w-5" size={20} />
              Falar no WhatsApp
            </a>
          </li>
        </ul>
      )}
    </header>
  );
};
