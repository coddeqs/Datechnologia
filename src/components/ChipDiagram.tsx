import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface ChipPin {
  id: string;
  label: string;
  href: string;
}

interface ChipDiagramProps {
  /** os quatro serviços, na ordem A, B (esquerda) e C, D (direita) */
  pins: ChipPin[];
  outHref: string;
  activeId?: string | null;
  onHover?: (id: string | null) => void;
  /** desenha as trilhas ao montar (tela de carregamento e hero) */
  drawIn?: boolean;
  delay?: number;
  className?: string;
}

// Geometria fixa no módulo de 8px: chip 176×176 no centro de uma folha 560×440
const CHIP = { x: 192, y: 112, s: 176 };
const LEFT_X = 24;
const RIGHT_X = 536;

const traces = [
  // A e B saem pela esquerda, C e D pela direita; cada trilha faz um degrau a 45°
  { side: 'L', pinY: 160, labelY: 96, num: '01' },
  { side: 'L', pinY: 248, labelY: 296, num: '02' },
  { side: 'R', pinY: 160, labelY: 96, num: '03' },
  { side: 'R', pinY: 248, labelY: 296, num: '04' },
] as const;

const tracePath = (t: (typeof traces)[number]) => {
  const dy = t.labelY - t.pinY;
  if (t.side === 'L') {
    const x0 = CHIP.x;
    return `M ${x0} ${t.pinY} H ${x0 - 40} L ${x0 - 40 - Math.abs(dy)} ${t.labelY} H ${LEFT_X + 152}`;
  }
  const x0 = CHIP.x + CHIP.s;
  return `M ${x0} ${t.pinY} H ${x0 + 40} L ${x0 + 40 + Math.abs(dy)} ${t.labelY} H ${RIGHT_X - 152}`;
};

const OUT_PATH = `M ${CHIP.x + CHIP.s / 2} ${CHIP.y + CHIP.s} V 352 H ${CHIP.x + CHIP.s / 2 + 48} V 392`;

export const ChipDiagram: React.FC<ChipDiagramProps> = ({
  pins,
  outHref,
  activeId = null,
  onHover,
  drawIn = false,
  delay = 0,
  className = '',
}) => {
  const reduce = useReducedMotion();
  const draw = drawIn && !reduce;

  const drawProps = (i: number) =>
    draw
      ? {
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay: delay + 0.25 + i * 0.08 },
        }
      : {};

  return (
    <svg viewBox="0 0 560 440" className={className} role="group" aria-label="Diagrama de pinagem dos serviços">
      <defs>
        <pattern id="hachura" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#1e2733" strokeWidth="2" />
        </pattern>
      </defs>

      {/* Trilhas */}
      {traces.map((t, i) => {
        const pin = pins[i];
        const on = activeId === pin.id;
        const d = tracePath(t);
        return (
          <g key={pin.id}>
            <motion.path
              d={d}
              fill="none"
              stroke={on ? '#00f5ff' : '#2c3847'}
              strokeWidth={on ? 2 : 1.5}
              style={{ transition: 'stroke 150ms' }}
              {...drawProps(i)}
            />
            {!reduce && (
              <circle r="3" fill="#00f5ff" opacity={activeId && !on ? 0.25 : 1}>
                <animateMotion dur="2.4s" begin={`${delay + 1 + i * 0.6}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path={d} />
              </circle>
            )}
          </g>
        );
      })}

      {/* Saída: WhatsApp */}
      <motion.path d={OUT_PATH} fill="none" stroke="#00f5ff" strokeWidth="2" {...drawProps(4)} />
      {!reduce && (
        <circle r="3.5" fill="#00f5ff">
          <animateMotion dur="1.6s" begin={`${delay + 1.2}s`} repeatCount="indefinite" path={OUT_PATH} />
        </circle>
      )}

      {/* Corpo do chip */}
      <rect x={CHIP.x} y={CHIP.y} width={CHIP.s} height={CHIP.s} fill="#0f141c" stroke="#2c3847" />
      <rect x={CHIP.x + 8} y={CHIP.y + 8} width={CHIP.s - 16} height={CHIP.s - 16} fill="url(#hachura)" opacity="0.6" />
      <circle cx={CHIP.x + 18} cy={CHIP.y + 18} r="4" fill="#ff6b1a" />
      {/* Pernas do encapsulamento */}
      {Array.from({ length: 8 }).map((_, k) => {
        const p = CHIP.y + 20 + k * 20;
        return (
          <g key={k} fill="#2c3847">
            <rect x={CHIP.x - 8} y={p - 3} width="8" height="6" />
            <rect x={CHIP.x + CHIP.s} y={p - 3} width="8" height="6" />
          </g>
        );
      })}
      <image href="/logo.svg" x={CHIP.x + 40} y={CHIP.y + 34} width="96" height="96" />
      <text x={CHIP.x + CHIP.s / 2} y={CHIP.y + CHIP.s - 16} textAnchor="middle" className="mono" fontSize="11" fill="#93a1b3" letterSpacing="1">
        DTX · BSB/DF
      </text>

      {/* Rótulos dos pinos (links) */}
      {traces.map((t, i) => {
        const pin = pins[i];
        const on = activeId === pin.id;
        const x = t.side === 'L' ? LEFT_X : RIGHT_X - 152;
        return (
          <a
            key={pin.id}
            href={pin.href}
            onMouseEnter={() => onHover?.(pin.id)}
            onMouseLeave={() => onHover?.(null)}
            onFocus={() => onHover?.(pin.id)}
            onBlur={() => onHover?.(null)}
            aria-label={`Pino ${t.num}: ${pin.label}`}
          >
            <rect x={x} y={t.labelY - 20} width="152" height="40" fill={on ? '#003b40' : '#0a0e14'} stroke={on ? '#00f5ff' : '#2c3847'} style={{ transition: 'all 150ms' }} />
            <text x={x + 10} y={t.labelY - 4} className="mono" fontSize="10" fill={on ? '#00f5ff' : '#8592a3'}>
              PINO {t.num}
            </text>
            <text x={x + 10} y={t.labelY + 11} fontSize="13" fontWeight="600" fill="#e6edf3">
              {pin.label}
            </text>
          </a>
        );
      })}

      <a href={outHref} target="_blank" rel="noopener noreferrer" aria-label="Saída: falar no WhatsApp">
        <rect x={CHIP.x + CHIP.s / 2 - 8} y="392" width="128" height="40" fill="#00f5ff" />
        <text x={CHIP.x + CHIP.s / 2 + 2} y="408" className="mono" fontSize="10" fill="#003b40">
          SAÍDA
        </text>
        <text x={CHIP.x + CHIP.s / 2 + 2} y="423" fontSize="13" fontWeight="800" fill="#0a0e14">
          WhatsApp →
        </text>
      </a>
    </svg>
  );
};
