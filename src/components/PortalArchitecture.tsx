// Exact measured transparent opening coordinates inside
// Gemini_Generated_Image_1e912e1dc414ee69_c4d3aa18.png (1344x756, exact 16:9).
// Left pillar inner face:  26.9% (top) -> 25.0% (bottom)
// Right pillar inner face: 73.1% (top) -> 75.4% (bottom)
// Floor line (opening bottom): 86.9%
export const PORTAL_TOP_PCT = -5.0;
export const PORTAL_LEFT_PCT = 11.9;
export const PORTAL_WIDTH_PCT = 76.2; // +20% wider horizontally (63.5% * 1.20 -> 11.9%..88.1%, 38.1% per door leaf)
export const PORTAL_HEIGHT_PCT = 98.28; // Shifted down 5% (top -5.0% -> bottom 93.28%)
export const HINGE_DOOR_STOPS_PCT = [22, 50, 78] as const;

const DOOR_BOX_HEIGHT_PCT = PORTAL_HEIGHT_PCT; // Matches GateScreen doorway box height

function toStageTopPct(doorStopPct: number): string {
  return `${(PORTAL_TOP_PCT + (doorStopPct / 100) * DOOR_BOX_HEIGHT_PCT).toFixed(2)}%`;
}

interface PillarHingeSpec {
  top: string;
  offsetPct: number;
}

// Three forged-iron barrel hinges anchored along the outer edges of the enlarged doors
const LEFT_HINGES: PillarHingeSpec[] = HINGE_DOOR_STOPS_PCT.map((stop) => ({
  top: toStageTopPct(stop),
  offsetPct: PORTAL_LEFT_PCT,
}));

const RIGHT_HINGES: PillarHingeSpec[] = HINGE_DOOR_STOPS_PCT.map((stop) => ({
  top: toStageTopPct(stop),
  offsetPct: PORTAL_LEFT_PCT,
}));

export function PillarHinges({ side, glow }: { side: 'left' | 'right'; glow: boolean }) {
  const isLeft = side === 'left';
  const specs = isLeft ? LEFT_HINGES : RIGHT_HINGES;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[32]">
      {specs.map(({ top, offsetPct }) => (
        <div
          key={`${side}-${top}`}
          className="absolute flex -translate-y-1/2 items-center"
          style={{
            top,
            [isLeft ? 'left' : 'right']: `${offsetPct}%`,
            transform: isLeft ? 'translate(-62%, -50%)' : 'translate(62%, -50%)',
            flexDirection: isLeft ? 'row' : 'row-reverse',
          }}
        >
          {/* Heavy iron mounting plate bolted into the stone pillar */}
          <div
            className="h-9 w-[11px] rounded-[2px] border border-purple-200/35 sm:h-12 sm:w-[14px]"
            style={{
              background:
                'linear-gradient(180deg, #1b112c 0%, #3b285c 28%, #160c26 52%, #2c1c47 82%, #120920 100%)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.85)',
            }}
          >
            <span className="mx-auto mt-1.5 block h-1 w-1 rounded-full bg-purple-200/75" />
            <span className="mx-auto mt-4 block h-1 w-1 rounded-full bg-purple-200/75 sm:mt-6" />
          </div>

          {/* Cylindrical steel hinge knuckle acting as the door's visual pivot axis */}
          <div
            className="h-12 w-[8px] rounded-full border border-purple-100/45 sm:h-14 sm:w-[10px]"
            style={{
              background:
                'linear-gradient(90deg, #0d0719 0%, #7c62a6 38%, #e4d8f8 52%, #2a1847 78%, #0a0514 100%)',
              boxShadow: glow
                ? '0 0 14px rgba(192,132,252,0.8), 2px 4px 10px rgba(0,0,0,0.85)'
                : '2px 4px 10px rgba(0,0,0,0.9)',
            }}
          />
        </div>
      ))}
    </div>
  );
}
