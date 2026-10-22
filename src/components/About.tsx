import React from 'react';

const PILOTIS = [
  {
    title: 'Sob medida',
    text: 'Cada projeto parte da sua necessidade real, não de um modelo pronto.',
  },
  {
    title: 'Direto, sem repasse',
    text: 'Você conversa com quem planeja e escreve o código, sem intermediários.',
  },
  {
    title: 'Acompanhamento',
    text: 'Transparência durante o processo e suporte depois da entrega.',
  },
];

export const About: React.FC = () => (
  <section id="sobre" className="border-t-2 border-junta py-16 sm:py-24">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
      <div className="lg:col-span-5">
        <h2 className="text-4xl font-black leading-[1.02] tracking-[-0.025em] text-placa sm:text-5xl">
          Quem atende é quem desenvolve
        </h2>
      </div>
      <div className="space-y-5 text-lg leading-relaxed text-grafite lg:col-span-7">
        <p>
          A <strong className="font-bold text-placa">datechnologia</strong> desenvolve soluções digitais sob medida com uma missão clara:
          ajudar profissionais, comércios e empresas a transformar ideias e necessidades do dia a dia em sistemas que funcionam de verdade.
        </p>
        <p className="text-grafite-suave">
          Do visual de sites e aplicativos até a integração de sistemas com sensores e automação: entendemos sua meta, planejamos a melhor
          solução e acompanhamos todo o processo com transparência e agilidade.
        </p>
      </div>

      {/* Pilotis: três pilares que sustentam o trabalho */}
      <ul className="grid gap-8 pt-4 sm:grid-cols-3 lg:col-span-12">
        {PILOTIS.map((p) => (
          <li key={p.title} className="border-t-[6px] border-placa pt-5">
            <h3 className="text-xl font-extrabold text-placa">{p.title}</h3>
            <p className="mt-2 leading-relaxed text-grafite-suave">{p.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
