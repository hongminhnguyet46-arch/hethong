import { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface DossierPaletteEditorProps {
  title: string;
  colors: string[];
  editMode: boolean;
  onChange: (nextColors: string[]) => void;
}

export function DossierPaletteEditor({
  title,
  colors,
  editMode,
  onChange,
}: DossierPaletteEditorProps) {
  const [draftColor, setDraftColor] = useState('#a855f7');

  const handleAdd = () => {
    const normalized = draftColor.trim().toLowerCase();
    if (!/^#[0-9a-f]{6}$/i.test(normalized)) return;
    if (colors.some((c) => c.toLowerCase() === normalized)) return;
    onChange([...colors, normalized]);
  };

  const handleRemove = (index: number) => {
    onChange(colors.filter((_, idx) => idx !== index));
  };

  return (
    <div className="space-y-2.5">
      <p className="text-xs font-medium text-purple-50">{title}</p>

      {colors.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {colors.map((hex, idx) => (
            <div key={`${hex}-${idx}`} className="group flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-7 w-7 shrink-0 rounded-md border border-white/20"
                style={{ backgroundColor: hex }}
              />
              <span className="font-mono-tabular text-[11px] uppercase text-white">
                {hex}
              </span>
              {editMode && (
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  aria-label={`Xóa màu ${hex}`}
                  className="text-purple-100/80 transition-colors hover:text-rose-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs italic text-purple-100/80">Chưa cập nhật</p>
      )}

      {editMode && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <input
            type="color"
            value={draftColor}
            onChange={(e) => setDraftColor(e.target.value)}
            aria-label="Chọn màu đại diện"
            className="h-8 w-10 cursor-pointer rounded border border-white/35 bg-white/20 p-0.5"
          />
          <input
            type="text"
            value={draftColor}
            onChange={(e) => setDraftColor(e.target.value)}
            placeholder="#a855f7"
            className="font-mono-tabular w-24 rounded-lg border border-white/35 bg-white/20 px-2.5 py-1.5 text-xs text-white focus:border-white focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1 rounded-lg border border-white/35 bg-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/65 hover:bg-white/30"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Thêm màu</span>
          </button>
        </div>
      )}
    </div>
  );
}
