interface DoorLeaf3DProps {
  side: 'left' | 'right';
  imageSrc: string;
  seamOffsetPct: number;
  angleDeg: number;
  transitionMs: number;
  isAnimating: boolean;
  glow: boolean;
}

/**
 * Pure ornate Gothic door leaf pivoting in 3D perspective directly from the gate pillar edge.
 * No rectangular 3D box frames or extra wall slabs—just the authentic door silhouette swinging inward.
 */
export function DoorLeaf3D({
  side,
  imageSrc,
  seamOffsetPct,
  angleDeg,
  transitionMs,
  isAnimating,
  glow,
}: DoorLeaf3DProps) {
  const isLeft = side === 'left';
  const signedAngle = isLeft ? angleDeg : -angleDeg;
  const openRatio = Math.min(1, Math.max(0, angleDeg / 25));

  const transitionStyle = isAnimating
    ? `transform ${transitionMs}ms cubic-bezier(0.24, 0.56, 0.28, 1)`
    : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)';

  const fittedWidthPct = (100 / (1 - seamOffsetPct / 100)).toFixed(3);

  return (
    <div
      className="relative h-full w-1/2 overflow-hidden"
      style={{
        transformOrigin: isLeft ? '0% 50%' : '100% 50%',
        transformStyle: 'preserve-3d',
        transform: `rotateY(${signedAngle}deg)`,
        transition: transitionStyle,
        willChange: 'transform',
        backfaceVisibility: 'visible',
      }}
    >
      {/* Pure original ornate door artwork fitted cleanly to the -10% narrower, +30% taller door leaf */}
      <img
        src={imageSrc}
        alt={isLeft ? 'Cánh cửa bên trái' : 'Cánh cửa bên phải'}
        referrerPolicy="no-referrer"
        draggable={false}
        className={`absolute top-0 h-full max-w-none select-none object-fill transition-[filter] duration-700 ${
          isLeft ? 'right-0' : 'left-0'
        }`}
        style={{
          width: `${fittedWidthPct}%`,
          transformOrigin: isLeft ? 'right center' : 'left center',
          transform: isLeft
            ? `translateX(${seamOffsetPct}%)`
            : `translateX(-${seamOffsetPct}%)`,
          filter: glow
            ? 'brightness(0.95) contrast(1.12) drop-shadow(0 0 28px rgba(0,0,0,0.98)) drop-shadow(0 0 12px rgba(32,32,44,0.75))'
            : `brightness(${0.98 - openRatio * 0.12}) contrast(1.08) drop-shadow(0 0 18px rgba(0,0,0,0.92))`,
        }}
      />
    </div>
  );
}
