import React from 'react';
import { PROFILE_INFO } from '../data/content';
import { Wordmark } from './Wordmark';

export const Footer: React.FC = () => (
  <footer className="bg-placa text-placa-texto">
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
      <div>
        <Wordmark markSize={34} className="text-xl" />
        <p className="mt-3 text-[15px] text-placa-suave">{PROFILE_INFO.title}</p>
      </div>
      <div className="text-[15px] text-placa-suave md:text-right">
        <p>{PROFILE_INFO.location}</p>
        <p className="mt-1">© {new Date().getFullYear()} datechnologia</p>
      </div>
    </div>
  </footer>
);
