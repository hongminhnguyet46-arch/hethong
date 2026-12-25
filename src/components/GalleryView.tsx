import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { Eye, ImagePlus, Plus, Trash2, X } from 'lucide-react';
import { CHARACTER_BACKDROP_MAP } from '../data/worldData';
import { readFileAsDataUrl } from '../utils/characterStore';
import { playClickChime } from '../utils/sound';
import type {
  FactionItem,
  GalleryCategory,
  GalleryEntry,
  RoleplayCharacter,
} from '../types/system';

interface GalleryViewProps {
  characters: RoleplayCharacter[];
  factions: FactionItem[];
  entries: GalleryEntry[];
  onAddEntry: (entry: GalleryEntry) => void;
  onDeleteEntry: (id: string) => void;
  onFlashNotice: (msg: string) => void;
}

const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'character', label: 'Character Gallery' },
  { id: 'world', label: 'World Gallery' },
  { id: 'faction', label: 'Faction Gallery' },
  { id: 'artwork', label: 'Artwork' },
  { id: 'memory', label: 'Memory Gallery' },
];

function FactionEmblemCardSvg({ type }: { type?: FactionItem['symbolType'] }) {
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 text-purple-200" aria-hidden="true">
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="rgba(88,28,135,0.2)"
        stroke="rgba(216,180,254,0.45)"
        strokeWidth="1.5"
      />
      {type === 'moon' && (
        <>
          <path d="M68 28a28 28 0 1 0 20 46A22 22 0 1 1 68 28Z" fill="rgba(233,213,255,0.9)" />
          <circle cx="78" cy="42" r="4" fill="#f3e8ff" />
        </>
      )}
      {type === 'star' && (
        <path
          d="M60 20 L68 52 L100 60 L68 68 L60 100 L52 68 L20 60 L52 52 Z"
          fill="rgba(216,180,254,0.28)"
          stroke="#e9d5ff"
          strokeWidth="2"
        />
      )}
      {type === 'academy' && (
        <>
          <polygon
            points="60,22 92,46 80,88 40,88 28,46"
            fill="rgba(192,132,252,0.18)"
            stroke="#e9d5ff"
            strokeWidth="2"
          />
          <circle cx="60" cy="60" r="11" fill="rgba(216,180,254,0.65)" />
        </>
      )}
      {type === 'butterfly' && (
        <>
          <path
            d="M60 56 C42 26, 20 40, 32 62 C24 80, 44 90, 60 68 C76 90, 96 80, 88 62 C100 40, 78 26, 60 56 Z"
            fill="rgba(216,180,254,0.42)"
            stroke="#f3e8ff"
            strokeWidth="1.8"
          />
          <line x1="60" y1="36" x2="60" y2="84" stroke="#f3e8ff" strokeWidth="2" />
        </>
      )}
      {(type === 'islands' || !type) && (
        <>
          <polygon
            points="28,66 60,40 92,66 60,92"
            fill="rgba(192,132,252,0.22)"
            stroke="#e9d5ff"
            strokeWidth="2"
          />
          <line x1="36" y1="66" x2="84" y2="66" stroke="rgba(233,213,255,0.85)" strokeWidth="1.6" />
        </>
      )}
    </svg>
  );
}

export function GalleryView({
  characters,
  factions,
  entries,
  onAddEntry,
  onDeleteEntry,
  onFlashNotice,
}: GalleryViewProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('character');
  const [lightboxItem, setLightboxItem] = useState<GalleryEntry | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [newCategory, setNewCategory] = useState<'artwork' | 'memory' | 'world'>('artwork');
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const syncedCharacterItems = useMemo<GalleryEntry[]>(
    () =>
      characters.map((c) => ({
        id: `sync-char-${c.id}`,
        category: 'character',
        title: c.name,
        subtitle: `${c.worldName || c.faction} · ${c.title}`,
        description: c.shortDesc,
        imageUrl: c.imageUrl,
      })),
    [characters]
  );

  const syncedFactionItems = useMemo<GalleryEntry[]>(
    () =>
      factions.map((f) => ({
        id: `sync-fac-${f.id}`,
        category: 'faction',
        title: f.name,
        subtitle: `Đứng đầu: ${f.leader} · ${f.territory}`,
        description: f.traits,
        symbolType: f.symbolType,
      })),
    [factions]
  );

  const visibleItems = useMemo(() => {
    if (activeCategory === 'character') {
      return [
        ...syncedCharacterItems,
        ...entries.filter((e) => e.category === 'character'),
      ];
    }
    if (activeCategory === 'faction') {
      return [
        ...syncedFactionItems,
        ...entries.filter((e) => e.category === 'faction'),
      ];
    }
    return entries.filter((e) => e.category === activeCategory);
  }, [activeCategory, entries, syncedCharacterItems, syncedFactionItems]);

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await readFileAsDataUrl(file);
      setNewImageUrl(url);
    } catch {
      onFlashNotice('Không thể tải ảnh từ thiết bị.');
    }
  };

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddEntry({
      id: `gal-${Date.now()}`,
      category: newCategory,
      title: newTitle.trim(),
      subtitle: newSubtitle.trim() || 'Tác phẩm lưu trữ Hắc Lãnh Nguyệt',
      description: newDescription.trim() || 'Tác phẩm được thêm vào phòng triển lãm.',
      imageUrl: newImageUrl || undefined,
      createdAt: new Date().toLocaleDateString('vi-VN'),
    });

    setActiveCategory(newCategory);
    setAddModalOpen(false);
    setNewTitle('');
    setNewSubtitle('');
    setNewDescription('');
    setNewImageUrl('');
    onFlashNotice('Đã thêm tác phẩm vào Gallery và lưu lâu dài.');
  };

  return (
    <section className="animate-panel-rise mt-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-purple-200/22 bg-[#080412]/84 p-6 backdrop-blur-xl sm:flex-row sm:items-end lg:p-7">
        <div>
          <p className="text-xs font-semibold tracking-wider text-purple-300">
            03 · GALLERY · PHÒNG TRIỂN LÃM NGHỆ THUẬT
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
            Triển Lãm Hình Ảnh &amp; Ký Ức Roleplay
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#d4cae8]">
            Chiêm ngưỡng chân dung nhân vật đồng bộ từ kho CHAR, cảnh quan thế giới, huy hiệu phe
            phái, artwork Gothic và những khoảnh khắc Roleplay đã lưu.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playClickChime();
            setAddModalOpen(true);
          }}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm hình ảnh / Ký ức</span>
        </button>
      </div>

      {/* Gallery Category Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {GALLERY_CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                playClickChime();
                setActiveCategory(cat.id);
              }}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                active
                  ? 'border-purple-300/70 bg-purple-900/50 text-white shadow-[0_0_16px_rgba(168,85,247,0.28)]'
                  : 'border-purple-200/18 bg-[#0b0518]/75 text-[#cfc6e4] hover:border-purple-200/45 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Exhibition Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => {
          const isCustomEntry = !item.id.startsWith('sync-');
          const charBackdrop = item.id.startsWith('sync-char-')
            ? CHARACTER_BACKDROP_MAP[item.id.slice('sync-char-'.length)]
            : undefined;
          return (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-purple-200/20 bg-[#090415]/86 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-purple-300/55"
            >
              <button
                type="button"
                onClick={() => {
                  playClickChime();
                  setLightboxItem(item);
                }}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#05020c] text-left"
              >
                {charBackdrop && (
                  <>
                    <img
                      src={charBackdrop.src}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover object-center opacity-90 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: charBackdrop.glowGradient,
                        opacity: charBackdrop.cardGlowOpacity,
                      }}
                    />
                  </>
                )}
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className={
                      charBackdrop
                        ? 'relative z-10 h-full w-full object-contain object-bottom pt-2 transition-transform duration-500 group-hover:scale-105'
                        : `h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                            item.category === 'character'
                              ? 'object-cover object-top'
                              : 'object-cover object-center'
                          }`
                    }
                  />
                ) : item.symbolType ? (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#170b30] to-[#080412]">
                    <FactionEmblemCardSvg type={item.symbolType} />
                  </div>
                ) : (
                  <div className="relative z-10 flex h-full items-center justify-center text-xs text-purple-200/60">
                    Tư liệu ký ức
                  </div>
                )}
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/35 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200/40 bg-[#0b0518]/85 px-3 py-1.5 text-xs font-medium text-white">
                    <Eye className="h-3.5 w-3.5" />
                    <span>Phóng to</span>
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-[11px] font-medium text-purple-200/85">{item.subtitle}</p>
                  <h3 className="font-display mt-0.5 text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#cfc6e4]">
                    {item.description}
                  </p>
                </div>

                {isCustomEntry && (
                  <div className="mt-3 flex items-center justify-between border-t border-purple-200/12 pt-2.5 text-[11px] text-[#a596c7]">
                    <span>{item.createdAt || 'Lưu trữ'}</span>
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(item.id)}
                      className="inline-flex items-center gap-1 text-[#b8acd4] hover:text-rose-300"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Xóa</span>
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Lightbox Fullscreen Viewer */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-lg"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-purple-200/30 bg-[#090415] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Đóng ảnh"
              className="absolute right-4 top-4 z-10 rounded-full border border-purple-200/30 bg-[#090415]/85 p-2 text-purple-100 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {lightboxItem.imageUrl ? (
              (() => {
                const lightboxBackdrop = lightboxItem.id.startsWith('sync-char-')
                  ? CHARACTER_BACKDROP_MAP[lightboxItem.id.slice('sync-char-'.length)]
                  : undefined;
                return (
                  <div className="relative flex max-h-[68vh] min-h-[20rem] items-end justify-center overflow-hidden bg-[#04020a]">
                    {lightboxBackdrop && (
                      <>
                        <img
                          src={lightboxBackdrop.src}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background: lightboxBackdrop.glowGradient,
                            opacity: lightboxBackdrop.detailGlowOpacity,
                          }}
                        />
                      </>
                    )}
                    <img
                      src={lightboxItem.imageUrl}
                      alt={lightboxItem.title}
                      referrerPolicy="no-referrer"
                      className={
                        lightboxBackdrop
                          ? 'relative z-10 max-h-[68vh] w-auto object-contain object-bottom pt-4'
                          : 'max-h-[68vh] w-auto object-contain'
                      }
                    />
                  </div>
                );
              })()
            ) : (
              <div className="flex h-64 items-center justify-center bg-gradient-to-b from-[#170b30] to-[#080412]">
                <FactionEmblemCardSvg type={lightboxItem.symbolType} />
              </div>
            )}

            <div className="space-y-1.5 border-t border-purple-200/15 p-6">
              <p className="text-xs text-purple-200/90">{lightboxItem.subtitle}</p>
              <h2 className="font-display text-3xl font-semibold text-white">
                {lightboxItem.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#dfd7f2]">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Add Artwork / Memory Modal */}
      {addModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <form
            onSubmit={handleAddSubmit}
            className="w-full max-w-lg space-y-4 rounded-2xl border border-purple-200/30 bg-[#0b0518] p-6"
          >
            <div className="flex items-center justify-between border-b border-purple-200/15 pb-3">
              <h2 className="font-display text-2xl font-semibold text-white">
                Thêm vào Phòng Triển Lãm
              </h2>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="text-purple-200 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">Danh mục</label>
              <select
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as 'artwork' | 'memory' | 'world')
                }
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              >
                <option value="artwork">Artwork</option>
                <option value="memory">Memory Gallery</option>
                <option value="world">World Gallery</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">Tiêu đề *</label>
              <input
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">Phụ đề / Thế giới</label>
              <input
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">Mô tả</label>
              <textarea
                rows={3}
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">Hình ảnh tác phẩm</label>
              <div className="mt-1.5 flex items-center gap-3">
                {newImageUrl && (
                  <img
                    src={newImageUrl}
                    alt="Xem trước"
                    className="h-14 w-14 rounded-lg border border-purple-200/25 object-cover"
                  />
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-purple-200/30 bg-purple-900/30 px-3.5 py-2 text-xs font-medium text-purple-100 hover:bg-purple-800/45">
                  <ImagePlus className="h-4 w-4" />
                  <span>Chọn ảnh từ thiết bị</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-purple-200/15 pt-4">
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="rounded-lg border border-purple-200/20 px-4 py-2 text-xs text-[#cfc6e4]"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2 text-xs font-semibold text-white"
              >
                Lưu vào Gallery
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
