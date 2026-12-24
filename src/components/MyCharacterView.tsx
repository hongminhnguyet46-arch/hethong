import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowLeft, Check, Edit3, ImagePlus } from 'lucide-react';
import { readFileAsDataUrl } from '../utils/characterStore';
import { playClickChime } from '../utils/sound';
import type { UserCharacter } from '../types/system';

interface MyCharacterViewProps {
  userCharacters: UserCharacter[];
  onSaveUserCharacter: (updated: UserCharacter) => void;
  onFlashNotice: (msg: string) => void;
}

function UserPortraitPlaceholder({
  slotNumber,
  name,
}: {
  slotNumber: 1 | 2 | 3;
  name: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#160a2c] via-[#0c0519] to-[#07030f] p-6 text-center">
      <svg viewBox="0 0 120 120" className="h-24 w-24 text-purple-300/70" aria-hidden="true">
        <circle
          cx="60"
          cy="60"
          r="48"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle
          cx="60"
          cy="60"
          r="34"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <path
          d="M60 18 L64 52 L98 60 L64 68 L60 102 L56 68 L22 60 L56 52 Z"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
      </svg>
      <p className="font-display mt-3 text-xl font-semibold text-purple-100">{name}</p>
      <p className="mt-1 text-xs text-[#b8acd4]">
        Hồ sơ User #{slotNumber} · Nhấn “Tải ảnh gốc lên” để gắn chân dung của bạn
      </p>
    </div>
  );
}

export function MyCharacterView({
  userCharacters,
  onSaveUserCharacter,
  onFlashNotice,
}: MyCharacterViewProps) {
  const slots = userCharacters.slice(0, 3);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);

  const selectedChar = slots.find((u) => u.id === selectedId) || null;
  const [draft, setDraft] = useState<UserCharacter | null>(null);

  const openDetail = (char: UserCharacter) => {
    playClickChime();
    setSelectedId(char.id);
    setDraft(char);
    setEditing(false);
  };

  const handleImageUploadForSlot = async (
    char: UserCharacter,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await readFileAsDataUrl(file);
      const updated = { ...char, imageUrl: url };
      onSaveUserCharacter(updated);
      if (draft && draft.id === char.id) {
        setDraft(updated);
      }
      onFlashNotice(`Đã lưu ảnh gốc cho ${char.name}.`);
    } catch {
      onFlashNotice('Không thể đọc tệp ảnh, vui lòng thử lại.');
    }
  };

  const handleSaveEdit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    onSaveUserCharacter(draft);
    setEditing(false);
    onFlashNotice(`Đã cập nhật hồ sơ User "${draft.name}".`);
  };

  if (selectedChar && draft) {
    return (
      <section className="animate-panel-rise mt-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playClickChime();
              setSelectedId(null);
              setEditing(false);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-purple-200/30 bg-[#0d061c]/85 px-4 py-2 text-xs font-semibold text-purple-100 hover:border-purple-200/65"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại 3 Nhân Vật User</span>
          </button>

          {!editing && (
            <button
              type="button"
              onClick={() => {
                playClickChime();
                setEditing(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-purple-300/40 bg-purple-900/35 px-4 py-2 text-xs font-semibold text-purple-100 hover:bg-purple-800/50"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Chỉnh sửa hồ sơ User</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-purple-200/22 bg-[#080412]/88 p-6 backdrop-blur-xl lg:grid-cols-12 lg:p-8">
          {/* Portrait Column */}
          <div className="space-y-3 lg:col-span-4">
            <div className="aspect-[3/4] overflow-hidden rounded-xl border border-purple-200/25 bg-[#05020c]">
              {selectedChar.imageUrl ? (
                <img
                  src={selectedChar.imageUrl}
                  alt={selectedChar.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <UserPortraitPlaceholder
                  slotNumber={selectedChar.slotNumber}
                  name={selectedChar.name}
                />
              )}
            </div>

            <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-purple-200/30 bg-purple-900/35 py-2.5 text-xs font-semibold text-purple-100 transition-colors hover:bg-purple-800/50">
              <ImagePlus className="h-4 w-4" />
              <span>Tải ảnh gốc lên</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => void handleImageUploadForSlot(selectedChar, e)}
                className="hidden"
              />
            </label>
          </div>

          {/* Info / Edit Column */}
          <div className="lg:col-span-8">
            {editing ? (
              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-[#cfc6e4]">Tên nhân vật *</label>
                    <input
                      required
                      value={draft.name}
                      onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#cfc6e4]">Danh hiệu</label>
                    <input
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs text-[#cfc6e4]">Tuổi</label>
                    <input
                      value={draft.age}
                      onChange={(e) => setDraft({ ...draft, age: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#cfc6e4]">Giới tính</label>
                    <input
                      value={draft.gender}
                      onChange={(e) => setDraft({ ...draft, gender: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#cfc6e4]">Chủng tộc</label>
                    <input
                      value={draft.race}
                      onChange={(e) => setDraft({ ...draft, race: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#cfc6e4]">Mô tả ngắn</label>
                  <input
                    value={draft.shortDesc}
                    onChange={(e) => setDraft({ ...draft, shortDesc: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#cfc6e4]">Ngoại hình</label>
                  <textarea
                    rows={2}
                    value={draft.appearance}
                    onChange={(e) => setDraft({ ...draft, appearance: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#cfc6e4]">Tính cách</label>
                  <textarea
                    rows={2}
                    value={draft.personality}
                    onChange={(e) => setDraft({ ...draft, personality: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#cfc6e4]">Tiểu sử</label>
                  <textarea
                    rows={3}
                    value={draft.biography}
                    onChange={(e) => setDraft({ ...draft, biography: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#cfc6e4]">Kỹ năng &amp; Năng lực</label>
                  <textarea
                    rows={2}
                    value={draft.abilitiesAndSkills}
                    onChange={(e) =>
                      setDraft({ ...draft, abilitiesAndSkills: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 border-t border-purple-200/15 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(selectedChar);
                      setEditing(false);
                    }}
                    className="rounded-lg border border-purple-200/20 px-4 py-2 text-xs text-[#cfc6e4]"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2 text-xs font-semibold text-white"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Lưu hồ sơ User</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-purple-300">
                    {selectedChar.slotLabel} · TÁCH BIỆT KHỎI KHO CHAR
                  </p>
                  <h1 className="font-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
                    {selectedChar.name}
                  </h1>
                  <p className="mt-1 text-sm text-[#cfc6e4]">{selectedChar.title}</p>
                </div>

                <div className="grid grid-cols-3 gap-3 border-y border-purple-200/15 py-3 text-xs">
                  <div>
                    <p className="text-[#a596c7]">Tuổi</p>
                    <p className="mt-0.5 font-semibold text-white">{selectedChar.age}</p>
                  </div>
                  <div>
                    <p className="text-[#a596c7]">Giới tính</p>
                    <p className="mt-0.5 font-semibold text-white">{selectedChar.gender}</p>
                  </div>
                  <div>
                    <p className="text-[#a596c7]">Chủng tộc</p>
                    <p className="mt-0.5 font-semibold text-white">{selectedChar.race}</p>
                  </div>
                </div>

                <div className="space-y-3 text-sm leading-relaxed text-[#dfd7f2]">
                  <p>
                    <strong className="text-purple-200">Ngoại hình: </strong>
                    {selectedChar.appearance}
                  </p>
                  <p>
                    <strong className="text-purple-200">Tính cách: </strong>
                    {selectedChar.personality}
                  </p>
                  <p>
                    <strong className="text-purple-200">Tiểu sử: </strong>
                    {selectedChar.biography}
                  </p>
                  <p>
                    <strong className="text-purple-200">Kỹ năng &amp; Năng lực: </strong>
                    {selectedChar.abilitiesAndSkills}
                  </p>
                  <p>
                    <strong className="text-purple-200">Vai trò câu chuyện: </strong>
                    {selectedChar.storyRole}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="animate-panel-rise mt-6 space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-purple-200/22 bg-[#080412]/84 p-6 backdrop-blur-xl lg:p-7">
        <p className="text-xs font-semibold tracking-wider text-purple-300">
          USER · HỒ SƠ BA NHÂN VẬT
        </p>
        <h1 className="font-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
          Ba Hóa Thân Riêng Của Người Chơi
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#d4cae8]">
          Quản lý độc lập ba nhân vật User của bạn. Dữ liệu và hình ảnh tải lên được lưu lâu dài
          và dùng trực tiếp khi bạn nhập vai tại khu vực 01 ROLEPLAY — tách biệt hoàn toàn khỏi
          kho 02 CHAR.
        </p>
      </div>

      {/* Strictly 3 User Character Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {slots.map((slot) => (
          <article
            key={slot.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-purple-200/22 bg-[#090415]/86 backdrop-blur-xl"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-purple-200/15 bg-[#05020c]">
              {slot.imageUrl ? (
                <img
                  src={slot.imageUrl}
                  alt={slot.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <UserPortraitPlaceholder slotNumber={slot.slotNumber} name={slot.name} />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090415] via-[#090415]/75 to-transparent p-5">
                <p className="text-[11px] font-semibold tracking-wider text-purple-300">
                  USER SLOT 0{slot.slotNumber}
                </p>
                <h2 className="font-display mt-0.5 text-2xl font-semibold text-white">
                  {slot.name}
                </h2>
                <p className="text-xs text-[#d7cee9]">{slot.title}</p>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
              <p className="line-clamp-3 text-sm leading-relaxed text-[#cfc6e4]">
                {slot.shortDesc}
              </p>

              <div className="flex flex-wrap items-center gap-2 border-t border-purple-200/12 pt-4">
                <button
                  type="button"
                  onClick={() => openDetail(slot)}
                  className="flex-1 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
                >
                  Xem &amp; Chỉnh sửa hồ sơ
                </button>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-purple-200/25 bg-[#120826]/85 px-3 py-2 text-xs font-medium text-purple-100 hover:border-purple-200/60">
                  <ImagePlus className="h-3.5 w-3.5" />
                  <span>Gắn ảnh</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleImageUploadForSlot(slot, e)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
