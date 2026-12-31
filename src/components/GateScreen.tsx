import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Eye, EyeOff, KeyRound, Lock } from 'lucide-react';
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

const WORLD_BG_SRC = '/assets/aistudio/Ph_o___i_huy_n__o_d__i_tr_ng_t_m_4c670280.png';
const GATE_FRAME_SRC = '/assets/aistudio/Gemini_Generated_Image_1e912e1dc414ee69_c4d3aa18.png';
const LEFT_DOOR_SRC = '/assets/aistudio/cua_trai_rieng_ce533270.png';
const RIGHT_DOOR_SRC = '/assets/aistudio/cua_phai_rieng_c36cb35e.png';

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

  const [checkingAuth, setCheckingAuth] = useState(!hasSession);
  const [configured, setConfigured] = useState<boolean>(true);
  const [unlocked, setUnlocked] = useState<boolean>(hasSession);

  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeCard, setShakeCard] = useState(false);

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

  useEffect(() => {
    if (hasSession) {
      setUnlocked(true);
      setCheckingAuth(false);
      return;
    }

    let cancelled = false;
    setUnlocked(false);
    setCheckingAuth(true);

    (async () => {
      try {
        const res = await fetch('/api/system/auth-status');
        if (!res.ok) return;
        const data = (await res.json()) as { configured?: boolean };
        if (!cancelled) {
          setConfigured(Boolean(data.configured));
        }
      } catch {
        // Keep locked on error
      } finally {
        if (!cancelled) {
          setCheckingAuth(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [hasSession]);

  const triggerShake = () => {
    setShakeCard(true);
    window.setTimeout(() => setShakeCard(false), 500);
  };

  const runOpenAnimation = () => {
    if (autoRunningRef.current) return;
    autoRunningRef.current = true;
    clearTimers();

    setMode('awakening');
    playGateSealGlow();

    const t1 = window.setTimeout(() => {
      setMode('trembling');
    }, 520);

    const t2 = window.setTimeout(() => {
      setMode('opening');
      playGateOpen();
    }, 960);

    const t3 = window.setTimeout(() => {
      setMode('revealed');
    }, 960 + DOOR_SWING_MS);

    const t4 = window.setTimeout(() => {
      onOpenComplete();
    }, 960 + DOOR_SWING_MS + 900);

    timersRef.current.push(t1, t2, t3, t4);
  };

  const handlePasscodeSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');

    if (!configured) {
      if (passcode.length < 4) {
        setErrorMsg('Mật khẩu cần ít nhất 4 ký tự.');
        triggerShake();
        return;
      }
      if (passcode !== confirmPasscode) {
        setErrorMsg('Hai lần nhập mật khẩu chưa khớp.');
        triggerShake();
        return;
      }
    } else if (!passcode) {
      setErrorMsg('Vui lòng nhập mật khẩu mở cổng.');
      triggerShake();
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = configured ? '/api/system/enter' : '/api/system/setup-passcode';
      const body = configured ? { passcode } : { passcode, confirm: confirmPasscode };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        state?: SystemState;
        error?: string;
        needsSetup?: boolean;
      };

      if (!res.ok) {
        if (data.needsSetup) {
          setConfigured(false);
        }
        setErrorMsg(data.error || 'Không thể xác thực mật khẩu.');
        triggerShake();
        return;
      }

      if (data.token && data.state) {
        setPasscode('');
        setConfirmPasscode('');
        setConfigured(true);
        setUnlocked(true);
        onEnterSession(data.token, data.state);
        runOpenAnimation();
      } else {
        setErrorMsg('Phản hồi máy chủ chưa hợp lệ.');
        triggerShake();
      }
    } catch {
      setErrorMsg('Không thể kết nối máy chủ. Vui lòng thử lại.');
      triggerShake();
    } finally {
      setSubmitting(false);
    }
  };

  const handleGateClick = () => {
    if (!unlocked) return;
    runOpenAnimation();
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
      onClick={handleGateClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role={unlocked ? 'button' : undefined}
      tabIndex={unlocked ? 0 : undefined}
      aria-label="Cổng Thần Giới"
      onKeyDown={
        unlocked
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleGateClick();
              }
            }
          : undefined
      }
      className={`fixed inset-0 h-screen w-screen overflow-hidden bg-[#040209] focus-visible:outline-none ${
        unlocked && mode === 'closed' ? 'cursor-pointer' : 'cursor-default'
      }`}
    >
      {/* Full-bleed 16:9 architectural stage */}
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
        <img
          src={WORLD_BG_SRC}
          alt="Pháo đài huyền ảo dưới trăng tím"
          referrerPolicy="no-referrer"
          draggable={false}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover object-top"
        />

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
              mode === 'awakening' || mode === 'trembling' ? 'blur(6px)' : 'blur(24px)',
          }}
        />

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

        <div className="pointer-events-none absolute inset-0 z-30 isolate">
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
              style={{ transformStyle: 'preserve-3d' }}
            >
              <DoorLeaf3D
                side="left"
                imageSrc={LEFT_DOOR_SRC}
                seamOffsetPct={LEFT_SEAM_OFFSET_PCT}
                angleDeg={angleDeg}
                transitionMs={DOOR_SWING_MS}
                isAnimating={isAutoAnimating}
                glow={isGlowing || (unlocked && isHovered && mode === 'closed')}
              />
              <DoorLeaf3D
                side="right"
                imageSrc={RIGHT_DOOR_SRC}
                seamOffsetPct={RIGHT_SEAM_OFFSET_PCT}
                angleDeg={angleDeg}
                transitionMs={DOOR_SWING_MS}
                isAnimating={isAutoAnimating}
                glow={isGlowing || (unlocked && isHovered && mode === 'closed')}
              />
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[1.5%] left-1/2 z-[33] h-[15%] w-[62%] -translate-x-1/2 rounded-full transition-opacity duration-700"
          style={{
            opacity: isGlowing
              ? 0.85
              : unlocked && isHovered && mode === 'closed'
                ? 0.55
                : 0.35,
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.94) 0%, rgba(18,18,26,0.65) 45%, transparent 72%)',
            filter: 'blur(12px)',
          }}
        />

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
                : unlocked && isHovered
                  ? 0.94
                  : 0.78,
            background:
              'linear-gradient(180deg, rgba(24,24,34,0.85) 0%, rgba(0,0,0,0.98) 48%, rgba(24,24,34,0.85) 88%, transparent 100%)',
            boxShadow:
              mode === 'awakening' || mode === 'trembling'
                ? '0 0 26px 6px rgba(0,0,0,0.98), 0 0 12px 2px rgba(48,48,62,0.58)'
                : unlocked && isHovered
                  ? '0 0 20px 4px rgba(0,0,0,0.95), 0 0 8px 1px rgba(40,40,54,0.48)'
                  : '0 0 14px 3px rgba(0,0,0,0.9)',
          }}
        />

        <ParticleField
          intensity={particleMode}
          positioned="absolute"
          tone="black"
          className="z-[35]"
        />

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

      {/* Passcode Lock / First-Run Setup Overlay */}
      {!unlocked && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-[4px]"
        >
          <form
            onSubmit={handlePasscodeSubmit}
            className={`animate-panel-rise w-full max-w-sm space-y-5 rounded-2xl border border-white/30 bg-white/15 p-7 text-white shadow-[0_24px_64px_rgba(0,0,0,0.55)] backdrop-blur-xl [text-shadow:0_1px_3px_rgba(0,0,0,0.85)] ${
              shakeCard ? 'animate-gate-shake' : ''
            }`}
          >
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-white/15 shadow-[0_0_24px_rgba(255,255,255,0.22)]">
                {configured ? (
                  <Lock className="h-5 w-5 text-white" />
                ) : (
                  <KeyRound className="h-5 w-5 text-white" />
                )}
              </div>
              <h1 className="font-display mt-3 text-3xl font-semibold tracking-wide text-white">
                {checkingAuth
                  ? 'Đang kiểm tra…'
                  : configured
                    ? 'Khóa Cổng Thần Giới'
                    : 'Thiết Lập Mật Khẩu'}
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-white/90">
                {checkingAuth
                  ? 'Vui lòng chờ giây lát.'
                  : configured
                    ? 'Nhập mật khẩu để mở cánh cổng và vào trang.'
                    : 'Lần đầu mở trang: hãy tạo mật khẩu khóa cổng (tối thiểu 4 ký tự).'}
              </p>
            </div>

            {!checkingAuth && (
              <div className="space-y-3">
                <div className="relative">
                  <input
                    type={showPasscode ? 'text' : 'password'}
                    autoFocus
                    autoComplete={configured ? 'current-password' : 'new-password'}
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={configured ? 'Nhập mật khẩu…' : 'Tạo mật khẩu mới…'}
                    className="w-full rounded-xl border border-white/35 bg-black/25 px-4 py-3 pr-11 text-sm text-white placeholder:text-white/65 focus:border-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((v) => !v)}
                    aria-label={showPasscode ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
                  >
                    {showPasscode ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {!configured && (
                  <input
                    type={showPasscode ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPasscode}
                    onChange={(e) => {
                      setConfirmPasscode(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Nhập lại mật khẩu…"
                    className="w-full rounded-xl border border-white/35 bg-black/25 px-4 py-3 text-sm text-white placeholder:text-white/65 focus:border-white focus:outline-none"
                  />
                )}

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-lg border border-rose-300/45 bg-rose-950/55 px-3 py-2 text-center text-xs text-rose-100"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl border border-white/40 bg-white/25 py-3 text-xs font-semibold tracking-wider text-white transition-colors hover:bg-white/35 disabled:opacity-60"
                >
                  {submitting
                    ? 'Đang xác thực…'
                    : configured
                      ? 'MỞ CỔNG'
                      : 'LƯU MẬT KHẨU & MỞ CỔNG'}
                </button>
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
