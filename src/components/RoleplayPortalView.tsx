import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Edit3,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CharacterEditorModal } from './CharacterEditorModal';
import {
  CHARACTER_BACKDROP_MAP,
  MAGIC_GATE_FRAME_SRC,
  ROLEPLAY_COSMIC_BACKDROP_SRC,
} from '../data/worldData';
import { playClickChime, playGateOpen } from '../utils/sound';
import type {
  FactionItem,
  RaceItem,
  RoleplayCharacter,
  WorldItem,
} from '../types/system';

interface RoleplayPortalViewProps {
  characters: RoleplayCharacter[];
  activeCharacterId: string;
  worlds: WorldItem[];
  factions: FactionItem[];
  races: RaceItem[];
  onSelectCharacter: (id: string) => void;
  onSaveSharedCharacter: (char: RoleplayCharacter, ensureWorld?: WorldItem) => void;
  onDeleteCharacter: (id: string) => void;
  onEnterWorld: (charId: string) => void;
  onFlashNotice: (msg: string) => void;
}

export function RoleplayPortalView({
  characters,
  activeCharacterId,
  worlds,
  factions,
  races,
  onSelectCharacter,
  onSaveSharedCharacter,
  onDeleteCharacter,
  onEnterWorld,
  onFlashNotice,
}: RoleplayPortalViewProps) {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [portalTransitioning, setPortalTransitioning] = useState(false);
  const [editorMode, setEditorMode] = useState<'create' | 'edit' | null>(null);
  const [editingCharacter, setEditingCharacter] = useState<RoleplayCharacter | undefined>(
    undefined
  );
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const activeIndex = useMemo(() => {
    const idx = characters.findIndex((c) => c.id === activeCharacterId);
    return idx >= 0 ? idx : 0;
  }, [characters, activeCharacterId]);

  const activeCharacter = characters[activeIndex] || characters[0];
  const auraTone:
    | 'gold'
    | 'red'
    | 'orange-red'
    | 'yellow-orange'
    | 'blue-white'
    | 'blue-orange'
    | 'green-yellow'
    | 'green-red'
    | 'white-blue'
    | 'brown-red'
    | 'blue'
    | 'indigo-black'
    | 'red-orange-yellow'
    | 'white-purple' =
    (activeCharacter?.auraColor as string) !== 'green-white' &&
    (activeCharacter?.auraColor as string) !== 'black-gold' &&
    activeCharacter?.auraColor
      ? activeCharacter.auraColor
      : activeCharacter?.id === 'bong-hinh-vo-dien'
        ? 'red'
        : activeCharacter?.id === 'natsu-dragneel'
          ? 'orange-red'
          : activeCharacter?.id === 'naruto-uzumaki'
            ? 'yellow-orange'
            : activeCharacter?.id === 'gojo-satoru'
              ? 'blue-white'
              : activeCharacter?.id === 'harry-potter'
                ? 'blue-orange'
                : activeCharacter?.id === 'haruka-sakura'
                  ? 'green-yellow'
                  : activeCharacter?.id === 'tanjiro-kamado'
                    ? 'green-red'
                    : activeCharacter?.id === 'quan-thuong-tieu'
                      ? 'white-blue'
                      : activeCharacter?.id === 'diep-kieu'
                        ? 'brown-red'
                        : activeCharacter?.id === 'iruma-suzuki'
                          ? 'blue'
                          : activeCharacter?.id === 'truong-dich'
                            ? 'indigo-black'
                            : activeCharacter?.id === 'natra'
                              ? 'red-orange-yellow'
                              : activeCharacter?.id === 'han-boi-thap'
                                ? 'white-purple'
                                : 'gold';

  const matchedWorld = useMemo(() => {
    if (!activeCharacter) return worlds[0];
    return (
      worlds.find(
        (w) =>
          w.id === activeCharacter.worldId ||
          w.name.toLowerCase() === (activeCharacter.worldName || '').toLowerCase()
      ) || worlds[0]
    );
  }, [activeCharacter, worlds]);

  const filteredCharacters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return characters;
    return characters.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.worldName || '').toLowerCase().includes(q) ||
        c.faction.toLowerCase().includes(q) ||
        c.shortDesc.toLowerCase().includes(q)
    );
  }, [characters, searchQuery]);

  const handleCycleCharacter = (direction: -1 | 1) => {
    if (characters.length <= 1 || portalTransitioning) return;
    playClickChime();
    const nextIdx = (activeIndex + direction + characters.length) % characters.length;
    onSelectCharacter(characters[nextIdx].id);
  };

  const handleEnterWorld = () => {
    if (!activeCharacter || portalTransitioning) return;
    playGateOpen();
    setPortalTransitioning(true);
    window.setTimeout(() => {
      setPortalTransitioning(false);
      onEnterWorld(activeCharacter.id);
    }, 2250);
  };

  const openCreateForm = () => {
    playClickChime();
    setEditingCharacter(undefined);
    setEditorMode('create');
  };

  const openEditForm = (char: RoleplayCharacter) => {
    playClickChime();
    setEditingCharacter(char);
    setEditorMode('edit');
  };

  /* ------------------------------------------------------------------------ */
  /* 01. ROLEPLAY — CỔNG ĐA THẾ GIỚI & NHÂN VẬT ĐỨNG SAU CỔNG                 */
  /* ------------------------------------------------------------------------ */
  return (
    <section className="relative h-screen w-screen overflow-hidden bg-[#06040d]">
      {/* Exact 16:9 aligned stage preserving cosmic sky & gate frame proportions */}
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden transition-transform duration-[2200ms] ease-in-out ${
          portalTransitioning ? 'scale-[1.30]' : 'scale-100'
        }`}
        style={{
          aspectRatio: '16 / 9',
          width: 'max(100vw, calc(100vh * 16 / 9))',
          height: 'max(100vh, calc(100vw * 9 / 16))',
          transformOrigin: '50% 56%',
        }}
      >
        {/* 1. Cosmic Purple Sky Backdrop */}
        <img
          src={ROLEPLAY_COSMIC_BACKDROP_SRC}
          alt="Bầu trời đêm tím huyền ảo"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full select-none object-cover object-center"
        />

        {/* 2. Soft Frameless Light Aura Directly Behind Character (gold or red per character) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[2]"
          style={{
            left: '25%',
            width: '50%',
            top: '-22.38%',
            height: '180%',
            background:
              auraTone === 'red'
                ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(128, 16, 30, 0.88) 0%, rgba(88, 10, 20, 0.82) 25%, rgba(28, 4, 8, 0.96) 46%, rgba(6, 2, 4, 0.82) 66%, transparent 84%)'
                : auraTone === 'orange-red'
                  ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(255, 168, 76, 0.97) 0%, rgba(249, 77, 22, 0.78) 31%, rgba(210, 38, 16, 0.52) 56%, transparent 82%)'
                  : auraTone === 'yellow-orange'
                    ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(254, 232, 118, 0.95) 0%, rgba(251, 168, 36, 0.78) 33%, rgba(245, 124, 16, 0.48) 58%, transparent 82%)'
                    : auraTone === 'blue-white'
                      ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(240, 249, 255, 0.96) 0%, rgba(125, 211, 252, 0.82) 32%, rgba(56, 189, 248, 0.46) 58%, transparent 82%)'
                      : auraTone === 'blue-orange'
                        ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(248, 252, 255, 0.96) 0%, rgba(219, 240, 255, 0.88) 24%, rgba(125, 211, 252, 0.72) 44%, rgba(251, 146, 60, 0.62) 64%, rgba(234, 88, 12, 0.36) 76%, transparent 86%)'
                        : auraTone === 'green-yellow'
                          ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(116, 152, 72, 0.94) 0%, rgba(74, 107, 46, 0.88) 32%, rgba(234, 179, 8, 0.68) 58%, rgba(202, 138, 4, 0.36) 75%, transparent 86%)'
                          : auraTone === 'green-red'
                            ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(56, 206, 168, 0.94) 0%, rgba(16, 150, 118, 0.84) 30%, rgba(168, 66, 48, 0.78) 56%, rgba(120, 44, 32, 0.46) 74%, transparent 86%)'
                            : auraTone === 'white-blue'
                              ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(255, 255, 255, 0.98) 0%, rgba(226, 242, 255, 0.9) 26%, rgba(59, 130, 246, 0.72) 52%, rgba(29, 78, 216, 0.42) 72%, transparent 86%)'
                              : auraTone === 'brown-red'
                                ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(176, 114, 76, 0.96) 0%, rgba(142, 82, 52, 0.9) 34%, rgba(112, 60, 38, 0.82) 52%, rgba(188, 36, 46, 0.66) 68%, rgba(128, 18, 28, 0.36) 78%, transparent 88%)'
                                : auraTone === 'blue'
                                  ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(147, 197, 253, 0.94) 0%, rgba(59, 130, 246, 0.86) 32%, rgba(29, 78, 216, 0.62) 58%, rgba(30, 58, 138, 0.34) 76%, transparent 86%)'
                                  : auraTone === 'indigo-black'
                                    ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(79, 70, 229, 0.94) 0%, rgba(49, 46, 129, 0.88) 30%, rgba(15, 16, 42, 0.94) 56%, rgba(4, 5, 14, 0.72) 74%, transparent 86%)'
                                    : auraTone === 'red-orange-yellow'
                                      ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(220, 38, 38, 0.94) 0%, rgba(234, 88, 12, 0.86) 34%, rgba(251, 146, 60, 0.78) 54%, rgba(250, 204, 21, 0.66) 70%, rgba(254, 240, 138, 0.36) 80%, transparent 90%)'
                                      : auraTone === 'white-purple'
                                        ? 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(255, 255, 255, 0.96) 0%, rgba(233, 213, 255, 0.88) 28%, rgba(168, 85, 247, 0.74) 56%, rgba(107, 33, 168, 0.46) 76%, transparent 88%)'
                                        : 'radial-gradient(ellipse 46% 50% at 50% 48%, rgba(254, 240, 138, 0.94) 0%, rgba(251, 191, 36, 0.62) 35%, rgba(245, 158, 11, 0.32) 60%, transparent 82%)',
            filter: 'blur(30px)',
            opacity: 0.7,
          }}
        />

        {/* 2A. Character Scenic Backdrop Clipped to Rounded Arch Frame Inside Gate 02 */}
        {activeCharacter && CHARACTER_BACKDROP_MAP[activeCharacter.id] && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-[2] overflow-hidden"
            style={{
              left: '38.8%',
              width: '22.4%',
              top: '18.6%',
              height: '67.4%',
              borderRadius: '50% 50% 0 0 / 34% 34% 0 0',
              WebkitMaskImage:
                'linear-gradient(to bottom, #000 0%, #000 86%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, #000 0%, #000 86%, transparent 100%)',
            }}
          >
            <img
              key={`scenery-${activeCharacter.id}`}
              src={CHARACTER_BACKDROP_MAP[activeCharacter.id].src}
              alt=""
              referrerPolicy="no-referrer"
              className="animate-world-enter h-full w-full select-none object-cover object-center opacity-90"
            />
          </div>
        )}

        {/* 2B. Representative Character Scaled to Fit Gate Archway (Behind Gate 02) */}
        <div
          className="pointer-events-none absolute z-[3] flex items-end justify-center"
          style={{
            left: '38.03%',
            width: '23.94%',
            top: '30.42%',
            height: '55.58%',
          }}
        >
          {activeCharacter?.imageUrl ? (
            <img
              key={`char-behind-${activeCharacter.id}`}
              src={activeCharacter.imageUrl}
              alt={activeCharacter.name}
              referrerPolicy="no-referrer"
              className="animate-world-enter h-full w-full select-none object-contain object-bottom"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center px-3 text-center">
              <Sparkles className="h-8 w-8 text-purple-200/85" />
              <p className="font-display mt-2 text-lg font-semibold text-white">
                {activeCharacter?.name}
              </p>
            </div>
          )}
        </div>

        {/* 3. Foreground Gothic Gate 02 (Unmodified shape, flowers, banners & lanterns) */}
        <img
          src={MAGIC_GATE_FRAME_SRC}
          alt="Cổng ma thuật Hắc Lãnh Nguyệt"
          referrerPolicy="no-referrer"
          className="pointer-events-none relative z-10 h-full w-full select-none object-cover object-center"
        />

        {/* Left & Right Arrow Navigation Tightly Flanking Gate 02 (Frameless) */}
        <button
          type="button"
          onClick={() => handleCycleCharacter(-1)}
          aria-label="Thế giới trước"
          style={{ left: '37.2%', top: '55%' }}
          className="absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-purple-100/90 transition-all hover:scale-115 hover:text-white focus-visible:outline-none sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-6 w-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]" />
        </button>

        <button
          type="button"
          onClick={() => handleCycleCharacter(1)}
          aria-label="Thế giới tiếp theo"
          style={{ left: '62.8%', top: '55%' }}
          className="absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-purple-100/90 transition-all hover:scale-115 hover:text-white focus-visible:outline-none sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-6 w-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]" />
        </button>
      </div>

      {/* Frameless BƯỚC VÀO THẾ GIỚI Button matching active character aura (hides immediately on click) */}
      {activeCharacter && !portalTransitioning && (
        <div className="fixed bottom-5 left-1/2 z-20 -translate-x-1/2 text-center">
          <button
            type="button"
            onClick={handleEnterWorld}
            className="group relative inline-flex items-center justify-center px-14 py-4 text-xs font-semibold tracking-[0.2em] text-white transition-all duration-300 hover:scale-[1.05] focus-visible:outline-none"
          >
            {auraTone === 'red' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(128, 16, 30, 0.85) 0%, rgba(88, 10, 20, 0.78) 28%, rgba(28, 4, 8, 0.9) 55%, rgba(6, 2, 4, 0.72) 78%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(159, 28, 46, 0.78) 0%, rgba(88, 10, 20, 0.58) 45%, rgba(28, 4, 8, 0.45) 75%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'orange-red' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 138, 48, 0.85) 0%, rgba(249, 77, 22, 0.66) 38%, rgba(210, 38, 16, 0.34) 68%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 178, 92, 0.78) 0%, rgba(249, 77, 22, 0.48) 52%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'yellow-orange' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(254, 226, 98, 0.88) 0%, rgba(251, 168, 36, 0.68) 40%, rgba(245, 124, 16, 0.38) 70%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 242, 148, 0.8) 0%, rgba(251, 168, 36, 0.5) 54%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'blue-white' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(240, 249, 255, 0.9) 0%, rgba(125, 211, 252, 0.72) 40%, rgba(56, 189, 248, 0.38) 70%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.86) 0%, rgba(125, 211, 252, 0.52) 54%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'blue-orange' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(240, 249, 255, 0.92) 0%, rgba(147, 218, 255, 0.74) 46%, rgba(251, 146, 60, 0.6) 72%, rgba(234, 88, 12, 0.3) 86%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.9) 0%, rgba(186, 230, 253, 0.7) 46%, rgba(251, 146, 60, 0.45) 75%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'green-yellow' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(74, 107, 46, 0.92) 0%, rgba(116, 152, 72, 0.72) 36%, rgba(234, 179, 8, 0.66) 66%, rgba(202, 138, 4, 0.34) 84%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(132, 169, 88, 0.86) 0%, rgba(250, 204, 21, 0.54) 62%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'green-red' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(16, 150, 118, 0.9) 0%, rgba(56, 206, 168, 0.68) 36%, rgba(168, 66, 48, 0.76) 66%, rgba(120, 44, 32, 0.42) 84%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(94, 226, 192, 0.82) 0%, rgba(182, 78, 56, 0.58) 62%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'white-blue' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.94) 0%, rgba(191, 219, 254, 0.8) 36%, rgba(59, 130, 246, 0.68) 66%, rgba(29, 78, 216, 0.36) 84%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.92) 0%, rgba(96, 165, 250, 0.62) 60%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'brown-red' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(142, 82, 52, 0.94) 0%, rgba(168, 108, 72, 0.78) 46%, rgba(112, 60, 38, 0.72) 60%, rgba(188, 36, 46, 0.62) 76%, rgba(128, 18, 28, 0.32) 88%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(192, 128, 86, 0.88) 0%, rgba(142, 82, 52, 0.68) 48%, rgba(196, 44, 52, 0.46) 76%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'blue' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.92) 0%, rgba(37, 99, 235, 0.76) 40%, rgba(29, 78, 216, 0.44) 72%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(147, 197, 253, 0.86) 0%, rgba(59, 130, 246, 0.58) 58%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'indigo-black' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(67, 56, 202, 0.92) 0%, rgba(49, 46, 129, 0.82) 38%, rgba(15, 16, 42, 0.88) 68%, rgba(4, 5, 14, 0.56) 84%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(129, 140, 248, 0.84) 0%, rgba(49, 46, 129, 0.62) 60%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'red-orange-yellow' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(220, 38, 38, 0.92) 0%, rgba(234, 88, 12, 0.8) 38%, rgba(250, 204, 21, 0.68) 70%, rgba(254, 240, 138, 0.3) 86%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(239, 68, 68, 0.86) 0%, rgba(249, 115, 22, 0.72) 45%, rgba(253, 224, 71, 0.56) 76%, transparent 100%)',
                  }}
                />
              </>
            ) : auraTone === 'white-purple' ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full blur-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.94) 0%, rgba(233, 213, 255, 0.82) 34%, rgba(168, 85, 247, 0.72) 66%, rgba(107, 33, 168, 0.38) 84%, transparent 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full blur-md transition-all duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.9) 0%, rgba(192, 132, 252, 0.64) 60%, transparent 100%)',
                  }}
                />
              </>
            ) : (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full bg-radial from-amber-400/78 via-amber-500/44 to-transparent blur-lg transition-all duration-300 group-hover:scale-110 group-hover:from-amber-300/92 group-hover:via-amber-500/58"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full bg-radial from-yellow-200/68 via-amber-400/38 to-transparent blur-md transition-all duration-300 group-hover:from-yellow-100/88"
                />
              </>
            )}
            <span className="relative z-10 inline-flex items-center gap-2 text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.92)]">
              <Sparkles
                className={`h-3.5 w-3.5 text-white ${
                  auraTone === 'red'
                    ? 'drop-shadow-[0_0_8px_rgba(159,28,46,0.95)]'
                    : auraTone === 'orange-red'
                      ? 'drop-shadow-[0_0_8px_rgba(249,77,22,0.95)]'
                      : auraTone === 'yellow-orange'
                        ? 'drop-shadow-[0_0_8px_rgba(251,168,36,0.95)]'
                        : auraTone === 'blue-white'
                          ? 'drop-shadow-[0_0_8px_rgba(125,211,252,0.95)]'
                          : auraTone === 'blue-orange'
                            ? 'drop-shadow-[0_0_8px_rgba(186,230,253,0.95)]'
                            : auraTone === 'green-yellow'
                              ? 'drop-shadow-[0_0_8px_rgba(250,204,21,0.95)]'
                              : auraTone === 'green-red'
                                ? 'drop-shadow-[0_0_8px_rgba(182,78,56,0.95)]'
                                : auraTone === 'white-blue'
                                  ? 'drop-shadow-[0_0_8px_rgba(96,165,250,0.95)]'
                                  : auraTone === 'brown-red'
                                    ? 'drop-shadow-[0_0_8px_rgba(212,54,62,0.95)]'
                                    : auraTone === 'blue'
                                      ? 'drop-shadow-[0_0_8px_rgba(96,165,250,0.95)]'
                                      : auraTone === 'indigo-black'
                                        ? 'drop-shadow-[0_0_8px_rgba(129,140,248,0.95)]'
                                        : auraTone === 'red-orange-yellow'
                                          ? 'drop-shadow-[0_0_8px_rgba(250,204,21,0.95)]'
                                          : auraTone === 'white-purple'
                                            ? 'drop-shadow-[0_0_8px_rgba(192,132,252,0.95)]'
                                            : 'drop-shadow-[0_0_8px_rgba(253,224,71,0.9)]'
                }`}
              />
              <span>BƯỚC VÀO THẾ GIỚI</span>
            </span>
          </button>
        </div>
      )}

      {/* Collapsible Right-Hand Character List Drawer */}
      {!drawerOpen ? (
        <button
          type="button"
          onClick={() => {
            playClickChime();
            setDrawerOpen(true);
          }}
          className="fixed right-3 top-16 z-30 inline-flex items-center gap-2 rounded-xl border border-purple-200/25 bg-[#090414]/82 px-3.5 py-2 text-xs font-semibold text-purple-100 backdrop-blur-md transition-colors hover:border-purple-200/60"
        >
          <PanelRightOpen className="h-4 w-4" />
          <span>Danh sách ({characters.length})</span>
        </button>
      ) : (
        <aside className="fixed bottom-4 right-3 top-16 z-30 flex w-72 max-w-[86vw] flex-col overflow-hidden rounded-2xl border border-purple-200/22 bg-[#080412]/82 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-purple-200/15 px-3.5 py-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-white">
                NHÂN VẬT &amp; THẾ GIỚI
              </p>
              <p className="text-[11px] text-[#b8acd4]">{characters.length} thực thể</p>
            </div>
            <button
              type="button"
              onClick={() => {
                playClickChime();
                setDrawerOpen(false);
              }}
              aria-label="Thu gọn danh sách"
              className="rounded-lg border border-purple-200/20 p-1.5 text-purple-200 transition-colors hover:border-purple-200/55 hover:text-white"
            >
              <PanelRightClose className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2 border-b border-purple-200/12 p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9d90bc]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm nhân vật, thế giới…"
                className="w-full rounded-lg border border-purple-200/20 bg-[#05020b]/85 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-[#8679a6] focus:border-purple-300 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={openCreateForm}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-purple-300/35 bg-purple-900/35 py-1.5 text-xs font-semibold text-purple-100 transition-colors hover:bg-purple-800/50"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Thêm nhân vật</span>
            </button>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto p-2.5">
            {filteredCharacters.map((char) => {
              const isSelected = char.id === activeCharacter?.id;
              const confirmingDelete = deleteConfirmId === char.id;
              const backdrop = CHARACTER_BACKDROP_MAP[char.id];

              return (
                <div
                  key={char.id}
                  className={`rounded-xl border p-2.5 transition-all ${
                    isSelected
                      ? 'border-purple-300/65 bg-purple-900/30 shadow-[0_0_20px_rgba(168,85,247,0.22)]'
                      : 'border-purple-200/14 bg-[#0d061d]/70 hover:border-purple-200/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      playClickChime();
                      onSelectCharacter(char.id);
                    }}
                    className="flex w-full items-center gap-2.5 text-left"
                  >
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-purple-200/25 bg-[#05020c]">
                      {backdrop && (
                        <>
                          <img
                            src={backdrop.src}
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0"
                            style={{
                              background: backdrop.glowGradient,
                              opacity: backdrop.cardGlowOpacity,
                            }}
                          />
                        </>
                      )}
                      {char.imageUrl ? (
                        <img
                          src={char.imageUrl}
                          alt={char.name}
                          referrerPolicy="no-referrer"
                          className={
                            backdrop
                              ? 'relative z-10 h-full w-full object-contain object-bottom pt-0.5'
                              : 'h-full w-full object-cover object-top'
                          }
                        />
                      ) : (
                        <div className="relative z-10 flex h-full w-full items-center justify-center text-xs text-purple-300/70">
                          ✦
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-white">{char.name}</p>
                      <p className="truncate text-[11px] text-purple-200/80">
                        {char.worldName || char.faction}
                      </p>
                    </div>
                  </button>

                  <div className="mt-2 flex items-center justify-end gap-1.5 border-t border-purple-200/10 pt-1.5">
                    {confirmingDelete ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            if (characters.length <= 1) {
                              onFlashNotice('Cần giữ lại ít nhất 1 nhân vật trong cổng.');
                              setDeleteConfirmId(null);
                              return;
                            }
                            onDeleteCharacter(char.id);
                            setDeleteConfirmId(null);
                            onFlashNotice(`Đã xóa "${char.name}".`);
                          }}
                          className="rounded px-2 py-0.5 text-[11px] font-semibold text-rose-300 hover:bg-rose-950/60"
                        >
                          Xác nhận xóa
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(null)}
                          className="rounded px-2 py-0.5 text-[11px] text-[#b8acd4] hover:text-white"
                        >
                          Hủy
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => openEditForm(char)}
                          aria-label={`Chỉnh sửa ${char.name}`}
                          className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] text-purple-200 hover:bg-purple-900/40"
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>Sửa</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(char.id)}
                          aria-label={`Xóa ${char.name}`}
                          className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] text-[#b8acd4] hover:text-rose-300"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Xóa</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {filteredCharacters.length === 0 && (
              <p className="py-6 text-center text-xs text-[#9c8fbe]">
                Không tìm thấy nhân vật phù hợp.
              </p>
            )}
          </div>
        </aside>
      )}

      {/* Shared Character Editor Modal (Synced with CHAR) */}
      {editorMode && (
        <CharacterEditorModal
          mode={editorMode}
          initialCharacter={editingCharacter}
          worlds={worlds}
          factions={factions}
          races={races}
          onClose={() => setEditorMode(null)}
          onSave={(savedChar, ensureWorld) => {
            onSaveSharedCharacter(savedChar, ensureWorld);
            onSelectCharacter(savedChar.id);
            setEditorMode(null);
            onFlashNotice(
              `Đã lưu "${savedChar.name}" và đồng bộ trực tiếp với CHAR & Gallery.`
            );
          }}
          onErrorNotice={onFlashNotice}
        />
      )}
    </section>
  );
}
