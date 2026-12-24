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
import { WorldCharacterDetailView } from './WorldCharacterDetailView';
import {
  MAGIC_GATE_FRAME_SRC,
  ROLEPLAY_COSMIC_BACKDROP_SRC,
} from '../data/worldData';
import { playClickChime, playGateOpen } from '../utils/sound';
import type {
  FactionItem,
  GalleryEntry,
  LocationItem,
  RaceItem,
  RelationshipItem,
  RoleplayCharacter,
  UserCharacter,
  UserRoleplayTurn,
  WorldItem,
} from '../types/system';

interface RoleplayPortalViewProps {
  characters: RoleplayCharacter[];
  activeCharacterId: string;
  worlds: WorldItem[];
  factions: FactionItem[];
  races: RaceItem[];
  locations: LocationItem[];
  relationships: RelationshipItem[];
  userCharacters: UserCharacter[];
  turnsByChar: Record<string, UserRoleplayTurn[]>;
  onSelectCharacter: (id: string) => void;
  onSaveSharedCharacter: (char: RoleplayCharacter, ensureWorld?: WorldItem) => void;
  onDeleteCharacter: (id: string) => void;
  onAddTurn: (charId: string, turn: UserRoleplayTurn) => void;
  onOpenInChar: (charId: string) => void;
  onSaveMemory: (entry: GalleryEntry) => void;
  onFlashNotice: (msg: string) => void;
}

export function RoleplayPortalView({
  characters,
  activeCharacterId,
  worlds,
  factions,
  races,
  locations,
  relationships,
  userCharacters,
  turnsByChar,
  onSelectCharacter,
  onSaveSharedCharacter,
  onDeleteCharacter,
  onAddTurn,
  onOpenInChar,
  onSaveMemory,
  onFlashNotice,
}: RoleplayPortalViewProps) {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [portalTransitioning, setPortalTransitioning] = useState(false);
  const [enteredWorld, setEnteredWorld] = useState(false);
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
      setEnteredWorld(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1150);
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
  /* ENTERED WORLD ROLEPLAY SCENE (Unified with CHAR Detail View)              */
  /* ------------------------------------------------------------------------ */
  if (enteredWorld && activeCharacter) {
    return (
      <>
        <WorldCharacterDetailView
          character={activeCharacter}
          worlds={worlds}
          factions={factions}
          races={races}
          locations={locations}
          relationships={relationships}
          userCharacters={userCharacters}
          turns={turnsByChar[activeCharacter.id] || []}
          backLabel="Quay lại Cổng Thế Giới"
          onBack={() => setEnteredWorld(false)}
          onEditCharacter={() => openEditForm(activeCharacter)}
          secondaryActionLabel="Mở trong CHAR"
          onSecondaryAction={() => onOpenInChar(activeCharacter.id)}
          onAddTurn={onAddTurn}
          onSaveMemory={onSaveMemory}
          onFlashNotice={onFlashNotice}
        />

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
      </>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* 01. ROLEPLAY — CỔNG ĐA THẾ GIỚI & NHÂN VẬT ĐỨNG SAU CỔNG                 */
  /* ------------------------------------------------------------------------ */
  return (
    <section className="relative h-screen w-screen overflow-hidden bg-[#06040d]">
      {/* Exact 16:9 aligned stage preserving cosmic sky & gate frame proportions */}
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden transition-transform duration-[1100ms] ease-in ${
          portalTransitioning ? 'scale-[1.18]' : 'scale-100'
        }`}
        style={{
          aspectRatio: '16 / 9',
          width: 'max(100vw, calc(100vh * 16 / 9))',
          height: 'max(100vh, calc(100vw * 9 / 16))',
        }}
      >
        {/* 1. Cosmic Purple Sky Backdrop */}
        <img
          src={ROLEPLAY_COSMIC_BACKDROP_SRC}
          alt="Bầu trời đêm tím huyền ảo"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full select-none object-cover object-center"
        />

        {/* Ambient golden-violet portal glow around doorway (expands behind character on entry) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 blur-2xl transition-all duration-[1100ms] ease-out ${
            portalTransitioning ? 'scale-[1.85] opacity-100' : 'animate-aurora opacity-75'
          }`}
          style={{
            background:
              'radial-gradient(ellipse 45% 57% at 50% 54%, rgba(251, 191, 36, 0.54) 0%, rgba(245, 158, 11, 0.32) 49%, rgba(168, 85, 247, 0.22) 75%, transparent 94%)',
          }}
        />

        {/* 2. Portal Backdrop BEHIND Gate 02 & Character (Aligned with 02 archway) */}
        <div
          className="pointer-events-none absolute z-[2] overflow-hidden"
          style={{
            left: '40.5%',
            width: '19%',
            top: '20.5%',
            height: '65.5%',
            borderRadius: '50% 50% 0 0 / 26% 26% 0 0',
            boxShadow: 'inset 0 0 42px rgba(251, 191, 36, 0.48)',
          }}
        >
          {/* World atmosphere backdrop behind the representative character */}
          {matchedWorld?.imageUrl && (
            <img
              key={`world-bg-${matchedWorld.id}`}
              src={matchedWorld.imageUrl}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="animate-world-enter absolute inset-0 h-full w-full object-cover object-center opacity-45 blur-[1px]"
            />
          )}
          {/* Golden luminous doorway sanctuary aura behind the character */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(254, 240, 138, 0.56) 0%, rgba(245, 158, 11, 0.38) 55%, rgba(217, 119, 6, 0.2) 86%, transparent 100%)',
            }}
          />

          {/* Expanding luminous light BEHIND the character when entering the world */}
          {portalTransitioning && (
            <div
              aria-hidden="true"
              className="animate-gold-entry pointer-events-none absolute inset-0 z-[1]"
              style={{
                background:
                  'radial-gradient(circle at 50% 46%, rgba(254, 249, 195, 0.96) 0%, rgba(251, 191, 36, 0.76) 50%, rgba(217, 119, 6, 0.34) 82%, transparent 100%)',
              }}
            />
          )}
        </div>

        {/* 2B. Representative Character Scaled to Fit Gate Archway (Behind Gate 02 & 3D Doors) */}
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
              className="animate-world-enter h-full w-full select-none object-contain object-bottom drop-shadow-[0_0_40px_rgba(251,191,36,0.68)]"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center px-3 text-center">
              <Sparkles className="h-8 w-8 text-amber-200/85" />
              <p className="font-display mt-2 text-lg font-semibold text-white">
                {activeCharacter?.name}
              </p>
            </div>
          )}
        </div>

        {/* 2C. Threshold Mist & 3D Inward-Rotating Filigree Portal Doors (Inside Archway, In Front of Character) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[5] overflow-hidden"
          style={{
            left: '40.5%',
            width: '19%',
            top: '20.5%',
            height: '65.5%',
            borderRadius: '50% 50% 0 0 / 26% 26% 0 0',
            perspective: '1100px',
          }}
        >
          {/* Warm golden threshold shimmer at doorway floor (no dark shadow overlay) */}
          <div
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                'radial-gradient(ellipse 83% 31% at 50% 94%, rgba(253, 224, 71, 0.42) 0%, rgba(245, 158, 11, 0.2) 60%, transparent 100%)',
            }}
          />

          {/* 3D Inward-Rotating Sheer Golden Filigree Portal Doors */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-1/2 origin-left border-r border-amber-200/60 bg-gradient-to-r from-amber-300/12 via-amber-200/8 to-amber-100/18 transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: portalTransitioning ? 'rotateY(-122deg)' : 'rotateY(-74deg)',
              boxShadow: 'inset -6px 0 22px rgba(251, 191, 36, 0.45)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-[2] w-1/2 origin-right border-l border-amber-200/60 bg-gradient-to-l from-amber-300/12 via-amber-200/8 to-amber-100/18 transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: portalTransitioning ? 'rotateY(122deg)' : 'rotateY(74deg)',
              boxShadow: 'inset 6px 0 22px rgba(251, 191, 36, 0.45)',
            }}
          />

        </div>

        {/* 3. Foreground Gothic Gate 02 (Unmodified shape, flowers, banners & lanterns) */}
        <img
          src={MAGIC_GATE_FRAME_SRC}
          alt="Cổng ma thuật Hắc Lãnh Nguyệt"
          referrerPolicy="no-referrer"
          className="pointer-events-none relative z-10 h-full w-full select-none object-cover object-center drop-shadow-[0_0_30px_rgba(251,191,36,0.42)]"
        />

        {/* Left & Right Arrow Navigation Tightly Flanking Gate 02 */}
        <button
          type="button"
          onClick={() => handleCycleCharacter(-1)}
          aria-label="Thế giới trước"
          style={{ left: '37.2%', top: '55%' }}
          className="absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-purple-200/25 bg-[#080412]/35 text-purple-100/90 backdrop-blur-sm transition-all hover:scale-105 hover:border-purple-200/70 hover:bg-purple-900/50 hover:text-white sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => handleCycleCharacter(1)}
          aria-label="Thế giới tiếp theo"
          style={{ left: '62.8%', top: '55%' }}
          className="absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-purple-200/25 bg-[#080412]/35 text-purple-100/90 backdrop-blur-sm transition-all hover:scale-105 hover:border-purple-200/70 hover:bg-purple-900/50 hover:text-white sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Frameless BƯỚC VÀO THẾ GIỚI Button with Golden Radial Aura & White Text (hides immediately on click) */}
      {activeCharacter && !portalTransitioning && (
        <div className="fixed bottom-5 left-1/2 z-20 -translate-x-1/2 text-center">
          <button
            type="button"
            onClick={handleEnterWorld}
            className="group relative inline-flex items-center justify-center px-14 py-4 text-xs font-semibold tracking-[0.2em] text-white transition-all duration-300 hover:scale-[1.05] focus-visible:outline-none"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-3 -inset-y-0.5 rounded-full bg-radial from-amber-400/78 via-amber-500/44 to-transparent blur-lg transition-all duration-300 group-hover:scale-110 group-hover:from-amber-300/92 group-hover:via-amber-500/58"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full bg-radial from-yellow-200/68 via-amber-400/38 to-transparent blur-md transition-all duration-300 group-hover:from-yellow-100/88"
            />
            <span className="relative z-10 inline-flex items-center gap-2 text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.92)]">
              <Sparkles className="h-3.5 w-3.5 text-white drop-shadow-[0_0_8px_rgba(253,224,71,0.9)]" />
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
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-purple-200/25 bg-[#05020c]">
                      {char.imageUrl ? (
                        <img
                          src={char.imageUrl}
                          alt={char.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-purple-300/70">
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
