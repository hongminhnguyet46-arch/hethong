import type { ArtifactItem } from '../types/system';

interface ArtifactEmblemProps {
  icon: ArtifactItem['icon'];
  equipped?: boolean;
  className?: string;
}

export function ArtifactEmblem({
  icon,
  equipped = false,
  className = 'h-10 w-10',
}: ArtifactEmblemProps) {
  const stroke = equipped ? '#e9d5ff' : '#a78bfa';
  const fill = equipped ? 'rgba(168, 85, 247, 0.25)' : 'rgba(139, 92, 246, 0.1)';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      style={
        equipped
          ? { filter: 'drop-shadow(0 0 10px rgba(192,132,252,0.55))' }
          : undefined
      }
    >
      {icon === 'lotus' && (
        <>
          <path
            d="M24 9C27.5 15 29 21 24 27C19 21 20.5 15 24 9Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M11 24C16.5 22 21 24.5 24 31C17.5 32 13 29.5 11 24Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M37 24C31.5 22 27 24.5 24 31C30.5 32 35 29.5 37 24Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M14 14C19.5 15.5 22.5 19.5 24 28C17.5 24.5 14.5 20.5 14 14Z"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path
            d="M34 14C28.5 15.5 25.5 19.5 24 28C30.5 24.5 33.5 20.5 34 14Z"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path d="M16 36H32" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}

      {icon === 'seal' && (
        <>
          <rect
            x="10"
            y="10"
            width="28"
            height="28"
            rx="4"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <polygon
            points="24,14 34,24 24,34 14,24"
            stroke={stroke}
            strokeWidth="1.3"
          />
          <circle cx="24" cy="24" r="3.5" fill={stroke} />
          <path d="M24 6V10M24 38V42M6 24H10M38 24H42" stroke={stroke} strokeWidth="1.4" />
        </>
      )}

      {icon === 'sword' && (
        <>
          <path
            d="M24 6L28 16L26 32H22L20 16L24 6Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path d="M15 32H33" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M24 32V42" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="42" r="2" fill={stroke} />
          <path d="M24 12V28" stroke={stroke} strokeWidth="1" opacity="0.7" />
        </>
      )}

      {icon === 'mirror' && (
        <>
          <circle
            cx="24"
            cy="22"
            r="13"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <circle
            cx="24"
            cy="22"
            r="8.5"
            stroke={stroke}
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <path
            d="M20 18A5.5 5.5 0 0 1 28 24"
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path d="M19 35L24 41L29 35" stroke={stroke} strokeWidth="1.5" />
        </>
      )}

      {icon === 'lantern' && (
        <>
          <path d="M24 6V11" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17 11H31" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <polygon
            points="16,15 32,15 35,28 24,35 13,28"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <polygon points="24,18 28,24 24,30 20,24" fill={stroke} opacity="0.75" />
          <path d="M24 35V42" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}

      {icon === 'jade' && (
        <>
          <rect
            x="14"
            y="8"
            width="20"
            height="32"
            rx="3"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M19 16H29M19 22H29M19 28H26"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="24" cy="34" r="2" fill={stroke} />
        </>
      )}
    </svg>
  );
}
