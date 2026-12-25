import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, Copy, ImagePlus, X } from 'lucide-react';
import { DOSSIER_SECTIONS, resolveDossierFieldValue } from '../data/dossierSchema';
import { CHARACTER_BACKDROP_MAP } from '../data/worldData';
import { readFileAsDataUrl } from '../utils/characterStore';
import type {
  FactionItem,
  RaceItem,
  RoleplayCharacter,
  WorldItem,
} from '../types/system';

interface CharacterEditorModalProps {
  mode: 'create' | 'edit';
  initialCharacter?: RoleplayCharacter;
  worlds: WorldItem[];
  factions: FactionItem[];
  races: RaceItem[];
  onClose: () => void;
  onSave: (character: RoleplayCharacter, ensureWorld?: WorldItem) => void;
  onErrorNotice: (msg: string) => void;
}

const buildCompleteRecord = (
  char: RoleplayCharacter | undefined,
  worlds: WorldItem[],
  factions: FactionItem[],
  races: RaceItem[]
): string => {
  const defaultWorld =
    (char?.worldId && worlds.find((w) => w.id === char.worldId)) ||
    worlds.find(
      (w) => char?.worldName && w.name.toLowerCase() === char.worldName.toLowerCase()
    ) ||
    worlds[0];

  const lines: string[] = [
    `Tên nhân vật: ${char?.name || ''}`,
    `Danh hiệu: ${char?.title || 'Thực Thể Thế Giới Mới'}`,
    `Thế giới: ${char?.worldName || defaultWorld?.name || ''}`,
    `Mô tả thế giới: ${char?.worldDescription || defaultWorld?.description || ''}`,
    `Phe phái: ${char?.faction || factions[0]?.name || ''}`,
    `Chủng tộc: ${char?.race || races[0]?.name || ''}`,
    `Tuổi: ${char?.age || ''}`,
    `Giới tính: ${char?.gender || ''}`,
    `Thể loại: ${char?.genres?.join(', ') || 'Fantasy, Dark Fantasy'}`,
    `Mô tả ngắn: ${char?.shortDesc || ''}`,
    `Ngoại hình: ${char?.appearance || ''}`,
    `Tính cách: ${char?.personality || ''}`,
    `Tiểu sử: ${char?.biography || ''}`,
    `Kỹ năng & Năng lực: ${char?.abilitiesAndSkills || ''}`,
    `Quan hệ: ${char?.relationships || ''}`,
    `Vai trò trong cốt truyện: ${char?.storyRole || ''}`,
  ];

  // Append any populated A–R dossier fields not already covered above
  if (char) {
    const extraLines: string[] = [];
    for (const sec of DOSSIER_SECTIONS) {
      const secEntries: string[] = [];
      for (const field of sec.fields) {
        const val = resolveDossierFieldValue(char, sec.id, field).trim();
        if (!val) continue;
        secEntries.push(`  - ${field.label}: ${val}`);
      }
      if (secEntries.length > 0) {
        extraLines.push(`${sec.code}. ${sec.title}`);
        extraLines.push(...secEntries);
      }
    }
    if (extraLines.length > 0) {
      lines.push('', '--- HỒ SƠ CHI TIẾT (A–R) ---', ...extraLines);
    }
  }

  return lines.join('\n');
};

const extractField = (text: string, label: string): string | undefined => {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = text.match(new RegExp(`^${escaped}:\\s*(.*)$`, 'm'));
  return match ? match[1].trim() : undefined;
};

export function CharacterEditorModal({
  mode,
  initialCharacter,
  worlds,
  factions,
  races,
  onClose,
  onSave,
  onErrorNotice,
}: CharacterEditorModalProps) {
  const [imageUrl, setImageUrl] = useState(initialCharacter?.imageUrl || '');
  const [recordText, setRecordText] = useState(() =>
    buildCompleteRecord(initialCharacter, worlds, factions, races)
  );
  const [copied, setCopied] = useState(false);

  const handleUploadImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const url = await readFileAsDataUrl(file);
      setImageUrl(url);
    } catch {
      onErrorNotice('Không thể đọc tệp ảnh, vui lòng thử lại.');
    }
  };

  const handleCopyRecord = async () => {
    try {
      await navigator.clipboard.writeText(recordText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const helper = document.createElement('textarea');
        helper.value = recordText;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.focus();
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        onErrorNotice('Không thể tự động sao chép, vui lòng chọn toàn bộ văn bản để sao chép.');
      }
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsedName = extractField(recordText, 'Tên nhân vật') ?? initialCharacter?.name ?? '';
    const trimmedName = parsedName.trim();
    if (!trimmedName) {
      onErrorNotice('Vui lòng nhập dòng "Tên nhân vật: ..." trước khi lưu.');
      return;
    }

    const parsedTitle = extractField(recordText, 'Danh hiệu');
    const parsedWorldName = extractField(recordText, 'Thế giới');
    const parsedWorldDesc = extractField(recordText, 'Mô tả thế giới');
    const parsedFaction = extractField(recordText, 'Phe phái');
    const parsedRace = extractField(recordText, 'Chủng tộc');
    const parsedAge = extractField(recordText, 'Tuổi');
    const parsedGender = extractField(recordText, 'Giới tính');
    const parsedGenresText = extractField(recordText, 'Thể loại');
    const parsedShortDesc = extractField(recordText, 'Mô tả ngắn');
    const parsedAppearance = extractField(recordText, 'Ngoại hình');
    const parsedPersonality = extractField(recordText, 'Tính cách');
    const parsedBiography = extractField(recordText, 'Tiểu sử');
    const parsedAbilities = extractField(recordText, 'Kỹ năng & Năng lực');
    const parsedRelationships = extractField(recordText, 'Quan hệ');
    const parsedStoryRole = extractField(recordText, 'Vai trò trong cốt truyện');

    const cleanWorldName =
      parsedWorldName || initialCharacter?.worldName || worlds[0]?.name || 'Thế Giới Huyền Nguyệt';
    const cleanWorldDesc =
      parsedWorldDesc ||
      initialCharacter?.worldDescription ||
      'Một thế giới giả tưởng liên kết trực tiếp với Cổng Thần Giới Hắc Lãnh Nguyệt.';

    const existingWorld =
      (initialCharacter?.worldId &&
        worlds.find((w) => w.id === initialCharacter.worldId)) ||
      worlds.find((w) => w.name.toLowerCase() === cleanWorldName.toLowerCase());

    let resolvedWorldId = existingWorld?.id;
    let worldToEnsure: WorldItem | undefined;

    if (!existingWorld) {
      resolvedWorldId = `world-${Date.now()}`;
      worldToEnsure = {
        id: resolvedWorldId,
        name: cleanWorldName,
        atmosphere: 'Huyền bí · Gothic Fantasy',
        rulerOrGuardian: trimmedName,
        description: cleanWorldDesc,
        laws: 'Tuân theo giao ước ánh trăng tím và dấu ấn linh hồn.',
      };
    }

    const parsedGenres = (parsedGenresText || '')
      .split(',')
      .map((g) => g.trim())
      .filter(Boolean);

    const nextCharacter: RoleplayCharacter = {
      ...initialCharacter,
      id: initialCharacter?.id || `char-${Date.now()}`,
      name: trimmedName,
      title: parsedTitle ?? initialCharacter?.title ?? 'Thực Thể Thế Giới Mới',
      shortDesc:
        parsedShortDesc ??
        initialCharacter?.shortDesc ??
        'Nhân vật liên kết giữa Cổng Roleplay và kho dữ liệu CHAR.',
      worldId: resolvedWorldId,
      worldName: cleanWorldName,
      worldDescription: cleanWorldDesc,
      faction: parsedFaction ?? initialCharacter?.faction ?? 'Độc Lập',
      genres:
        parsedGenres.length > 0
          ? parsedGenres
          : initialCharacter?.genres || ['Fantasy', 'Dark Fantasy'],
      age: parsedAge ?? initialCharacter?.age ?? 'Không rõ',
      gender: parsedGender ?? initialCharacter?.gender ?? 'Tùy chỉnh',
      race: parsedRace ?? initialCharacter?.race ?? 'Huyền Tộc',
      appearance: parsedAppearance ?? initialCharacter?.appearance ?? '',
      personality: parsedPersonality ?? initialCharacter?.personality ?? '',
      biography: parsedBiography ?? initialCharacter?.biography ?? '',
      abilitiesAndSkills: parsedAbilities ?? initialCharacter?.abilitiesAndSkills ?? '',
      relationships: parsedRelationships ?? initialCharacter?.relationships ?? '',
      storyRole: parsedStoryRole ?? initialCharacter?.storyRole ?? '',
      imageUrl: imageUrl || undefined,
      auraColor: initialCharacter?.auraColor,
      dossier: initialCharacter?.dossier,
      firstMessage: initialCharacter?.firstMessage || {
        locationContext: cleanWorldName,
        situation: '',
        openingAction: '',
        openingDialogue: '',
        interactionPrompt: '',
      },
    };

    onSave(nextCharacter, worldToEnsure);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col gap-4 overflow-hidden rounded-2xl border border-white/35 bg-white/20 p-6 backdrop-blur-xl [text-shadow:0_1px_3px_rgba(0,0,0,0.92),0_2px_8px_rgba(0,0,0,0.75)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/20 pb-3">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-white/95">
              BẢN GHI THÔNG TIN CHUNG HOÀN CHỈNH
            </p>
            <h2 className="font-display text-2xl font-semibold text-white">
              {mode === 'create'
                ? 'Thêm nhân vật mới'
                : initialCharacter?.name || 'Thông tin chung'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-lg border border-white/25 bg-white/15 p-1.5 text-white transition-colors hover:bg-white/30"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Portrait preview + upload */}
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-white/30 bg-white/20 p-3.5">
          {(() => {
            const previewBackdrop = initialCharacter
              ? CHARACTER_BACKDROP_MAP[initialCharacter.id]
              : undefined;
            return (
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-white/35 bg-white/15">
                {previewBackdrop && (
                  <>
                    <img
                      src={previewBackdrop.src}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: previewBackdrop.glowGradient,
                        opacity: previewBackdrop.cardGlowOpacity,
                      }}
                    />
                  </>
                )}
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="Xem trước"
                    className={
                      previewBackdrop
                        ? 'relative z-10 h-full w-full object-contain object-bottom pt-0.5'
                        : 'h-full w-full object-cover object-top'
                    }
                  />
                ) : (
                  <div className="relative z-10 flex h-full items-center justify-center text-xs text-white/80">
                    ✦
                  </div>
                )}
              </div>
            );
          })()}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white">Ảnh nhân vật</p>
            <p className="text-[11px] text-white/90">
              Hiển thị ngoài cổng Roleplay và trang hồ sơ nhân vật.
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/35 bg-white/20 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/30">
            <ImagePlus className="h-4 w-4" />
            <span>Chọn ảnh</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleUploadImage}
              className="hidden"
            />
          </label>
        </div>

        {/* Single complete copyable record */}
        <div className="flex min-h-0 flex-1 flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="single-character-record"
              className="text-xs font-semibold text-white"
            >
              1 bản ghi thông tin hoàn chỉnh (sao chép hoặc chỉnh sửa trực tiếp)
            </label>
            <button
              type="button"
              onClick={handleCopyRecord}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/35 bg-white/20 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/35"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Sao chép toàn bộ</span>
                </>
              )}
            </button>
          </div>

          <textarea
            id="single-character-record"
            value={recordText}
            onChange={(e) => setRecordText(e.target.value)}
            rows={15}
            spellCheck={false}
            className="min-h-[300px] w-full flex-1 resize-y rounded-xl border border-white/35 bg-white/20 p-4 font-sans text-sm leading-relaxed text-white placeholder:text-white/70 focus:border-white focus:outline-none [text-shadow:0_1px_3px_rgba(0,0,0,0.92),0_2px_6px_rgba(0,0,0,0.75)]"
          />
        </div>

        <div className="flex justify-end gap-2 border-t border-white/20 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/35 bg-white/20 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/30"
          >
            Đóng
          </button>
          <button
            type="submit"
            className="rounded-lg bg-gradient-to-r from-purple-500/90 to-fuchsia-500/90 px-5 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
          >
            {mode === 'create' ? 'Lưu nhân vật' : 'Lưu thay đổi'}
          </button>
        </div>
      </form>
    </div>
  );
}
