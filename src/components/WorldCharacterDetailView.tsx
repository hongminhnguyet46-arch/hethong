import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Edit3,
  Sparkles,
  X,
} from 'lucide-react';
import { CrystalSummonStage } from './CrystalSummonStage';
import { DossierMediaCard } from './DossierMediaCard';
import { DossierPaletteEditor } from './DossierPaletteEditor';
import {
  DOSSIER_MEDIA_SLOTS,
  DOSSIER_SECTIONS,
  DOSSIER_STAT_DEFS,
  countSectionFilled,
  countTotalDossierProgress,
  resolveDossierFieldValue,
  resolveDossierMediaSlot,
  type DossierSectionDef,
} from '../data/dossierSchema';
import {
  CITADEL_BACKDROP_SRC,
} from '../data/worldData';
import { playClickChime } from '../utils/sound';
import type {
  CharacterDossier,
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

interface WorldCharacterDetailViewProps {
  character: RoleplayCharacter;
  worlds: WorldItem[];
  factions: FactionItem[];
  races: RaceItem[];
  locations: LocationItem[];
  relationships: RelationshipItem[];
  userCharacters: UserCharacter[];
  turns: UserRoleplayTurn[];
  backLabel: string;
  onBack: () => void;
  onEditCharacter: () => void;
  onUpdateCharacter: (updated: RoleplayCharacter) => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  useSparkleOnSecondary?: boolean;
  onAddTurn: (charId: string, turn: UserRoleplayTurn) => void;
  onSaveMemory: (entry: GalleryEntry) => void;
  onFlashNotice: (msg: string) => void;
  worldPeers?: RoleplayCharacter[];
  onSelectPeer?: (charId: string) => void;
  wrapperClassName?: string;
  headerLabel?: string;
}

const buildInitialOpenState = (): Record<string, boolean> => {
  const initial: Record<string, boolean> = {};
  for (const sec of DOSSIER_SECTIONS) {
    initial[sec.id] = Boolean(sec.defaultOpen);
  }
  return initial;
};

export function WorldCharacterDetailView({
  character,
  worlds,
  factions,
  races,
  locations,
  relationships,
  userCharacters: _userCharacters,
  turns: _turns,
  backLabel,
  onBack,
  onEditCharacter,
  onUpdateCharacter,
  secondaryActionLabel,
  onSecondaryAction,
  useSparkleOnSecondary = false,
  onAddTurn: _onAddTurn,
  onSaveMemory: _onSaveMemory,
  onFlashNotice,
  worldPeers = [],
  onSelectPeer,
  wrapperClassName = 'min-h-screen px-4 pb-16 pt-20 sm:px-8',
  headerLabel = 'Hồ sơ nhân vật',
}: WorldCharacterDetailViewProps) {
  const [editMode, setEditMode] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(
    buildInitialOpenState
  );
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);
  const rightScrollRef = useRef<HTMLDivElement | null>(null);

  const peerIndex = worldPeers.findIndex((p) => p.id === character.id);
  const hasWorldSwitcher = Boolean(onSelectPeer && worldPeers.length > 1 && peerIndex >= 0);
  const prevPeer = hasWorldSwitcher
    ? worldPeers[(peerIndex - 1 + worldPeers.length) % worldPeers.length]
    : null;
  const nextPeer = hasWorldSwitcher
    ? worldPeers[(peerIndex + 1) % worldPeers.length]
    : null;

  const switchToPeer = (peer: RoleplayCharacter | null) => {
    if (!peer || !onSelectPeer) return;
    playClickChime();
    setEditMode(false);
    onSelectPeer(peer.id);
    if (rightScrollRef.current) {
      rightScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  useEffect(() => {
    if (!hasWorldSwitcher || lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' && prevPeer) {
        e.preventDefault();
        switchToPeer(prevPeer);
      } else if (e.key === 'ArrowRight' && nextPeer) {
        e.preventDefault();
        switchToPeer(nextPeer);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const matchedWorld =
    worlds.find(
      (w) =>
        w.id === character.worldId ||
        w.name.toLowerCase() === (character.worldName || '').toLowerCase()
    ) || worlds[0];

  const worldBanner = matchedWorld?.imageUrl || CITADEL_BACKDROP_SRC;

  const matchedFaction = factions.find(
    (f) => f.name.toLowerCase() === character.faction.toLowerCase()
  );
  const worldLocations = locations.filter(
    (l) =>
      matchedWorld &&
      l.worldName.toLowerCase() === matchedWorld.name.toLowerCase()
  );
  const matchedRace = races.find(
    (r) => r.name.toLowerCase() === character.race.toLowerCase()
  );
  const linkedRelationships = relationships.filter(
    (rel) =>
      rel.fromName.toLowerCase() === character.name.toLowerCase() ||
      rel.toName.toLowerCase() === character.name.toLowerCase()
  );

  const totalProgress = useMemo(
    () => countTotalDossierProgress(character),
    [character]
  );

  const dominantPalette = character.dossier?.colorPalette || [];
  const outfitPalette = character.dossier?.outfitPalette || [];
  const emblemSrc = resolveDossierMediaSlot(character, 'symbol');
  const fullBodySrc = resolveDossierMediaSlot(character, 'fullBody');

  const updateDossier = (mutator: (prev: CharacterDossier) => CharacterDossier) => {
    const prev: CharacterDossier = character.dossier || {};
    onUpdateCharacter({
      ...character,
      dossier: mutator(prev),
    });
  };

  const handleFieldChange = (sectionId: string, fieldKey: string, value: string) => {
    updateDossier((prev) => ({
      ...prev,
      sections: {
        ...(prev.sections || {}),
        [sectionId]: {
          ...((prev.sections && prev.sections[sectionId]) || {}),
          [fieldKey]: value,
        },
      },
    }));
  };

  const handleMediaSlotChange = (slotKey: string, nextSrc: string) => {
    updateDossier((prev) => ({
      ...prev,
      mediaSlots: {
        ...(prev.mediaSlots || {}),
        [slotKey]: nextSrc,
      },
    }));
  };

  const handleStatChange = (statKey: string, raw: string) => {
    const trimmed = raw.trim();
    const nextVal = trimmed === '' ? null : Math.max(0, Math.min(100, Number(trimmed) || 0));
    updateDossier((prev) => ({
      ...prev,
      stats: {
        ...(prev.stats || {}),
        [statKey]: nextVal,
      },
    }));
  };

  const handleJumpToSection = (sectionId: string) => {
    playClickChime();
    if (sectionId.startsWith('section-')) {
      setOpenSections((prev) => ({ ...prev, [sectionId]: true }));
    }
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 30);
  };

  const handleExpandAll = () => {
    playClickChime();
    const next: Record<string, boolean> = {};
    for (const sec of DOSSIER_SECTIONS) next[sec.id] = true;
    setOpenSections(next);
  };

  const handleCollapseAll = () => {
    playClickChime();
    const next: Record<string, boolean> = {};
    for (const sec of DOSSIER_SECTIONS) next[sec.id] = false;
    setOpenSections(next);
  };

  const renderSectionExtra = (sec: DossierSectionDef) => (
    <div className="space-y-6">
      {/* Color Swatches */}
      {sec.hasColorPalette && (
        <div className="border-t border-white/14 pt-5">
          <DossierPaletteEditor
            title={
              sec.code === 'A' ? 'Bảng màu chủ đạo' : 'Bảng màu đại diện'
            }
            colors={dominantPalette}
            editMode={editMode}
            onChange={(nextColors) =>
              updateDossier((prev) => ({ ...prev, colorPalette: nextColors }))
            }
          />
        </div>
      )}

      {sec.hasOutfitPalette && (
        <div className="border-t border-white/14 pt-5">
          <DossierPaletteEditor
            title="Bảng màu trang phục (mã màu)"
            colors={outfitPalette}
            editMode={editMode}
            onChange={(nextColors) =>
              updateDossier((prev) => ({ ...prev, outfitPalette: nextColors }))
            }
          />
        </div>
      )}

      {/* Optional Numeric Stats in Section J */}
      {sec.hasStats && (
        <div className="border-t border-white/14 pt-5">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-xs font-semibold text-white">
              Chỉ số đánh giá (chỉ hiển thị khi có dữ liệu)
            </h4>
            {editMode && (
              <span className="text-[11px] text-purple-100/85">
                Nhập 0–100 hoặc để trống
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {DOSSIER_STAT_DEFS.map((st) => {
              const val = character.dossier?.stats?.[st.key];
              const hasValue = typeof val === 'number' && !Number.isNaN(val);
              return (
                <div key={st.key} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-white/95">{st.label}</span>
                    {editMode ? (
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={hasValue ? val : ''}
                        onChange={(e) => handleStatChange(st.key, e.target.value)}
                        placeholder="Trống"
                        className="font-mono-tabular w-20 rounded-lg border border-white/35 bg-white/20 px-2 py-1 text-right text-xs text-white focus:border-white focus:outline-none"
                      />
                    ) : hasValue ? (
                      <span className="font-mono-tabular font-medium text-white">
                        {val}/100
                      </span>
                    ) : (
                      <span className="italic text-purple-100/80">Chưa cập nhật</span>
                    )}
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                    {hasValue && (
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-300 to-fuchsia-200 transition-all duration-300"
                        style={{ width: `${val}%` }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Synced Race Lore inside Section B */}
      {sec.code === 'B' && matchedRace && (
        <div className="border-t border-white/14 pt-4 text-xs leading-relaxed text-white/95">
          <p className="font-semibold text-white">
            Hồ sơ chủng tộc liên kết · {matchedRace.name}
          </p>
          <p className="mt-1">
            {matchedRace.lore}
            {matchedRace.innateAbilities ? ` (${matchedRace.innateAbilities})` : ''}
          </p>
        </div>
      )}

      {/* Synced Relationships inside Section N */}
      {sec.code === 'N' && linkedRelationships.length > 0 && (
        <div className="border-t border-white/14 pt-4 text-xs leading-relaxed text-white/95">
          <p className="font-semibold text-white">
            Mạng lưới quan hệ liên kết trong CHAR
          </p>
          <ul className="mt-2 divide-y divide-white/12">
            {linkedRelationships.map((rel) => (
              <li key={rel.id} className="py-2">
                <span className="font-medium text-white">
                  {rel.fromName} ↔ {rel.toName}
                </span>
                <span className="mx-2 text-purple-100/75">·</span>
                <span className="text-purple-100">{rel.bondType}</span>
                <p className="mt-0.5 text-white/90">{rel.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Section-Specific Media Slots */}
      {sec.mediaSlots && sec.mediaSlots.length > 0 && (
        <div className="border-t border-white/14 pt-5">
          <p className="mb-3 text-xs font-semibold text-white">
            Hình ảnh tham chiếu · {sec.title}
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {sec.mediaSlots.map((slot) => (
              <DossierMediaCard
                key={`${sec.id}-${slot.key}`}
                slot={slot}
                src={resolveDossierMediaSlot(character, slot.key)}
                editMode={editMode}
                onUpdate={(nextSrc) => handleMediaSlotChange(slot.key, nextSrc)}
                onZoom={(src, caption) => setLightbox({ src, caption })}
                onErrorNotice={onFlashNotice}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const isKoroCrystal =
    character.id === 'koro-sensei' || character.worldId === 'world-koro-kunugigaoka';
  const isKoroPortrait = character.id === 'koro-sensei';

  return (
    <section
      className={
        isKoroCrystal
          ? 'px-4 pb-16 pt-20 sm:px-8 lg:fixed lg:inset-0 lg:z-10 lg:overflow-hidden lg:p-0'
          : wrapperClassName
      }
    >
      <div
        className={
          isKoroCrystal ? 'h-full w-full' : 'mx-auto max-w-[1280px]'
        }
      >
        {/* MAIN SPLIT: FIXED FRAMELESS CHARACTER (LEFT) + SCROLLABLE DOSSIER (RIGHT) */}
        <div
          className={
            isKoroCrystal
              ? 'flex flex-col gap-6 lg:flex-row lg:h-full lg:w-full lg:gap-0'
              : 'grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8'
          }
        >
          {/* Desktop spacer reserving exact space under the fixed character */}
          {!isKoroCrystal && (
            <div className="hidden lg:col-span-5 lg:block xl:col-span-4" aria-hidden="true" />
          )}

          {/* Frameless Full-Body Character: large, pinned left on desktop, with same-world arrow switcher */}
          <div
            className={
              isKoroCrystal
                ? 'relative flex items-end justify-center lg:h-full lg:w-1/2 lg:shrink-0 lg:px-6 lg:pt-12'
                : 'pointer-events-none relative flex items-end justify-center lg:fixed lg:bottom-0 lg:left-[max(0px,calc(50%-45rem))] lg:top-10 lg:z-20 lg:w-[min(39vw,32rem)] xl:w-[min(36vw,32.5rem)]'
            }
          >
            {hasWorldSwitcher && prevPeer && nextPeer && (
              <>
                <button
                  type="button"
                  onClick={() => switchToPeer(prevPeer)}
                  aria-label={`Nhân vật trước: ${prevPeer.name}`}
                  title={`Trước: ${prevPeer.name}`}
                  className="pointer-events-auto absolute left-2 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:border-white/80 hover:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-4 lg:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => switchToPeer(nextPeer)}
                  aria-label={`Nhân vật tiếp theo: ${nextPeer.name}`}
                  title={`Tiếp theo: ${nextPeer.name}`}
                  className="pointer-events-auto absolute right-2 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:border-white/80 hover:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-4 lg:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              className={
                isKoroCrystal
                  ? 'pointer-events-none flex h-full w-full max-w-[35.8rem] items-end justify-center'
                  : 'contents'
              }
            >
              <CrystalSummonStage
                idPrefix={character.id}
                auraColor={character.auraColor}
                variant={isKoroCrystal ? 'koro-crystal' : 'default'}
              >
                {fullBodySrc ? (
                  <img
                    src={fullBodySrc}
                    alt={character.name}
                    referrerPolicy="no-referrer"
                    className={`${
                      isKoroPortrait
                        ? 'max-h-[78%] origin-center scale-110'
                        : isKoroCrystal
                          ? 'max-h-[78%] origin-center scale-105'
                          : 'max-h-[82%]'
                    } w-full select-none object-contain object-bottom`}
                  />
                ) : (
                  <div className="flex h-[32vh] items-center justify-center text-sm italic text-white/85 lg:h-full">
                    Chưa cập nhật ảnh toàn thân
                  </div>
                )}
              </CrystalSummonStage>
            </div>
          </div>

          {/* Scrollable Info Column */}
          <div
            className={
              isKoroCrystal
                ? 'relative z-10 lg:flex lg:h-full lg:w-1/2 lg:min-w-0 lg:flex-col lg:pt-[76px]'
                : 'animate-panel-rise relative z-10 space-y-5 lg:col-span-7 xl:col-span-8 [text-shadow:0_1px_3px_rgba(0,0,0,0.92),0_2px_8px_rgba(0,0,0,0.75)]'
            }
          >
            <div
              ref={isKoroCrystal ? rightScrollRef : undefined}
              className={
                isKoroCrystal
                  ? 'animate-panel-rise space-y-5 [text-shadow:0_1px_3px_rgba(0,0,0,0.92),0_2px_8px_rgba(0,0,0,0.75)] lg:flex-1 lg:overflow-y-auto lg:pb-16 lg:pl-2 lg:pr-8 lg:pt-6 lg:[mask-image:linear-gradient(to_bottom,transparent_0%,black_22px,black_100%)] xl:pr-10'
                  : 'contents'
              }
            >
            {/* Top Action Toolbar: Chỉnh sửa hồ sơ A–R pinned to far right corner */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playClickChime();
                    onBack();
                  }}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/35 bg-white/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-white/65 hover:bg-white/30"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{backLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={onEditCharacter}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/35 bg-white/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-white/65 hover:bg-white/30"
                >
                  <span>Sửa thông tin chung</span>
                </button>

                {secondaryActionLabel && onSecondaryAction && (
                  <button
                    type="button"
                    onClick={() => {
                      playClickChime();
                      onSecondaryAction();
                    }}
                    className={
                      useSparkleOnSecondary
                        ? 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-purple-500/90 to-fuchsia-500/90 px-4 py-2 text-xs font-medium text-white hover:brightness-110'
                        : 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/35 bg-white/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-md hover:border-white/65 hover:bg-white/30'
                    }
                  >
                    {useSparkleOnSecondary && <Sparkles className="h-3.5 w-3.5" />}
                    <span>{secondaryActionLabel}</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  playClickChime();
                  setEditMode((v) => !v);
                }}
                className={`ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-medium backdrop-blur-md transition-colors ${
                  editMode
                    ? 'border-purple-200/80 bg-purple-600/70 text-white'
                    : 'border-white/35 bg-white/20 text-white hover:border-white/65 hover:bg-white/30'
                }`}
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>{editMode ? 'Hoàn tất chỉnh sửa' : 'Chỉnh sửa hồ sơ A–R'}</span>
              </button>
            </div>

            {/* Editorial Header Sheet (No Opening Dialogue Pull-Quote) */}
            <article className="rounded-2xl border border-white/30 bg-white/20 p-6 backdrop-blur-md sm:p-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-purple-50/95">
                    <span>{headerLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{character.worldName || matchedWorld?.name || 'Chưa cập nhật'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      Hoàn thiện {totalProgress.filled}/{totalProgress.total} mục
                    </span>
                  </div>

                  {hasWorldSwitcher && prevPeer && nextPeer && (
                    <div className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/30 bg-white/15 p-1 backdrop-blur-md">
                      <button
                        type="button"
                        onClick={() => switchToPeer(prevPeer)}
                        aria-label={`Nhân vật trước: ${prevPeer.name}`}
                        title={`Trước: ${prevPeer.name}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-white transition hover:bg-white/25"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <span className="font-mono-tabular px-1.5 text-[11px] font-medium text-white">
                        {peerIndex + 1}/{worldPeers.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => switchToPeer(nextPeer)}
                        aria-label={`Nhân vật tiếp theo: ${nextPeer.name}`}
                        title={`Tiếp theo: ${nextPeer.name}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-white transition hover:bg-white/25"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <h1 className="font-display text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl">
                    {character.name}
                  </h1>
                  <p className="mt-2 text-sm text-purple-100">
                    {character.title || 'Chưa cập nhật danh hiệu'}
                  </p>
                  {character.genres.length > 0 && (
                    <p className="mt-2 text-xs text-purple-50/90">
                      {character.genres.join(' · ')}
                    </p>
                  )}
                </div>

                <p className={`${isKoroCrystal ? 'max-w-none' : 'max-w-2xl'} text-sm leading-relaxed text-white`}>
                  {character.shortDesc || 'Chưa cập nhật giới thiệu ngắn.'}
                </p>

                {/* Dominant Color Palette + Emblem Quick Read */}
                <div className="grid grid-cols-1 gap-6 border-t border-white/14 pt-5 sm:grid-cols-12">
                  <div className="sm:col-span-8">
                    <DossierPaletteEditor
                      title="Bảng màu chủ đạo"
                      colors={dominantPalette}
                      editMode={editMode}
                      onChange={(nextColors) =>
                        updateDossier((prev) => ({ ...prev, colorPalette: nextColors }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <p className="mb-2 text-xs font-medium text-purple-50">
                      Biểu tượng đại diện
                    </p>
                    {emblemSrc ? (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            src: emblemSrc,
                            caption: `${character.name} — Biểu tượng đại diện`,
                          })
                        }
                        className="h-16 w-16 overflow-hidden rounded-lg border border-white/35 bg-white/20"
                      >
                        <img
                          src={emblemSrc}
                          alt="Biểu tượng đại diện"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ) : (
                      <p className="text-xs italic text-purple-100/80">Chưa cập nhật</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Compact World Reference Strip */}
              <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5">
                  <img
                    src={worldBanner}
                    alt={character.worldName || character.name}
                    referrerPolicy="no-referrer"
                    onClick={() =>
                      setLightbox({
                        src: worldBanner,
                        caption: character.worldName || matchedWorld?.name || character.name,
                      })
                    }
                    className="h-14 w-24 shrink-0 cursor-zoom-in rounded-lg border border-white/20 object-cover object-center"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      {character.worldName || matchedWorld?.name || character.faction}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-white/90">
                      {matchedFaction?.territory ||
                        matchedWorld?.atmosphere ||
                        'Chưa cập nhật địa bàn thế giới.'}
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Edit Mode Helper Notice */}
            {editMode && (
              <div className="rounded-xl border border-white/35 bg-white/20 px-5 py-3.5 text-xs leading-relaxed text-white backdrop-blur-md">
                Đang bật <strong>Chế độ chỉnh sửa hồ sơ A–R</strong>. Mọi thay đổi văn bản, màu
                sắc, chỉ số và hình ảnh đều được lưu tự động. Các mục chưa có dữ liệu sẽ hiển thị
                <strong> Chưa cập nhật</strong>; bấm <strong>Không áp dụng</strong> với những mục
                không thuộc về nhân vật này.
              </div>
            )}

            {/* Compact Editorial Jump Index (A–R) */}
            <div className="rounded-2xl border border-white/30 bg-white/20 p-4 backdrop-blur-md">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-white">
                  Mục lục hồ sơ (A–R)
                </h2>
                <div className="flex items-center gap-2 text-[11px] text-purple-50/90">
                  <button
                    type="button"
                    onClick={handleExpandAll}
                    className="hover:text-white"
                  >
                    Mở hết
                  </button>
                  <span aria-hidden="true">/</span>
                  <button
                    type="button"
                    onClick={handleCollapseAll}
                    className="hover:text-white"
                  >
                    Thu gọn
                  </button>
                </div>
              </div>

              <nav
                aria-label="Mục lục hồ sơ nhân vật từ A đến R"
                className="flex gap-1.5 overflow-x-auto pb-1"
              >
                {DOSSIER_SECTIONS.map((sec) => {
                  const stats = countSectionFilled(character, sec);
                  const isOpen = Boolean(openSections[sec.id]);
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleJumpToSection(sec.id)}
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                        isOpen
                          ? 'bg-white/18 text-white'
                          : 'bg-white/8 text-white/90 hover:bg-white/16 hover:text-white'
                      }`}
                    >
                      <span className="font-mono-tabular text-[11px] text-purple-100">
                        {sec.code}.
                      </span>
                      <span>{sec.title}</span>
                      <span className="font-mono-tabular text-[10px] text-purple-100/80">
                        {stats.filled}/{stats.total}
                      </span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleJumpToSection('reference-gallery')}
                  className="shrink-0 whitespace-nowrap rounded-lg bg-white/8 px-2.5 py-1.5 text-xs text-white/90 transition-colors hover:bg-white/16 hover:text-white"
                >
                  Thư viện ảnh
                </button>
              </nav>
            </div>

            {/* Main Editorial Chapters A -> R */}
            <div className="space-y-4">
            {DOSSIER_SECTIONS.map((sec) => {
              const isOpen = Boolean(openSections[sec.id]);
              const stats = countSectionFilled(character, sec);

              return (
                <section
                  key={sec.id}
                  id={sec.id}
                  className={`${
                    isKoroCrystal ? 'scroll-mt-6' : 'scroll-mt-24'
                  } overflow-hidden rounded-2xl border border-white/30 bg-white/20 backdrop-blur-md`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      playClickChime();
                      setOpenSections((prev) => ({ ...prev, [sec.id]: !isOpen }));
                    }}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/8 sm:px-6"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="font-mono-tabular text-xs font-medium text-purple-100">
                          {sec.code}.
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-white">
                          {sec.title}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-xs text-purple-50/90">{sec.subtitle}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="font-mono-tabular text-xs text-purple-50/85">
                        {stats.filled}/{stats.total}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-white/90" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-white/90" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="space-y-6 border-t border-white/14 px-5 pb-6 pt-5 sm:px-6">
                      <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                        {sec.fields.map((field) => {
                          const val = resolveDossierFieldValue(character, sec.id, field);
                          const isNA = val.trim() === 'Không áp dụng';
                          const isEmpty = !val.trim();

                          return (
                            <div
                              key={field.key}
                              className={`border-b border-white/12 pb-3 ${
                                field.multiline ? 'sm:col-span-2' : ''
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <dt className="text-xs font-medium text-purple-50/95">
                                  {field.label}
                                </dt>
                                {editMode && (
                                  <div className="flex items-center gap-2 text-[10px]">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleFieldChange(sec.id, field.key, 'Không áp dụng')
                                      }
                                      className="text-purple-100/85 hover:text-white"
                                    >
                                      Không áp dụng
                                    </button>
                                    {val && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleFieldChange(sec.id, field.key, '')
                                        }
                                        className="text-purple-100/85 hover:text-rose-200"
                                      >
                                        Xóa
                                      </button>
                                    )}
                                  </div>
                                )}
                              </div>

                              <dd className="mt-1.5 text-sm leading-relaxed">
                                {editMode ? (
                                  field.multiline ? (
                                    <textarea
                                      rows={3}
                                      value={val}
                                      onChange={(e) =>
                                        handleFieldChange(sec.id, field.key, e.target.value)
                                      }
                                      placeholder="Chưa cập nhật"
                                      className="w-full rounded-lg border border-white/35 bg-white/20 px-3 py-2 text-sm text-white placeholder:text-white/75 focus:border-white focus:outline-none"
                                    />
                                  ) : (
                                    <input
                                      type="text"
                                      value={val}
                                      onChange={(e) =>
                                        handleFieldChange(sec.id, field.key, e.target.value)
                                      }
                                      placeholder="Chưa cập nhật"
                                      className="w-full rounded-lg border border-white/35 bg-white/20 px-3 py-1.5 text-sm text-white placeholder:text-white/75 focus:border-white focus:outline-none"
                                    />
                                  )
                                ) : isEmpty ? (
                                  <span className="text-xs italic text-purple-100/78">
                                    Chưa cập nhật
                                  </span>
                                ) : isNA ? (
                                  <span className="text-xs italic text-purple-50/88">
                                    Không áp dụng
                                  </span>
                                ) : (
                                  <span className="whitespace-pre-line text-white">
                                    {val}
                                  </span>
                                )}
                              </dd>
                            </div>
                          );
                        })}
                      </dl>

                      {renderSectionExtra(sec)}
                    </div>
                  )}
                </section>
              );
            })}
            </div>

            {/* DEDICATED 12-SLOT VISUAL REFERENCE GALLERY */}
            <section
              id="reference-gallery"
              className={`${
                isKoroCrystal ? 'scroll-mt-6' : 'scroll-mt-24'
              } rounded-2xl border border-white/30 bg-white/20 p-6 backdrop-blur-md`}
            >
              <div className="mb-5 border-b border-white/14 pb-3">
                <h3 className="font-display text-2xl font-semibold text-white">
                  Thư viện hình ảnh tham chiếu
                </h3>
                <p className="mt-0.5 text-xs text-purple-50/90">
                  Toàn bộ 12 khung hình chuẩn (toàn thân, chân dung, mắt, tóc, góc nghiêng,
                  góc sau, trang phục, phụ kiện, biểu tượng, linh vật, tư thế và biểu cảm) —
                  bấm vào ảnh để xem phóng to.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {DOSSIER_MEDIA_SLOTS.map((slot) => (
                  <DossierMediaCard
                    key={`gallery-${slot.key}`}
                    slot={slot}
                    src={resolveDossierMediaSlot(character, slot.key)}
                    editMode={editMode}
                    onUpdate={(nextSrc) => handleMediaSlotChange(slot.key, nextSrc)}
                    onZoom={(src, caption) => setLightbox({ src, caption })}
                    onErrorNotice={onFlashNotice}
                  />
                ))}
              </div>
            </section>

            {/* WORLD CONTEXT & LOCATIONS SUMMARY */}
            {(matchedWorld || worldLocations.length > 0) && (
              <section className="rounded-2xl border border-white/30 bg-white/20 p-6 backdrop-blur-md">
                <h3 className="font-display text-2xl font-semibold text-white">
                  Bối cảnh thế giới · {character.worldName || matchedWorld?.name}
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-6 text-xs leading-relaxed text-white/95 sm:grid-cols-2">
                  <div>
                    <p className="font-medium text-purple-100">Người cai quản / Trấn giữ</p>
                    <p className="mt-1 text-white">
                      {matchedWorld?.rulerOrGuardian || 'Chưa cập nhật'}
                    </p>
                    <p className="mt-3 font-medium text-purple-100">Quy luật thế giới</p>
                    <p className="mt-1">{matchedWorld?.laws || 'Chưa cập nhật'}</p>
                  </div>
                  {worldLocations.length > 0 && (
                    <div>
                      <p className="font-medium text-purple-100">Địa điểm trọng yếu</p>
                      <ul className="mt-1.5 space-y-2">
                        {worldLocations.map((loc) => (
                          <li key={loc.id}>
                            <span className="font-medium text-white">{loc.name}</span> —{' '}
                            {loc.description}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Editorial Image Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] max-w-5xl flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Đóng xem phóng to"
              className="absolute -right-2 -top-10 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-purple-200/25 bg-[#0b0518]/90 text-purple-100 hover:border-purple-200/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              referrerPolicy="no-referrer"
              className="max-h-[82vh] w-auto max-w-full rounded-xl border border-purple-200/20 object-contain"
            />
            <p className="text-center font-display text-lg italic text-purple-100">
              {lightbox.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
