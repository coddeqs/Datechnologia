import React from 'react';

interface WordmarkProps {
  className?: string;
  markSize?: number;
  showMark?: boolean;
}

/** Logo oficial (public/logo.svg) + nome em minúsculas, sempre sobre placa escura */
export const Wordmark: React.FC<WordmarkProps> = ({ className = '', markSize = 36, showMark = true }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    {showMark && (
      <img src="/logo.svg" alt="" width={markSize} height={markSize} className="shrink-0" draggable={false} />
    )}
    <span className="codigo font-bold tracking-tight leading-none">
      <span className="text-placa-texto">da</span>
      <span className="text-ciano">technologia</span>
    </span>
  </span>
);
