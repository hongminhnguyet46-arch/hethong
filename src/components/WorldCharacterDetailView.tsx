import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  BookmarkPlus,
  Edit3,
  Send,
  Sparkles,
} from 'lucide-react';
import { CITADEL_BACKDROP_SRC } from '../data/worldData';
import { playClickChime } from '../utils/sound';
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
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  useSparkleOnSecondary?: boolean;
  onAddTurn: (charId: string, turn: UserRoleplayTurn) => void;
  onSaveMemory: (entry: GalleryEntry) => void;
  onFlashNotice: (msg: string) => void;
  wrapperClassName?: string;
}

export function WorldCharacterDetailView({
  character,
  worlds,
  factions,
  races,
  locations,
  relationships,
  userCharacters,
  turns,
  backLabel,
  onBack,
  onEditCharacter,
  secondaryActionLabel,
  onSecondaryAction,
  useSparkleOnSecondary = false,
  onAddTurn,
  onSaveMemory,
  onFlashNotice,
  wrapperClassName = 'animate-world-enter min-h-screen overflow-y-auto px-4 pb-16 pt-20 sm:px-8',
}: WorldCharacterDetailViewProps) {
  const [selectedSpeakerId, setSelectedSpeakerId] = useState<string>(
    userCharacters[0]?.id || 'user-char-1'
  );
  const [actionInput, setActionInput] = useState('');
  const [dialogueInput, setDialogueInput] = useState('');

  useEffect(() => {
    if (!userCharacters.some((u) => u.id === selectedSpeakerId) && userCharacters[0]) {
      setSelectedSpeakerId(userCharacters[0].id);
    }
  }, [userCharacters, selectedSpeakerId]);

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

  const handleSaveMomentToMemory = (title: string, description: string) => {
    onSaveMemory({
      id: `mem-${Date.now()}`,
      category: 'memory',
      title,
      subtitle: `${character.worldName || character.faction} · ${character.name}`,
      description,
      imageUrl: character.imageUrl || matchedWorld?.imageUrl || CITADEL_BACKDROP_SRC,
      createdAt: new Date().toLocaleDateString('vi-VN'),
    });
    onFlashNotice('Đã lưu khoảnh khắc Roleplay vào GALLERY · Memory Gallery.');
  };

  const handleSubmitTurn = (e: FormEvent) => {
    e.preventDefault();
    if (!actionInput.trim() && !dialogueInput.trim()) return;

    const speaker =
      userCharacters.find((u) => u.id === selectedSpeakerId) || userCharacters[0];
    const newTurn: UserRoleplayTurn = {
      id: `turn-${Date.now()}`,
      characterId: character.id,
      speakerName: speaker?.name || 'User',
      actionText: actionInput.trim(),
      dialogueText: dialogueInput.trim(),
      createdAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    onAddTurn(character.id, newTurn);
    setActionInput('');
    setDialogueInput('');
  };

  return (
    <section className={wrapperClassName}>
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Return + Sync Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playClickChime();
              onBack();
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-purple-200/30 bg-[#0b0518]/85 px-4 py-2 text-xs font-semibold text-purple-100 backdrop-blur-md transition-colors hover:border-purple-200/65"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{backLabel}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onEditCharacter}
              className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200/30 bg-[#0b0518]/85 px-3.5 py-2 text-xs font-semibold text-purple-100 transition-colors hover:border-purple-200/65"
            >
              <Edit3 className="h-3.5 w-3.5" />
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
                    ? 'inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110'
                    : 'inline-flex items-center gap-1.5 rounded-xl border border-purple-200/30 bg-[#0b0518]/85 px-3.5 py-2 text-xs font-semibold text-purple-100 transition-colors hover:border-purple-200/65'
                }
              >
                {useSparkleOnSecondary && <Sparkles className="h-4 w-4" />}
                <span>{secondaryActionLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                handleSaveMomentToMemory(
                  `Khoảnh khắc tại ${character.worldName || character.faction}`,
                  character.firstMessage.openingDialogue
                )
              }
              className="inline-flex items-center gap-2 rounded-xl border border-purple-300/35 bg-purple-900/40 px-4 py-2 text-xs font-semibold text-purple-100 transition-colors hover:bg-purple-800/55"
            >
              <BookmarkPlus className="h-4 w-4" />
              <span>Lưu cảnh vào Memory Gallery</span>
            </button>
          </div>
        </div>

        {/* Full World Details Banner */}
        <div className="overflow-hidden rounded-2xl border border-purple-200/22 bg-[#090414]/88 backdrop-blur-xl">
          <div className="relative h-52 w-full overflow-hidden sm:h-64">
            <img
              src={worldBanner}
              alt={character.worldName || character.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080412] via-[#080412]/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <p className="text-xs font-medium tracking-wider text-purple-200/90">
                {matchedWorld?.atmosphere || character.faction}
              </p>
              <h1 className="font-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
                {character.worldName || matchedWorld?.name || character.faction}
              </h1>
              <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[#dfd7f2] sm:text-sm">
                {matchedWorld?.description ||
                  character.worldDescription ||
                  character.shortDesc}
              </p>
            </div>
          </div>

          {/* Extended World Lore, Laws, Faction & Locations */}
          <div className="grid grid-cols-1 gap-4 border-t border-purple-200/15 p-5 text-xs leading-relaxed text-[#d7cee9] sm:grid-cols-2 lg:grid-cols-3 sm:p-6">
            <div>
              <p className="font-semibold text-purple-200">Người cai quản / Trấn giữ</p>
              <p className="mt-1 text-white">
                {matchedWorld?.rulerOrGuardian || character.name}
              </p>
              <p className="mt-3 font-semibold text-purple-200">Quy luật thế giới</p>
              <p className="mt-1">
                {matchedWorld?.laws ||
                  'Tuân theo giao ước ánh trăng tím và dấu ấn linh hồn.'}
              </p>
            </div>

            {matchedFaction && (
              <div>
                <p className="font-semibold text-purple-200">
                  Phe phái: {matchedFaction.name}
                </p>
                <p className="mt-1">{matchedFaction.history}</p>
                <p className="mt-2 text-[#cfc6e4]">
                  <span className="font-semibold text-purple-200">Địa bàn:</span>{' '}
                  {matchedFaction.territory}
                </p>
              </div>
            )}

            {worldLocations.length > 0 && (
              <div>
                <p className="font-semibold text-purple-200">Địa điểm trọng yếu</p>
                <ul className="mt-1 space-y-2">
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
        </div>

        {/* Main Roleplay & Full Character Details Columns */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Complete Character Dossier */}
          <aside className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-purple-200/20 bg-[#0a0518]/90 backdrop-blur-xl">
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#06030d]">
                {character.imageUrl ? (
                  <img
                    src={character.imageUrl}
                    alt={character.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-purple-200/60">
                    Chưa có ảnh đại diện
                  </div>
                )}
              </div>

              <div className="space-y-3.5 p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-medium tracking-wider text-purple-200/85">
                    {character.genres.join(' · ')}
                  </p>
                  <h2 className="font-display mt-1 text-3xl font-semibold text-white">
                    {character.name}
                  </h2>
                  <p className="text-xs text-purple-200/90">{character.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#e5def5]">
                    {character.shortDesc}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 border-y border-purple-200/12 py-3 text-xs">
                  <div>
                    <span className="text-[#a596c7]">Tuổi:</span>{' '}
                    <span className="font-medium text-white">{character.age}</span>
                  </div>
                  <div>
                    <span className="text-[#a596c7]">Giới tính:</span>{' '}
                    <span className="font-medium text-white">{character.gender}</span>
                  </div>
                  <div>
                    <span className="text-[#a596c7]">Chủng tộc:</span>{' '}
                    <span className="font-medium text-white">{character.race}</span>
                  </div>
                  <div>
                    <span className="text-[#a596c7]">Phe phái:</span>{' '}
                    <span className="font-medium text-white">{character.faction}</span>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs leading-relaxed text-[#d7cee9]">
                  <p>
                    <strong className="text-purple-200">Ngoại hình: </strong>
                    {character.appearance}
                  </p>
                  <p>
                    <strong className="text-purple-200">Tính cách: </strong>
                    {character.personality}
                  </p>
                  <p>
                    <strong className="text-purple-200">Tiểu sử đầy đủ: </strong>
                    {character.biography}
                  </p>
                  <p>
                    <strong className="text-purple-200">Kỹ năng &amp; Năng lực: </strong>
                    {character.abilitiesAndSkills}
                  </p>
                  <p>
                    <strong className="text-purple-200">Quan hệ: </strong>
                    {character.relationships}
                  </p>
                  <p>
                    <strong className="text-purple-200">Vai trò trong cốt truyện: </strong>
                    {character.storyRole}
                  </p>
                  {matchedRace && (
                    <p className="border-t border-purple-200/12 pt-2">
                      <strong className="text-purple-200">
                        Thông tin chủng tộc ({matchedRace.name}):{' '}
                      </strong>
                      {matchedRace.lore} ({matchedRace.innateAbilities})
                    </p>
                  )}
                  {linkedRelationships.length > 0 && (
                    <div className="border-t border-purple-200/12 pt-2">
                      <strong className="text-purple-200">Mạng lưới liên kết CHAR:</strong>
                      <ul className="mt-1 space-y-1">
                        {linkedRelationships.map((rel) => (
                          <li key={rel.id}>
                            · {rel.fromName} ↔ {rel.toName} ({rel.bondType}): {rel.summary}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Interactive Scene */}
          <div className="space-y-5 lg:col-span-7">
            {/* First Message Card */}
            <div className="rounded-2xl border border-purple-200/25 bg-[#0b061a]/90 p-6 backdrop-blur-xl">
              <p className="text-xs font-semibold tracking-wider text-purple-300">
                KHỞI ĐẦU NHẬP VAI · {character.firstMessage.locationContext}
              </p>
              <p className="mt-2 text-xs text-[#c8bde2]">
                {character.firstMessage.situation}
              </p>
              <p className="mt-4 text-sm italic leading-relaxed text-purple-100/90">
                *{character.firstMessage.openingAction}*
              </p>
              <blockquote className="mt-3 rounded-xl border border-purple-300/20 bg-[#140a2b]/70 p-4 text-sm leading-relaxed text-white">
                {character.firstMessage.openingDialogue}
              </blockquote>
              <p className="mt-3 text-xs text-purple-200/80">
                {character.firstMessage.interactionPrompt}
              </p>
            </div>

            {/* Player Turns Log */}
            {turns.length > 0 && (
              <div className="space-y-3">
                {turns.map((turn) => (
                  <div
                    key={turn.id}
                    className="rounded-2xl border border-purple-200/18 bg-[#0e0720]/85 p-5 backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-purple-200">
                        {turn.speakerName} · {turn.createdAt}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleSaveMomentToMemory(
                            `${turn.speakerName} & ${character.name}`,
                            [turn.actionText, turn.dialogueText].filter(Boolean).join(' — ')
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-purple-200/20 px-2.5 py-1 text-[11px] text-purple-200 hover:border-purple-200/50"
                      >
                        <BookmarkPlus className="h-3.5 w-3.5" />
                        <span>Lưu Memory</span>
                      </button>
                    </div>
                    {turn.actionText && (
                      <p className="mt-2 text-sm italic leading-relaxed text-purple-100/85">
                        *{turn.actionText}*
                      </p>
                    )}
                    {turn.dialogueText && (
                      <p className="mt-1.5 text-sm leading-relaxed text-white">
                        “{turn.dialogueText}”
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* User Roleplay Turn Composer */}
            <form
              onSubmit={handleSubmitTurn}
              className="space-y-4 rounded-2xl border border-purple-200/25 bg-[#0b0518]/92 p-6 backdrop-blur-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-purple-200">
                  NHẬP VAI BẰNG NHÂN VẬT USER CỦA BẠN
                </p>
                <select
                  value={selectedSpeakerId}
                  onChange={(e) => setSelectedSpeakerId(e.target.value)}
                  aria-label="Chọn nhân vật User"
                  className="rounded-lg border border-purple-200/25 bg-[#140a29] px-3 py-1.5 text-xs text-white focus:border-purple-300 focus:outline-none"
                >
                  {userCharacters.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.slotLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#cfc6e4]">
                  Hành động (*mô tả cử chỉ, ánh nhìn, di chuyển*)
                </label>
                <textarea
                  rows={2}
                  value={actionInput}
                  onChange={(e) => setActionInput(e.target.value)}
                  placeholder="Ví dụ: Khẽ đặt tay lên chuôi kiếm, bước qua bậc đá lạnh nhìn thẳng vào đối phương..."
                  className="mt-1.5 w-full rounded-xl border border-purple-200/20 bg-[#06030e]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-[#7e729c] focus:border-purple-300 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-[#cfc6e4]">
                  Lời thoại (“đối đáp của nhân vật User”)
                </label>
                <textarea
                  rows={2}
                  value={dialogueInput}
                  onChange={(e) => setDialogueInput(e.target.value)}
                  placeholder="Ví dụ: Ta bước qua cánh cổng này không phải vì ngẫu nhiên..."
                  className="mt-1.5 w-full rounded-xl border border-purple-200/20 bg-[#06030e]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-[#7e729c] focus:border-purple-300 focus:outline-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(168,85,247,0.4)] transition-all hover:brightness-110"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Gửi lượt nhập vai</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
