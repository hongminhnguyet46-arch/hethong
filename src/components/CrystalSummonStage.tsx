import type { ReactNode } from 'react';
import {
  CRYSTAL_PEDESTAL_BOTTOM_SRC,
  CRYSTAL_PEDESTAL_TOP_SRC,
  KORO_PEDESTAL_BOTTOM_SRC,
  KORO_PEDESTAL_TOP_SRC,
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
    glow: 'rgba(253, 224, 71, 0.45)',
    pool: 'rgba(254, 240, 138, 0.48)',
    beam: 'rgba(255, 251, 235, 0.30)',
    spark: '#fffbe6',
  },
  'yellow-orange': {
    glow: 'rgba(251, 191, 36, 0.42)',
    pool: 'rgba(253, 186, 116, 0.44)',
    beam: 'rgba(255, 247, 237, 0.28)',
    spark: '#fffbeb',
  },
  red: {
    glow: 'rgba(244, 63, 94, 0.40)',
    pool: 'rgba(254, 202, 202, 0.44)',
    beam: 'rgba(255, 241, 242, 0.26)',
    spark: '#fff1f2',
  },
  'orange-red': {
    glow: 'rgba(249, 115, 22, 0.42)',
    pool: 'rgba(253, 186, 116, 0.44)',
    beam: 'rgba(255, 247, 237, 0.28)',
    spark: '#fff7ed',
  },
  'red-orange-yellow': {
    glow: 'rgba(249, 115, 22, 0.42)',
    pool: 'rgba(254, 240, 138, 0.46)',
    beam: 'rgba(255, 251, 235, 0.28)',
    spark: '#fffbeb',
  },
  'blue-white': {
    glow: 'rgba(56, 189, 248, 0.46)',
    pool: 'rgba(186, 230, 253, 0.48)',
    beam: 'rgba(240, 249, 255, 0.30)',
    spark: '#f0f9ff',
  },
  'white-blue': {
    glow: 'rgba(96, 165, 250, 0.44)',
    pool: 'rgba(191, 219, 254, 0.46)',
    beam: 'rgba(240, 249, 255, 0.28)',
    spark: '#f0f9ff',
  },
  blue: {
    glow: 'rgba(59, 130, 246, 0.44)',
    pool: 'rgba(147, 197, 253, 0.46)',
    beam: 'rgba(239, 246, 255, 0.28)',
    spark: '#eff6ff',
  },
  'blue-orange': {
    glow: 'rgba(96, 165, 250, 0.42)',
    pool: 'rgba(224, 242, 254, 0.46)',
    beam: 'rgba(255, 255, 255, 0.28)',
    spark: '#f8fafc',
  },
  'green-yellow': {
    glow: 'rgba(163, 230, 53, 0.40)',
    pool: 'rgba(217, 249, 157, 0.44)',
    beam: 'rgba(247, 254, 231, 0.26)',
    spark: '#f7fee7',
  },
  'green-red': {
    glow: 'rgba(52, 211, 153, 0.40)',
    pool: 'rgba(167, 243, 208, 0.44)',
    beam: 'rgba(236, 253, 245, 0.26)',
    spark: '#ecfdf5',
  },
  'brown-red': {
    glow: 'rgba(251, 191, 36, 0.38)',
    pool: 'rgba(254, 215, 170, 0.42)',
    beam: 'rgba(255, 247, 237, 0.24)',
    spark: '#fff7ed',
  },
  'indigo-black': {
    glow: 'rgba(165, 180, 252, 0.42)',
    pool: 'rgba(199, 210, 254, 0.44)',
    beam: 'rgba(238, 242, 255, 0.28)',
    spark: '#eef2ff',
  },
  'white-purple': {
    glow: 'rgba(192, 132, 252, 0.46)',
    pool: 'rgba(233, 213, 255, 0.48)',
    beam: 'rgba(250, 245, 255, 0.30)',
    spark: '#faf5ff',
  },
};

const DEFAULT_GLASS_AURA: GlassAura = {
  glow: 'rgba(224, 242, 254, 0.45)',
  pool: 'rgba(241, 245, 249, 0.48)',
  beam: 'rgba(255, 255, 255, 0.28)',
  spark: '#ffffff',
};

const GLASS_SPARKLES = [
  'left-[14%] bottom-[22%] h-2.5 w-2.5 [animation-delay:0s] [animation-duration:3.6s]',
  'left-[28%] bottom-[17%] h-3 w-3 [animation-delay:1.1s] [animation-duration:4.1s]',
  'left-[48%] bottom-[21%] h-3 w-3 [animation-delay:0.5s] [animation-duration:3.8s]',
  'left-[68%] bottom-[16%] h-2.5 w-2.5 [animation-delay:1.8s] [animation-duration:4.2s]',
  'left-[82%] bottom-[24%] h-2.5 w-2.5 [animation-delay:0.8s] [animation-duration:3.5s]',
  'left-[18%] bottom-[48%] h-2 w-2 [animation-delay:1.5s] [animation-duration:4.4s]',
  'left-[81%] bottom-[52%] h-2 w-2 [animation-delay:0.7s] [animation-duration:3.9s]',
  'left-[24%] top-[14%] h-2.5 w-2.5 [animation-delay:1.4s] [animation-duration:4.0s]',
  'left-[52%] top-[7%] h-3 w-3 [animation-delay:0.3s] [animation-duration:3.6s]',
  'left-[76%] top-[15%] h-2.5 w-2.5 [animation-delay:2.0s] [animation-duration:4.2s]',
];

interface CrystalSummonStageProps {
  idPrefix: string;
  auraColor?: RoleplayCharacter['auraColor'];
  variant?: 'default' | 'koro-crystal';
  children: ReactNode;
}

export function CrystalSummonStage({
  idPrefix,
  auraColor,
  variant = 'default',
  children,
}: CrystalSummonStageProps) {
  const isKoroCrystal = variant === 'koro-crystal';
  const aura = (auraColor && AURA_GLASS_MAP[auraColor]) || DEFAULT_GLASS_AURA;
  const uid = idPrefix.replace(/[^a-zA-Z0-9_-]/g, '');
  const beamGrad = `${uid}-celestial-beam`;

  return (
    <div
      className={`relative flex h-[64vh] w-full items-end justify-center lg:h-full ${
        isKoroCrystal ? 'pb-[27%]' : 'pb-[18%]'
      }`}
    >
      {/* Soft rising optical summoning shaft behind character */}
      <svg
        viewBox="0 0 360 640"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="animate-summon-pulse pointer-events-none absolute inset-x-[8%] bottom-[12%] top-[6%] z-[1] h-[82%] w-[84%]"
      >
        <defs>
          <linearGradient id={beamGrad} x1="0" y1="1" x2="0" y2="0">
            <stop
              offset="0%"
              stopColor={isKoroCrystal ? '#FFFAB3' : '#ffffff'}
              stopOpacity={isKoroCrystal ? '0.52' : '0.38'}
            />
            <stop
              offset="30%"
              stopColor={isKoroCrystal ? '#FFFFFF' : aura.beam}
              stopOpacity={isKoroCrystal ? '0.42' : '0.24'}
            />
            <stop
              offset="68%"
              stopColor={isKoroCrystal ? '#FFFFFF' : aura.pool}
              stopOpacity={isKoroCrystal ? '0.18' : '0.08'}
            />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="36,640 324,640 270,0 90,0" fill={`url(#${beamGrad})`} />
      </svg>

      {/* Luminous pure white aura radiating behind character (Koro) */}
      {isKoroCrystal && (
        <>
          <div
            aria-hidden="true"
            className="animate-summon-pulse pointer-events-none absolute left-1/2 top-[16%] z-[2] h-[64%] w-[96%] -translate-x-1/2 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse 52% 56% at 50% 48%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.58) 38%, rgba(255,255,255,0.18) 68%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[20%] z-[3] h-[54%] w-[76%] -translate-x-1/2 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(ellipse 50% 54% at 50% 46%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.44) 48%, transparent 100%)',
            }}
          />
        </>
      )}

      {/* Soft #FFFAB3 underglow halo under Koro's base pedestal */}
      {isKoroCrystal && (
        <div
          aria-hidden="true"
          className="animate-summon-pulse pointer-events-none absolute bottom-[1%] left-1/2 z-[1] h-[12%] w-[96%] -translate-x-1/2 rounded-[50%] blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 50%, #FFFAB3 0%, rgba(255,250,179,0.52) 48%, transparent 100%)',
          }}
        />
      )}

      {/* Bottom Floating Pedestal */}
      <img
        src={isKoroCrystal ? KORO_PEDESTAL_BOTTOM_SRC : CRYSTAL_PEDESTAL_BOTTOM_SRC}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={
          isKoroCrystal
            ? 'pointer-events-none absolute bottom-0 left-1/2 z-[2] w-[104%] max-w-none -translate-x-1/2 select-none opacity-95'
            : 'pointer-events-none absolute bottom-0 left-1/2 z-[2] w-[98%] max-w-none origin-bottom -translate-x-1/2 scale-y-[0.72] select-none opacity-95'
        }
        style={{
          filter: isKoroCrystal
            ? 'brightness(1.06) saturate(1.18) drop-shadow(0 0 18px #FFFAB3) drop-shadow(0 0 36px rgba(255,250,179,0.72)) drop-shadow(0 0 56px rgba(255,255,255,0.55))'
            : `drop-shadow(0 0 16px ${aura.glow}) drop-shadow(0 0 28px rgba(255,255,255,0.32))`,
        }}
      />

      {/* Luminous summoning light pool sitting softly on the upper glass mirror */}
      <div
        aria-hidden="true"
        className={`animate-summon-pulse pointer-events-none absolute left-1/2 z-[3] h-[14%] w-[78%] -translate-x-1/2 rounded-[50%] blur-lg ${
          isKoroCrystal ? 'bottom-[13%]' : 'bottom-[12%]'
        }`}
        style={{
          background: isKoroCrystal
            ? 'radial-gradient(ellipse 64% 54% at 50% 50%, rgba(255,255,255,0.92) 0%, #FFFAB3 42%, rgba(255,250,179,0.35) 72%, transparent 100%)'
            : `radial-gradient(ellipse 64% 52% at 50% 50%, rgba(255,255,255,0.75) 0%, ${aura.pool} 44%, transparent 100%)`,
        }}
      />

      {/* Top Halo Ring (default) or Floating Crown Crystal Pedestal in front above head (Koro) */}
      <img
        src={isKoroCrystal ? KORO_PEDESTAL_TOP_SRC : CRYSTAL_PEDESTAL_TOP_SRC}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={
          isKoroCrystal
            ? 'animate-crystal-float-slow pointer-events-none absolute left-1/2 top-[0.5%] z-20 max-h-[17%] w-[64%] max-w-none -translate-x-1/2 select-none object-contain opacity-95'
            : 'animate-crystal-float-slow pointer-events-none absolute left-1/2 top-[3%] z-[4] w-[80%] max-w-none -translate-x-1/2 select-none opacity-92'
        }
        style={{
          filter: isKoroCrystal
            ? 'brightness(1.06) saturate(1.18) drop-shadow(0 0 16px #FFFAB3) drop-shadow(0 0 30px rgba(255,250,179,0.72)) drop-shadow(0 0 48px rgba(255,255,255,0.55))'
            : `drop-shadow(0 0 14px ${aura.glow}) drop-shadow(0 0 24px rgba(255,255,255,0.36))`,
        }}
      />

      {/* Character Full-Body Portrait standing cleanly on the glass mirror pedestal */}
      <div
        className="relative z-10 flex h-full w-full items-end justify-center"
        style={{
          filter: isKoroCrystal
            ? 'drop-shadow(0 0 18px rgba(255,255,255,0.92)) drop-shadow(0 0 34px rgba(255,255,255,0.58)) drop-shadow(0 8px 20px rgba(0,0,0,0.18))'
            : `drop-shadow(0 0 14px ${aura.glow}) drop-shadow(0 8px 22px rgba(0,0,0,0.22))`,
        }}
      >
        {children}
      </div>

      {/* Tiny drifting glass sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-visible">
        {GLASS_SPARKLES.map((cls, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            className={`animate-crystal-sparkle absolute ${cls}`}
            style={{
              color: isKoroCrystal ? '#FFFAB3' : aura.spark,
              filter: isKoroCrystal
                ? 'drop-shadow(0 0 5px #ffffff) drop-shadow(0 0 10px #FFFAB3)'
                : `drop-shadow(0 0 4px #ffffff) drop-shadow(0 0 8px ${aura.glow})`,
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
