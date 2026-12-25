import type { ChangeEvent } from 'react';
import { ImagePlus } from 'lucide-react';
import { countTotalDossierProgress } from '../data/dossierSchema';
import { readFileAsDataUrl } from '../utils/characterStore';
import { playClickChime } from '../utils/sound';
import type { RoleplayCharacter, UserCharacter } from '../types/system';

interface MyCharacterViewProps {
  userCharacters: UserCharacter[];
  onOpenUserDetail: (userId: string) => void;
  onSaveUserCharacter: (updated: UserCharacter) => void;
  onFlashNotice: (msg: string) => void;
}

export function userCharToRoleplayChar(u: UserCharacter): RoleplayCharacter {
  return {
    id: u.id,
    name: u.name,
    title: u.title,
    shortDesc: u.shortDesc,
    worldId: u.worldId,
    worldName: u.worldName || 'Hắc Lãnh Nguyệt',
    worldDescription: u.worldDescription,
    faction: u.faction || 'Nhân Vật User',
    genres: u.genres && u.genres.length > 0 ? u.genres : ['User'],
    age: u.age,
    gender: u.gender,
    race: u.race,
    appearance: u.appearance,
    personality: u.personality,
    biography: u.biography,
    abilitiesAndSkills: u.abilitiesAndSkills,
    relationships: u.relationships,
    storyRole: u.storyRole,
    imageUrl: u.imageUrl,
    dossier: u.dossier,
    firstMessage: {
      locationContext: u.worldName || 'Hắc Lãnh Nguyệt',
      situation: '',
      openingAction: '',
      openingDialogue: '',
      interactionPrompt: '',
    },
  };
}

export function roleplayCharToUserChar(
  prev: UserCharacter,
  next: RoleplayCharacter
): UserCharacter {
  const prevFullBody = prev.dossier?.mediaSlots?.fullBody;
  const nextFullBody = next.dossier?.mediaSlots?.fullBody;
  let resolvedImageUrl = next.imageUrl ?? prev.imageUrl;
  let resolvedDossier = next.dossier;

  if (nextFullBody !== prevFullBody && nextFullBody) {
    resolvedImageUrl = nextFullBody;
  } else if (next.imageUrl !== prev.imageUrl && next.imageUrl) {
    resolvedImageUrl = next.imageUrl;
    if (prevFullBody === prev.imageUrl || !nextFullBody) {
      resolvedDossier = {
        ...(next.dossier || {}),
        mediaSlots: {
          ...(next.dossier?.mediaSlots || {}),
          fullBody: next.imageUrl,
        },
      };
    }
  }

  return {
    ...prev,
    name: next.name,
    title: next.title,
    shortDesc: next.shortDesc,
    worldId: next.worldId,
    worldName: next.worldName,
    worldDescription: next.worldDescription,
    faction: next.faction,
    genres: next.genres,
    age: next.age,
    gender: next.gender,
    race: next.race,
    appearance: next.appearance,
    personality: next.personality,
    biography: next.biography,
    abilitiesAndSkills: next.abilitiesAndSkills,
    relationships: next.relationships,
    storyRole: next.storyRole,
    imageUrl: resolvedImageUrl,
    dossier: resolvedDossier,
  };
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
        Hồ sơ User #{slotNumber} · Nhấn “Gắn ảnh” để tải chân dung của bạn
      </p>
    </div>
  );
}

export function MyCharacterView({
  userCharacters,
  onOpenUserDetail,
  onSaveUserCharacter,
  onFlashNotice,
}: MyCharacterViewProps) {
  const slots = userCharacters.slice(0, 3);

  const handleImageUploadForSlot = async (
    char: UserCharacter,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await readFileAsDataUrl(file);
      const updated: UserCharacter = {
        ...char,
        imageUrl: url,
        dossier: {
          ...(char.dossier || {}),
          mediaSlots: {
            ...(char.dossier?.mediaSlots || {}),
            fullBody: url,
          },
        },
      };
      onSaveUserCharacter(updated);
      onFlashNotice(`Đã lưu ảnh gốc cho ${char.name}.`);
    } catch {
      onFlashNotice('Không thể đọc tệp ảnh, vui lòng thử lại.');
    }
  };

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
          Quản lý độc lập ba nhân vật User của bạn với cùng bố cục hồ sơ A–R, bảng màu và thư
          viện 12 khung hình như trang thông tin nhân vật — tách biệt hoàn toàn khỏi kho 02 CHAR.
        </p>
      </div>

      {/* Strictly 3 User Character Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {slots.map((slot) => {
          const progress = countTotalDossierProgress(userCharToRoleplayChar(slot));
          return (
            <article
              key={slot.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-purple-200/22 bg-[#090415]/86 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-purple-300/55"
            >
              <button
                type="button"
                onClick={() => {
                  playClickChime();
                  onOpenUserDetail(slot.id);
                }}
                className="relative aspect-[3/4] w-full overflow-hidden border-b border-purple-200/15 bg-[#05020c] text-left"
              >
                {slot.imageUrl ? (
                  <img
                    src={slot.imageUrl}
                    alt={slot.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain object-bottom pt-2 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <UserPortraitPlaceholder slotNumber={slot.slotNumber} name={slot.name} />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090415] via-[#090415]/75 to-transparent p-5">
                  <p className="text-[11px] font-semibold tracking-wider text-purple-300">
                    USER SLOT 0{slot.slotNumber}
                  </p>
                  <h2 className="font-display mt-0.5 text-2xl font-semibold text-white">
                    {slot.name}
                  </h2>
                  <p className="text-xs text-[#d7cee9]">{slot.title}</p>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                <div className="space-y-2">
                  <p className="text-[11px] text-[#a99bc9]">
                    {slot.race}
                    <span aria-hidden="true"> · </span>
                    {slot.gender}
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono-tabular">
                      {progress.filled}/{progress.total} mục
                    </span>
                  </p>
                  <p className="line-clamp-3 text-sm leading-relaxed text-[#cfc6e4]">
                    {slot.shortDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-purple-200/12 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      playClickChime();
                      onOpenUserDetail(slot.id);
                    }}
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
          );
        })}
      </div>
    </section>
  );
}
