interface MagicCircleProps {
  mode: 'idle' | 'awakening' | 'opening' | 'error';
  tone?: 'violet' | 'black';
  className?: string;
}

export function MagicCircle({ mode, tone = 'violet', className = '' }: MagicCircleProps) {
  const isError = mode === 'error';
  const isAwakened = mode === 'awakening' || mode === 'opening';
  const isBlack = tone === 'black';

  const strokePrimary = isError
    ? 'rgba(248, 113, 113, 0.85)'
    : isBlack
      ? isAwakened
        ? 'rgba(0, 0, 0, 0.98)'
        : 'rgba(8, 8, 14, 0.9)'
      : isAwakened
        ? 'rgba(233, 213, 255, 0.96)'
        : 'rgba(192, 132, 252, 0.62)';

  const strokeSecondary = isError
    ? 'rgba(190, 24, 93, 0.65)'
    : isBlack
      ? isAwakened
        ? 'rgba(38, 38, 50, 0.92)'
        : 'rgba(26, 26, 36, 0.72)'
      : isAwakened
        ? 'rgba(168, 85, 247, 0.98)'
        : 'rgba(139, 92, 246, 0.44)';

  const glowFilter = isError
    ? 'drop-shadow(0 0 28px rgba(244, 63, 94, 0.72))'
    : isBlack
      ? isAwakened
        ? 'drop-shadow(0 0 38px rgba(0, 0, 0, 1)) drop-shadow(0 0 14px rgba(64, 64, 82, 0.62))'
        : 'drop-shadow(0 0 20px rgba(0, 0, 0, 0.95)) drop-shadow(0 0 6px rgba(52, 52, 66, 0.42))'
      : isAwakened
        ? 'drop-shadow(0 0 42px rgba(192, 132, 252, 0.95)) drop-shadow(0 0 90px rgba(139, 92, 246, 0.85))'
        : 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.4))';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none transition-all duration-700 ${className}`}
      style={{
        filter: glowFilter,
        opacity: mode === 'opening' ? 0.95 : isAwakened ? 1 : 0.78,
        transform: mode === 'opening' ? 'scale(1.22)' : isAwakened ? 'scale(1.06)' : 'scale(1)',
      }}
    >
      <svg viewBox="0 0 600 600" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="runeCoreGlow" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={
                isError
                  ? 'rgba(244,63,94,0.38)'
                  : isBlack
                    ? 'rgba(0,0,0,0.72)'
                    : 'rgba(216,180,254,0.45)'
              }
            />
            <stop
              offset="45%"
              stopColor={
                isError
                  ? 'rgba(136,19,55,0.18)'
                  : isBlack
                    ? 'rgba(10,10,16,0.4)'
                    : 'rgba(126,34,206,0.2)'
              }
            />
            <stop offset="100%" stopColor="rgba(6,4,13,0)" />
          </radialGradient>
        </defs>

        <circle cx="300" cy="300" r="245" fill="url(#runeCoreGlow)" />

        {/* Outer celestial ring */}
        <g
          className={isAwakened ? 'animate-rune-awakened' : 'animate-rune-slow'}
          style={{ transformOrigin: '300px 300px' }}
        >
          <circle
            cx="300"
            cy="300"
            r="278"
            fill="none"
            stroke={strokeSecondary}
            strokeWidth="1.5"
            strokeDasharray="10 8 2 8"
          />
          <circle
            cx="300"
            cy="300"
            r="262"
            fill="none"
            stroke={strokePrimary}
            strokeWidth="1.4"
          />
          <circle
            cx="300"
            cy="300"
            r="238"
            fill="none"
            stroke={strokeSecondary}
            strokeWidth="1"
            strokeDasharray="3 9"
          />

          {/* 12 orbital diamond markers */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x = 300 + Math.cos(angle) * 262;
            const y = 300 + Math.sin(angle) * 262;
            return (
              <g key={`outer-node-${i}`} transform={`translate(${x}, ${y}) rotate(${i * 30})`}>
                <polygon
                  points="0,-9 5,0 0,9 -5,0"
                  fill={isBlack ? (isAwakened ? '#050508' : '#0b0b12') : isAwakened ? '#f3e8ff' : '#c084fc'}
                  stroke={isBlack ? (isAwakened ? '#3f3f52' : '#272736') : 'none'}
                  strokeWidth={isBlack ? '1' : undefined}
                  opacity={i % 3 === 0 ? 1 : 0.72}
                />
              </g>
            );
          })}

          {/* 8 compass spikes */}
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={`spike-${i}`} transform={`rotate(${i * 45} 300 300)`}>
              <line
                x1="300"
                y1="22"
                x2="300"
                y2="52"
                stroke={strokePrimary}
                strokeWidth={i % 2 === 0 ? '2' : '1'}
              />
            </g>
          ))}
        </g>

        {/* Inner counter-rotating hexagram/octagram array */}
        <g
          className={isAwakened ? 'animate-rune-reverse' : 'animate-rune-reverse'}
          style={{
            transformOrigin: '300px 300px',
            animationDuration: isAwakened ? '6.5s' : '28s',
          }}
        >
          <polygon
            points="300,82 489,191 489,409 300,518 111,409 111,191"
            fill="none"
            stroke={strokePrimary}
            strokeWidth="1.2"
          />
          <polygon
            points="300,82 489,409 111,409"
            fill="none"
            stroke={strokeSecondary}
            strokeWidth="1.1"
          />
          <polygon
            points="300,518 489,191 111,191"
            fill="none"
            stroke={strokeSecondary}
            strokeWidth="1.1"
          />
          <circle
            cx="300"
            cy="300"
            r="168"
            fill="none"
            stroke={strokePrimary}
            strokeWidth="1.5"
          />
          <circle
            cx="300"
            cy="300"
            r="152"
            fill="none"
            stroke={strokeSecondary}
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 22.5 * Math.PI) / 180;
            const x1 = 300 + Math.cos(angle) * 152;
            const y1 = 300 + Math.sin(angle) * 152;
            const x2 = 300 + Math.cos(angle) * 168;
            const y2 = 300 + Math.sin(angle) * 168;
            return (
              <line
                key={`tick-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={strokePrimary}
                strokeWidth="1.2"
              />
            );
          })}
        </g>

        {/* Central crescent & four-point star */}
        <g style={{ transformOrigin: '300px 300px' }}>
          <polygon
            points="300,206 318,282 394,300 318,318 300,394 282,318 206,300 282,282"
            fill="none"
            stroke={strokePrimary}
            strokeWidth="1.6"
          />
          <circle
            cx="300"
            cy="300"
            r="56"
            fill="none"
            stroke={strokeSecondary}
            strokeWidth="1.3"
          />
        </g>
      </svg>
    </div>
  );
}
