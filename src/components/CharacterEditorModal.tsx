import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ImagePlus, X } from 'lucide-react';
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
  const defaultWorld =
    (initialCharacter?.worldId &&
      worlds.find((w) => w.id === initialCharacter.worldId)) ||
    worlds.find(
      (w) =>
        initialCharacter?.worldName &&
        w.name.toLowerCase() === initialCharacter.worldName.toLowerCase()
    ) ||
    worlds[0];

  const [name, setName] = useState(initialCharacter?.name || '');
  const [title, setTitle] = useState(
    initialCharacter?.title || 'Thực Thể Thế Giới Mới'
  );
  const [shortDesc, setShortDesc] = useState(initialCharacter?.shortDesc || '');
  const [worldChoice, setWorldChoice] = useState<string>(
    defaultWorld?.id || '__custom__'
  );
  const [worldName, setWorldName] = useState(
    initialCharacter?.worldName || defaultWorld?.name || ''
  );
  const [worldDescription, setWorldDescription] = useState(
    initialCharacter?.worldDescription || defaultWorld?.description || ''
  );
  const [faction, setFaction] = useState(
    initialCharacter?.faction || factions[0]?.name || 'Tối Cao Điện Huyền Nguyệt'
  );
  const [race, setRace] = useState(
    initialCharacter?.race || races[0]?.name || 'Nguyệt Tộc Cổ Đại'
  );
  const [age, setAge] = useState(initialCharacter?.age || 'Không rõ');
  const [gender, setGender] = useState(initialCharacter?.gender || 'Tùy chỉnh');
  const [genresText, setGenresText] = useState(
    initialCharacter?.genres?.join(', ') || 'Fantasy, Dark Fantasy'
  );
  const [appearance, setAppearance] = useState(initialCharacter?.appearance || '');
  const [personality, setPersonality] = useState(initialCharacter?.personality || '');
  const [biography, setBiography] = useState(initialCharacter?.biography || '');
  const [abilitiesAndSkills, setAbilitiesAndSkills] = useState(
    initialCharacter?.abilitiesAndSkills || ''
  );
  const [relationships, setRelationships] = useState(
    initialCharacter?.relationships || ''
  );
  const [storyRole, setStoryRole] = useState(initialCharacter?.storyRole || '');
  const [openingDialogue, setOpeningDialogue] = useState(
    initialCharacter?.firstMessage?.openingDialogue || ''
  );
  const [imageUrl, setImageUrl] = useState(initialCharacter?.imageUrl || '');

  const handleWorldSelect = (nextId: string) => {
    setWorldChoice(nextId);
    if (nextId !== '__custom__') {
      const picked = worlds.find((w) => w.id === nextId);
      if (picked) {
        setWorldName(picked.name);
        setWorldDescription(picked.description);
      }
    }
  };

  const handleUploadImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await readFileAsDataUrl(file);
      setImageUrl(url);
    } catch {
      onErrorNotice('Không thể đọc tệp ảnh, vui lòng thử lại.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const cleanWorldName = worldName.trim() || 'Thế Giới Huyền Nguyệt';
    const cleanWorldDesc =
      worldDescription.trim() ||
      'Một thế giới giả tưởng liên kết trực tiếp với Cổng Thần Giới Hắc Lãnh Nguyệt.';

    // Resolve or create linked World in CHAR -> Worlds
    const existingWorld =
      (worldChoice !== '__custom__' && worlds.find((w) => w.id === worldChoice)) ||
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
    } else if (
      existingWorld.name !== cleanWorldName ||
      existingWorld.description !== cleanWorldDesc
    ) {
      worldToEnsure = {
        ...existingWorld,
        name: cleanWorldName,
        description: cleanWorldDesc,
      };
    }

    const parsedGenres = genresText
      .split(',')
      .map((g) => g.trim())
      .filter(Boolean);

    const nextCharacter: RoleplayCharacter = {
      id: initialCharacter?.id || `char-${Date.now()}`,
      name: trimmedName,
      title: title.trim() || 'Thực Thể Thế Giới Mới',
      shortDesc:
        shortDesc.trim() ||
        biography.trim().slice(0, 120) ||
        'Nhân vật liên kết giữa Cổng Roleplay và kho dữ liệu CHAR.',
      worldId: resolvedWorldId,
      worldName: cleanWorldName,
      worldDescription: cleanWorldDesc,
      faction: faction.trim() || 'Độc Lập',
      genres: parsedGenres.length > 0 ? parsedGenres : ['Fantasy', 'Dark Fantasy'],
      age: age.trim() || 'Không rõ',
      gender: gender.trim() || 'Tùy chỉnh',
      race: race.trim() || 'Huyền Tộc',
      appearance: appearance.trim() || 'Dáng vẻ mang hào quang ma thuật tím.',
      personality: personality.trim() || 'Bí ẩn và kiên định.',
      biography: biography.trim() || cleanWorldDesc,
      abilitiesAndSkills: abilitiesAndSkills.trim() || 'Ma lực ánh trăng tím.',
      relationships: relationships.trim() || 'Đang chờ kết giao trong Roleplay.',
      storyRole: storyRole.trim() || 'Nhân vật dẫn dắt chiều không gian riêng.',
      imageUrl: imageUrl || undefined,
      auraColor: initialCharacter?.auraColor,
      firstMessage: {
        locationContext:
          initialCharacter?.firstMessage?.locationContext || cleanWorldName,
        situation:
          initialCharacter?.firstMessage?.situation ||
          'Cánh cổng ánh tím vừa mở lối đưa bạn tiến vào thế giới này.',
        openingAction:
          initialCharacter?.firstMessage?.openingAction ||
          `${trimmedName} khẽ quay lại nhìn về phía cổng ánh sáng vừa khép sau lưng bạn.`,
        openingDialogue:
          openingDialogue.trim() ||
          `“Chào mừng đến với ${cleanWorldName}. Hãy nói ta biết tên gọi và mục đích của ngươi.”`,
        interactionPrompt:
          initialCharacter?.firstMessage?.interactionPrompt ||
          'Bạn có thể nhập vai phản hồi ngay bên dưới bằng nhân vật User của mình.',
      },
    };

    onSave(nextCharacter, worldToEnsure);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <form
        onSubmit={handleSubmit}
        className="relative max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-2xl border border-purple-200/30 bg-[#0b0518] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-purple-200/15 pb-3">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-purple-300">
              ĐỒNG BỘ CỔNG ROLEPLAY &amp; KHO DỮ LIỆU CHAR
            </p>
            <h2 className="font-display text-2xl font-semibold text-white">
              {mode === 'create' ? 'Thêm nhân vật chung mới' : `Chỉnh sửa: ${name}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-lg p-1 text-purple-200 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Image Upload Preview */}
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-purple-200/15 bg-[#06030e]/80 p-3.5">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-purple-200/25 bg-[#05020c]">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Xem trước"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-purple-300/60">
                ✦
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-white">Ảnh đại diện hiển thị sau cổng &amp; CHAR</p>
            <p className="text-[11px] text-[#a596c7]">
              Lưu lâu dài trong bộ nhớ trình duyệt và đồng bộ sang Gallery.
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-purple-200/30 bg-purple-900/35 px-3.5 py-2 text-xs font-medium text-purple-100 hover:bg-purple-800/50">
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

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-[#cfc6e4]">Tên nhân vật *</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-[#cfc6e4]">Danh hiệu</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
          </div>
        </div>

        {/* Linked World Selector from CHAR -> Worlds */}
        <div className="space-y-3 rounded-xl border border-purple-200/18 bg-[#100622]/60 p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs text-purple-200">
                Thế giới liên kết (CHAR · Worlds)
              </label>
              <select
                value={worldChoice}
                onChange={(e) => handleWorldSelect(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              >
                {worlds.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
                <option value="__custom__">+ Tạo / Nhập tên thế giới mới</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#cfc6e4]">Tên thế giới tại cổng</label>
              <input
                value={worldName}
                onChange={(e) => setWorldName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs text-[#cfc6e4]">Mô tả thế giới</label>
            <textarea
              rows={2}
              value={worldDescription}
              onChange={(e) => setWorldDescription(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-[#cfc6e4]">Phe phái (Factions)</label>
            <input
              list="char-factions-list"
              value={faction}
              onChange={(e) => setFaction(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
            <datalist id="char-factions-list">
              {factions.map((f) => (
                <option key={f.id} value={f.name} />
              ))}
            </datalist>
          </div>
          <div>
            <label className="block text-xs text-[#cfc6e4]">Chủng tộc (Races)</label>
            <input
              list="char-races-list"
              value={race}
              onChange={(e) => setRace(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
            <datalist id="char-races-list">
              {races.map((r) => (
                <option key={r.id} value={r.name} />
              ))}
            </datalist>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-xs text-[#cfc6e4]">Tuổi</label>
            <input
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-[#cfc6e4]">Giới tính</label>
            <input
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-[#cfc6e4]">Thể loại</label>
            <input
              value={genresText}
              onChange={(e) => setGenresText(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-[#cfc6e4]">Mô tả ngắn</label>
          <input
            value={shortDesc}
            onChange={(e) => setShortDesc(e.target.value)}
            className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-[#cfc6e4]">Ngoại hình</label>
            <textarea
              rows={2}
              value={appearance}
              onChange={(e) => setAppearance(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-[#cfc6e4]">Tính cách</label>
            <textarea
              rows={2}
              value={personality}
              onChange={(e) => setPersonality(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-[#cfc6e4]">Tiểu sử đầy đủ</label>
          <textarea
            rows={3}
            value={biography}
            onChange={(e) => setBiography(e.target.value)}
            className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-[#cfc6e4]">Kỹ năng &amp; Năng lực</label>
            <textarea
              rows={2}
              value={abilitiesAndSkills}
              onChange={(e) => setAbilitiesAndSkills(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-[#cfc6e4]">Quan hệ</label>
            <textarea
              rows={2}
              value={relationships}
              onChange={(e) => setRelationships(e.target.value)}
              className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-[#cfc6e4]">Vai trò trong cốt truyện</label>
          <input
            value={storyRole}
            onChange={(e) => setStoryRole(e.target.value)}
            className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-[#cfc6e4]">Lời thoại mở đầu khi bước vào cổng</label>
          <textarea
            rows={2}
            value={openingDialogue}
            onChange={(e) => setOpeningDialogue(e.target.value)}
            className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
          />
        </div>

        <div className="flex justify-end gap-2 border-t border-purple-200/15 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-purple-200/20 px-4 py-2 text-xs text-[#cfc6e4] hover:text-white"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2 text-xs font-semibold text-white hover:brightness-110"
          >
            {mode === 'create' ? 'Lưu & Đồng bộ CHAR' : 'Lưu thay đổi'}
          </button>
        </div>
      </form>
    </div>
  );
}
