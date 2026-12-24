import { useEffect, useRef, useState } from 'react';
import { DoorLeaf3D } from './DoorLeaf3D';
import { ParticleField } from './ParticleField';
import {
  PORTAL_HEIGHT_PCT,
  PORTAL_LEFT_PCT,
  PORTAL_TOP_PCT,
  PORTAL_WIDTH_PCT,
} from './PortalArchitecture';
import { playGateOpen, playGateSealGlow } from '../utils/sound';
import type { SystemState } from '../types/system';

type GateMode = 'closed' | 'awakening' | 'trembling' | 'opening' | 'revealed';

interface GateScreenProps {
  hasSession: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onEnterSession: (token: string, state: SystemState) => void;
  onOpenComplete: () => void;
}

// Direct 4 provided assets (unchanged original artwork):
const WORLD_BG_SRC = '/assets/aistudio/Ph_o___i_huy_n__o_d__i_tr_ng_t_m_4c670280.png';
const GATE_FRAME_SRC = '/assets/aistudio/Gemini_Generated_Image_1e912e1dc414ee69_c4d3aa18.png';
const LEFT_DOOR_SRC = '/assets/aistudio/cua_trai_rieng_ce533270.png';
const RIGHT_DOOR_SRC = '/assets/aistudio/cua_phai_rieng_c36cb35e.png';

// Exact measured transparent margins along the straight carved inner edges (out of 520px width)
const LEFT_SEAM_OFFSET_PCT = 8.46;
const RIGHT_SEAM_OFFSET_PCT = 8.85;

const OPEN_ANGLE_DEG = 25;
const DOOR_SWING_MS = 3000;

export function GateScreen({
  hasSession,
  onEnterSession,
  onOpenComplete,
}: GateScreenProps) {
  const [mode, setMode] = useState<GateMode>('closed');
  const [isHovered, setIsHovered] = useState(false);
  const timersRef = useRef<number[]>([]);
  const autoRunningRef = useRef(false);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const ensureSession = async (): Promise<boolean> => {
    if (hasSession) return true;
    try {
      const res = await fetch('/api/system/enter', { method: 'POST' });
      if (!res.ok) return false;
      const data = (await res.json()) as { token?: string; state?: SystemState };
      if (!data.token || !data.state) return false;
      onEnterSession(data.token, data.state);
      return true;
    } catch {
      return false;
    }
  };

  const handleOpenSequence = async () => {
    if (autoRunningRef.current) return;
    autoRunningRef.current = true;
    clearTimers();

    const sessionPromise = ensureSession();

    // 1. Pháp trận phát sáng
    setMode('awakening');
    playGateSealGlow();

    // 2. Hai cánh cửa rung nhẹ
    const t1 = window.setTimeout(() => {
      setMode('trembling');
    }, 520);

    // 3–4. Cửa từ từ đẩy vào trong quanh bản lề cột trụ, ánh sáng tím tràn ra (3.0s)
    const t2 = window.setTimeout(() => {
      setMode('opening');
      playGateOpen();
    }, 960);

    // 5. Cửa mở hoàn toàn, giữ ngắn để lộ trọn vẹn pháo đài dưới trăng tím
    const t3 = window.setTimeout(() => {
      setMode('revealed');
    }, 960 + DOOR_SWING_MS);

    // 6. Tự động chuyển mượt vào giao diện trang chính
    const t4 = window.setTimeout(async () => {
      const ok = await sessionPromise;
      if (ok) {
        onOpenComplete();
      } else {
        autoRunningRef.current = false;
        setMode('closed');
      }
    }, 960 + DOOR_SWING_MS + 900);

    timersRef.current.push(t1, t2, t3, t4);
  };

  const angleDeg = mode === 'opening' || mode === 'revealed' ? OPEN_ANGLE_DEG : 0;
  const isGlowing =
    mode === 'awakening' ||
    mode === 'trembling' ||
    mode === 'opening' ||
    mode === 'revealed';
  const isOpenOrMoving = angleDeg > 0;
  const isAutoAnimating = mode === 'opening' || mode === 'revealed';

  const particleMode =
    mode === 'opening' || mode === 'revealed'
      ? 'surge'
      : mode === 'awakening' || mode === 'trembling'
        ? 'radiant'
        : 'calm';

  return (
    <div
      onClick={() => void handleOpenSequence()}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="button"
      tabIndex={0}
      aria-label="Cổng Thần Giới"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          void handleOpenSequence();
        }
      }}
      className={`fixed inset-0 h-screen w-screen overflow-hidden bg-[#040209] focus-visible:outline-none ${
        mode === 'closed' ? 'cursor-pointer' : 'cursor-default'
      }`}
    >
      {/* Full-bleed 16:9 architectural stage filling 100vw x 100vh edge-to-edge with zero black bars */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-[#040209]"
        style={
          {
            aspectRatio: '16 / 9',
            width: 'max(100vw, calc(100vh * 16 / 9))',
            height: 'max(100vh, calc(100vw * 9 / 16))',
            '--door-t': 'clamp(16px, 2vw, 32px)',
          } as React.CSSProperties
        }
      >
        {/* LAYER 1: Pháo đài huyền ảo dưới trăng tím (World behind the gate) */}
        <img
          src={WORLD_BG_SRC}
          alt="Pháo đài huyền ảo dưới trăng tím"
          referrerPolicy="no-referrer"
          draggable={false}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover object-top"
        />

        {/* Dynamic black obsidian shadow-light flood pouring out as doors push open */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[10] -translate-x-1/2 transition-all duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width:
              mode === 'revealed'
                ? '58%'
                : mode === 'opening'
                  ? '46%'
                  : mode === 'awakening' || mode === 'trembling'
                    ? '6%'
                    : '2px',
            opacity:
              mode === 'revealed'
                ? 0.28
                : mode === 'opening'
                  ? 0.72
                  : mode === 'awakening' || mode === 'trembling'
                    ? 0.95
                    : 0,
            background:
              'linear-gradient(90deg, transparent 0%, rgba(16,16,24,0.68) 28%, rgba(0,0,0,0.96) 50%, rgba(16,16,24,0.68) 72%, transparent 100%)',
            filter:
              mode === 'awakening' || mode === 'trembling'
                ? 'blur(6px)'
                : 'blur(24px)',
          }}
        />

        {/* LAYER 2: Khung kiến trúc cổng gốc (strictly BEHIND the two doors) */}
        <img
          src={GATE_FRAME_SRC}
          alt="Khung kiến trúc cổng với hai cột trụ và sàn pháp trận"
          referrerPolicy="no-referrer"
          draggable={false}
          className="pointer-events-none absolute inset-0 z-20 h-full w-full select-none object-cover object-top transition-[filter] duration-700"
          style={{
            filter: isGlowing
              ? 'drop-shadow(0 0 24px rgba(0,0,0,0.95)) brightness(0.92) contrast(1.06)'
              : 'none',
          }}
        />

        {/* LAYER 3: TWO 3D HINGED DOORS isolated in their own stacking context STRICTLY ON TOP OF the gate */}
        <div
          className="pointer-events-none absolute inset-0 z-30 isolate"
        >
          <div
            className="flex"
            style={{
              position: 'absolute',
              top: `${PORTAL_TOP_PCT}%`,
              left: `${PORTAL_LEFT_PCT}%`,
              width: `${PORTAL_WIDTH_PCT}%`,
              height: `${PORTAL_HEIGHT_PCT}%`,
              perspective: '1150px',
              perspectiveOrigin: '50% 46%',
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              className={`flex h-full w-full ${
                mode === 'trembling' ? 'animate-door-tremble' : ''
              }`}
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              <DoorLeaf3D
                side="left"
                imageSrc={LEFT_DOOR_SRC}
                seamOffsetPct={LEFT_SEAM_OFFSET_PCT}
                angleDeg={angleDeg}
                transitionMs={DOOR_SWING_MS}
                isAnimating={isAutoAnimating}
                glow={isGlowing || (isHovered && mode === 'closed')}
              />
              <DoorLeaf3D
                side="right"
                imageSrc={RIGHT_DOOR_SRC}
                seamOffsetPct={RIGHT_SEAM_OFFSET_PCT}
                angleDeg={angleDeg}
                transitionMs={DOOR_SWING_MS}
                isAnimating={isAutoAnimating}
                glow={isGlowing || (isHovered && mode === 'closed')}
              />
            </div>
          </div>
        </div>

        {/* Subtle black shadow reflection pulsing on the floor circle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[1.5%] left-1/2 z-[33] h-[15%] w-[62%] -translate-x-1/2 rounded-full transition-opacity duration-700"
          style={{
            opacity: isGlowing ? 0.85 : isHovered && mode === 'closed' ? 0.55 : 0.35,
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.94) 0%, rgba(18,18,26,0.65) 45%, transparent 72%)',
            filter: 'blur(12px)',
          }}
        />

        {/* Crisp black center seam seal glow strictly while doors are closed */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 z-[34] w-[3px] -translate-x-1/2 transition-opacity duration-500"
          style={{
            left: '50%',
            height: `${PORTAL_TOP_PCT + PORTAL_HEIGHT_PCT}%`,
            opacity: isOpenOrMoving
              ? 0
              : mode === 'awakening' || mode === 'trembling'
                ? 1
                : isHovered
                  ? 0.94
                  : 0.78,
            background:
              'linear-gradient(180deg, rgba(24,24,34,0.85) 0%, rgba(0,0,0,0.98) 48%, rgba(24,24,34,0.85) 88%, transparent 100%)',
            boxShadow:
              mode === 'awakening' || mode === 'trembling'
                ? '0 0 26px 6px rgba(0,0,0,0.98), 0 0 12px 2px rgba(48,48,62,0.58)'
                : isHovered
                  ? '0 0 20px 4px rgba(0,0,0,0.95), 0 0 8px 1px rgba(40,40,54,0.48)'
                  : '0 0 14px 3px rgba(0,0,0,0.9)',
          }}
        />

        {/* Ambient floating black dark-qi particles */}
        <ParticleField
          intensity={particleMode}
          positioned="absolute"
          tone="black"
          className="z-[35]"
        />

        {/* Subtle final black obsidian veil right before entering the main fortress screen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-50 transition-opacity duration-[700ms]"
          style={{
            opacity: mode === 'revealed' ? 0.32 : 0,
            background:
              'radial-gradient(circle at 50% 48%, rgba(0,0,0,0.88) 0%, rgba(10,10,16,0.45) 55%, transparent 100%)',
          }}
        />
      </div>
    </div>
  );
}
