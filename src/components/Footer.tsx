import React from 'react';
import { PROFILE_INFO } from '../data/content';

export const Footer: React.FC = () => (
  <footer className="border-t border-cota">
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
      <div className="flex items-center gap-2.5">
        <img src="/logo.svg" alt="" width={26} height={26} draggable={false} />
        <span className="mono text-[15px]">
          da<span className="text-sinal">technologia</span>
        </span>
        <span className="text-[15px] text-texto-fraco">· {PROFILE_INFO.title}</span>
      </div>
      <p className="mono text-[13px] text-texto-fraco">
        {PROFILE_INFO.location} · © {new Date().getFullYear()}
      </p>
    </div>
  </footer>
);
