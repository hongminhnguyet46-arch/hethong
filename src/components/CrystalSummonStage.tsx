import type { ReactNode } from 'react';
import {
  CRYSTAL_PEDESTAL_BOTTOM_SRC,
  CRYSTAL_PEDESTAL_TOP_SRC,
} from '../data/worldData';
import type { RoleplayCharacter } from '../types/system';

interface GlassAura {
  glow: string;
  pool: string;
  beam: string;
  spark: string;
}

const AURA_GLASS_MAP: Record<string, GlassAura> = {
  gold: {
    glow: 'rgba(253, 224, 71, 0.52)',
    pool: 'rgba(254, 240, 138, 0.56)',
    beam: 'rgba(255, 251, 235, 0.34)',
    spark: '#fffbe6',
  },
  'yellow-orange': {
    glow: 'rgba(251, 191, 36, 0.48)',
    pool: 'rgba(253, 186, 116, 0.52)',
    beam: 'rgba(255, 247, 237, 0.30)',
    spark: '#fffbeb',
  },
  red: {
    glow: 'rgba(244, 63, 94, 0.46)',
    pool: 'rgba(254, 202, 202, 0.50)',
    beam: 'rgba(255, 241, 242, 0.28)',
    spark: '#fff1f2',
  },
  'orange-red': {
    glow: 'rgba(249, 115, 22, 0.48)',
    pool: 'rgba(253, 186, 116, 0.52)',
    beam: 'rgba(255, 247, 237, 0.30)',
    spark: '#fff7ed',
  },
  'red-orange-yellow': {
    glow: 'rgba(249, 115, 22, 0.48)',
    pool: 'rgba(254, 240, 138, 0.52)',
    beam: 'rgba(255, 251, 235, 0.30)',
    spark: '#fffbeb',
  },
  'blue-white': {
    glow: 'rgba(56, 189, 248, 0.52)',
    pool: 'rgba(186, 230, 253, 0.56)',
    beam: 'rgba(240, 249, 255, 0.34)',
    spark: '#f0f9ff',
  },
  'white-blue': {
    glow: 'rgba(96, 165, 250, 0.50)',
    pool: 'rgba(191, 219, 254, 0.54)',
    beam: 'rgba(240, 249, 255, 0.32)',
    spark: '#f0f9ff',
  },
  blue: {
    glow: 'rgba(59, 130, 246, 0.50)',
    pool: 'rgba(147, 197, 253, 0.52)',
    beam: 'rgba(239, 246, 255, 0.32)',
    spark: '#eff6ff',
  },
  'blue-orange': {
    glow: 'rgba(96, 165, 250, 0.46)',
    pool: 'rgba(224, 242, 254, 0.50)',
    beam: 'rgba(255, 255, 255, 0.30)',
    spark: '#f8fafc',
  },
  'green-yellow': {
    glow: 'rgba(163, 230, 53, 0.45)',
    pool: 'rgba(217, 249, 157, 0.48)',
    beam: 'rgba(247, 254, 231, 0.30)',
    spark: '#f7fee7',
  },
  'green-red': {
    glow: 'rgba(52, 211, 153, 0.46)',
    pool: 'rgba(167, 243, 208, 0.48)',
    beam: 'rgba(236, 253, 245, 0.30)',
    spark: '#ecfdf5',
  },
  'brown-red': {
    glow: 'rgba(251, 191, 36, 0.44)',
    pool: 'rgba(254, 215, 170, 0.46)',
    beam: 'rgba(255, 247, 237, 0.28)',
    spark: '#fff7ed',
  },
  'indigo-black': {
    glow: 'rgba(165, 180, 252, 0.48)',
    pool: 'rgba(199, 210, 254, 0.50)',
    beam: 'rgba(238, 242, 255, 0.30)',
    spark: '#eef2ff',
  },
  'white-purple': {
    glow: 'rgba(192, 132, 252, 0.52)',
    pool: 'rgba(233, 213, 255, 0.56)',
    beam: 'rgba(250, 245, 255, 0.34)',
    spark: '#faf5ff',
  },
};

const DEFAULT_GLASS_AURA: GlassAura = {
  glow: 'rgba(224, 242, 254, 0.50)',
  pool: 'rgba(241, 245, 249, 0.54)',
  beam: 'rgba(255, 255, 255, 0.32)',
  spark: '#ffffff',
};

const GLASS_SPARKLES = [
  'left-[12%] bottom-[16%] h-3 w-3 [animation-delay:0s] [animation-duration:3.4s]',
  'left-[24%] bottom-[22%] h-2.5 w-2.5 [animation-delay:0.9s] [animation-duration:4.0s]',
  'left-[38%] bottom-[13%] h-3 w-3 [animation-delay:1.6s] [animation-duration:3.5s]',
  'left-[52%] bottom-[16%] h-3.5 w-3.5 [animation-delay:0.4s] [animation-duration:4.2s]',
  'left-[67%] bottom-[13%] h-2.5 w-2.5 [animation-delay:2.0s] [animation-duration:3.6s]',
  'left-[79%] bottom-[20%] h-3 w-3 [animation-delay:1.2s] [animation-duration:3.9s]',
  'left-[89%] bottom-[14%] h-2.5 w-2.5 [animation-delay:2.5s] [animation-duration:3.3s]',
  'left-[18%] bottom-[44%] h-2 w-2 [animation-delay:0.7s] [animation-duration:4.3s]',
  'left-[81%] bottom-[48%] h-2.5 w-2.5 [animation-delay:1.8s] [animation-duration:3.7s]',
  'left-[26%] top-[12%] h-2.5 w-2.5 [animation-delay:1.3s] [animation-duration:3.9s]',
  'left-[50%] top-[6%] h-3 w-3 [animation-delay:0.2s] [animation-duration:3.5s]',
  'left-[74%] top-[13%] h-2.5 w-2.5 [animation-delay:2.1s] [animation-duration:4.0s]',
];

interface CrystalSummonStageProps {
  idPrefix: string;
  auraColor?: RoleplayCharacter['auraColor'];
  children: ReactNode;
}

export function CrystalSummonStage({
  idPrefix,
  auraColor,
  children,
}: CrystalSummonStageProps) {
  const aura = (auraColor && AURA_GLASS_MAP[auraColor]) || DEFAULT_GLASS_AURA;
  const uid = idPrefix.replace(/[^a-zA-Z0-9_-]/g, '');
  const beamGrad = `${uid}-crystal-beam`;

  return (
    <div className="relative flex h-[64vh] w-full items-end justify-center pb-[14.5%] lg:h-full">
      {/* Subtle rising summoning light shaft behind character */}
      <svg
        viewBox="0 0 360 640"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="animate-summon-pulse pointer-events-none absolute inset-x-[6%] bottom-[10%] top-[8%] z-[1] h-[82%] w-[88%]"
      >
        <defs>
          <linearGradient id={beamGrad} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.44" />
            <stop offset="28%" stopColor={aura.beam} stopOpacity="0.28" />
            <stop offset="68%" stopColor={aura.pool} stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="30,640 330,640 276,0 84,0" fill={`url(#${beamGrad})`} />
      </svg>

      {/* Bottom Clear Diamond-Glass Summoning Altar */}
      <img
        src={CRYSTAL_PEDESTAL_BOTTOM_SRC}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute bottom-0 left-1/2 z-[2] w-[108%] max-w-none -translate-x-1/2 select-none opacity-92 brightness-110"
        style={{
          filter: `drop-shadow(0 0 18px ${aura.glow}) drop-shadow(0 0 34px rgba(255,255,255,0.28))`,
        }}
      />

      {/* Luminous summoning light pool sitting directly on the glass tabletop under feet */}
      <div
        aria-hidden="true"
        className="animate-summon-pulse pointer-events-none absolute bottom-[8%] left-1/2 z-[3] h-[16%] w-[86%] -translate-x-1/2 rounded-[50%] blur-lg"
        style={{
          background: `radial-gradient(ellipse 64% 52% at 50% 50%, rgba(255,255,255,0.82) 0%, ${aura.pool} 42%, transparent 100%)`,
        }}
      />

      {/* Character Full-Body Portrait standing squarely on the crystal altar */}
      <div
        className="relative z-10 flex h-full w-full items-end justify-center"
        style={{
          filter: `drop-shadow(0 0 16px ${aura.glow}) drop-shadow(0 8px 24px rgba(0,0,0,0.22))`,
        }}
      >
        {children}
      </div>

      {/* Top Clear Diamond-Glass Crown Pedestal (floating in front near top edge) */}
      <img
        src={CRYSTAL_PEDESTAL_TOP_SRC}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="animate-crystal-float-slow pointer-events-none absolute left-1/2 top-[0.5%] z-20 w-[78%] max-w-none -translate-x-1/2 select-none opacity-88 brightness-110"
        style={{
          filter: `drop-shadow(0 0 16px ${aura.glow}) drop-shadow(0 0 28px rgba(255,255,255,0.34))`,
        }}
      />

      {/* Tiny drifting crystal sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-visible">
        {GLASS_SPARKLES.map((cls, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            className={`animate-crystal-sparkle absolute ${cls}`}
            style={{
              color: aura.spark,
              filter: `drop-shadow(0 0 5px #ffffff) drop-shadow(0 0 10px ${aura.glow})`,
            }}
          >
            <path
              fill="currentColor"
              d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z"
            />
          </svg>
        ))}
      </div>
    </div>
  );
}
