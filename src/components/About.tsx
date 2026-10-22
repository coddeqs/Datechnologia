import React from 'react';

const SPECS = [
  { k: 'Desenvolvimento', v: 'Sob medida, a partir da sua necessidade real' },
  { k: 'Atendimento', v: 'Direto com quem desenvolve, sem repasse' },
  { k: 'Cobertura', v: 'Do site e do app ao sensor e à automação' },
  { k: 'Acompanhamento', v: 'Transparência no processo e suporte depois da entrega' },
];

export const About: React.FC = () => (
  <section id="sobre" className="border-b border-cota py-20 sm:py-28">
    <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
      <div className="lg:col-span-5">
        <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-5xl">
          Quem atende é <span className="text-sinal">quem desenvolve</span>
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-texto-suave">
          A datechnologia desenvolve soluções digitais sob medida para ajudar profissionais, comércios e empresas a transformar
          ideias e necessidades do dia a dia em sistemas que funcionam de verdade.
        </p>
      </div>

      {/* Características, no formato de tabela de especificação */}
      <dl className="lg:col-span-7 lg:col-start-6 lg:pt-2">
        {SPECS.map((s) => (
          <div key={s.k} className="grid gap-1 border-t border-cota py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
            <dt className="mono text-[13px] uppercase text-texto-fraco sm:pt-1">{s.k}</dt>
            <dd className="text-lg font-medium leading-snug">{s.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
