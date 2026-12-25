import { useState, type ChangeEvent } from 'react';
import { ImagePlus, Link2, Trash2, ZoomIn } from 'lucide-react';
import { readFileAsDataUrl } from '../utils/characterStore';
import type { DossierMediaSlotDef } from '../data/dossierSchema';

interface DossierMediaCardProps {
  slot: DossierMediaSlotDef;
  src: string;
  editMode: boolean;
  onUpdate: (nextSrc: string) => void;
  onZoom: (src: string, caption: string) => void;
  onErrorNotice: (msg: string) => void;
}

export function DossierMediaCard({
  slot,
  src,
  editMode,
  onUpdate,
  onZoom,
  onErrorNotice,
}: DossierMediaCardProps) {
  const [urlOpen, setUrlOpen] = useState(false);
  const [urlDraft, setUrlDraft] = useState(src);

  const aspectClass =
    slot.aspect === 'portrait'
      ? 'aspect-[3/4]'
      : slot.aspect === 'square'
        ? 'aspect-square'
        : 'aspect-[16/10]';

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onErrorNotice('Vui lòng chọn tệp hình ảnh hợp lệ.');
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onUpdate(dataUrl);
    } catch {
      onErrorNotice('Không thể đọc tệp hình ảnh này.');
    }
  };

  const handleSaveUrl = () => {
    onUpdate(urlDraft.trim());
    setUrlOpen(false);
  };

  return (
    <figure className="flex flex-col">
      <div
        className={`group relative ${aspectClass} w-full overflow-hidden rounded-xl border border-white/30 bg-white/20`}
      >
        {src ? (
          <>
            <img
              src={src}
              alt={slot.label}
              referrerPolicy="no-referrer"
              onClick={() => onZoom(src, slot.label)}
              className="h-full w-full cursor-zoom-in object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <button
              type="button"
              onClick={() => onZoom(src, slot.label)}
              aria-label={`Phóng to ${slot.label}`}
              className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#080412]/75 text-purple-100 opacity-0 backdrop-blur-sm transition-opacity hover:text-white focus-visible:opacity-100 group-hover:opacity-100"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center px-3 text-center">
            <span className="text-[11px] font-medium text-purple-100/80">Chưa cập nhật</span>
          </div>
        )}
      </div>

      <figcaption className="mt-2 flex items-center justify-between gap-2 text-xs text-white/95">
        <span className="truncate">{slot.label}</span>
        {editMode && src && (
          <button
            type="button"
            onClick={() => onUpdate('')}
            aria-label={`Xóa ${slot.label}`}
            className="shrink-0 text-purple-100/80 transition-colors hover:text-rose-200"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </figcaption>

      {editMode && (
        <div className="mt-2 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/35 bg-white/20 px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors hover:border-white/65 hover:bg-white/30">
              <ImagePlus className="h-3.5 w-3.5" />
              <span>Tải ảnh</span>
              <input type="file" accept="image/*" onChange={handleFile} className="sr-only" />
            </label>
            <button
              type="button"
              onClick={() => {
                setUrlDraft(src);
                setUrlOpen((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/22 px-2.5 py-1.5 text-[11px] text-white/90 transition-colors hover:border-white/50 hover:text-white"
            >
              <Link2 className="h-3.5 w-3.5" />
              <span>Dán URL</span>
            </button>
          </div>
          {urlOpen && (
            <div className="flex items-center gap-1.5">
              <input
                type="url"
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                placeholder="https://… hoặc /assets/…"
                className="min-w-0 flex-1 rounded-lg border border-white/35 bg-white/20 px-2.5 py-1.5 text-[11px] text-white placeholder:text-white/75 focus:border-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSaveUrl}
                className="shrink-0 rounded-lg bg-purple-700 px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-purple-600"
              >
                Lưu
              </button>
            </div>
          )}
        </div>
      )}
    </figure>
  );
}
